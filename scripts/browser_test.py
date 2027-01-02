"""Read-only public portfolio acceptance/security regressions, against dist or Pages."""
import argparse
import contextlib
import os
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
PREFIX = "/tiana-schwarz-portfolio/"
LIVE = "https://track001.github.io" + PREFIX
VIEWS = (320, 390, 768, 1440)
NAV = (
    ("overview", "Overview"), ("projects", "Projects"), ("experience", "Experience"),
    ("resumes", "Résumés"), ("credentials", "Credentials"), ("recognition", "Recognition"),
    ("community", "Community"), ("climbing", "Climbing"), ("about", "About"),
)

class StaticHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT / "dist"), **kwargs)

    def do_GET(self):
        if not self.path.startswith(PREFIX):
            self.send_error(404)
            return
        self.path = "/" + self.path[len(PREFIX):]
        super().do_GET()

    def do_HEAD(self):
        if not self.path.startswith(PREFIX):
            self.send_error(404)
            return
        self.path = "/" + self.path[len(PREFIX):]
        super().do_HEAD()

    def log_message(self, *_args):
        pass

@contextlib.contextmanager
def local_server():
    assert (ROOT / "dist/index.html").is_file(), "Run npm run build first"
    server = ThreadingHTTPServer(("127.0.0.1", 0), StaticHandler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{server.server_port}{PREFIX}"
    finally:
        server.shutdown()
        server.server_close()

def poll(page, predicate, timeout=30000):
    # Evaluate a callable directly through the browser automation protocol.
    # wait_for_function with a string may use eval and trip strict page CSP.
    deadline = time.monotonic() + timeout / 1000
    while time.monotonic() < deadline:
        if page.evaluate(predicate):
            return
        page.wait_for_timeout(100)
    raise AssertionError(f"Timed out waiting for {predicate}")


def nav(page, label):
    page.get_by_role("navigation", name="Portfolio sections").get_by_role("link", name=label, exact=True).click()
    expect(page.get_by_role("navigation", name="Portfolio sections").get_by_role("link", name=label, exact=True)).to_have_attribute("aria-current", "page")

def layout(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), "Horizontal page overflow"
    assert page.evaluate("getComputedStyle(document.querySelector('.art-background')).backgroundImage.includes('monet-artist-house.webp')"), "Monet background lost"
    assert page.evaluate("Array.from(document.querySelectorAll('a[target=_blank]')).every(a=>a.rel.includes('noopener')&&a.rel.includes('noreferrer'))"), "Unsafe new-tab link"
    assert page.evaluate("Array.from(document.querySelectorAll('a[href]')).every(a=>['https:','http:','mailto:','tel:'].includes(new URL(a.href).protocol))"), "Unsafe navigation scheme"

def catalog(page, search, selector):
    q = page.get_by_role("searchbox", name=search)
    expect(q).to_be_visible()
    initial = page.locator(selector).count()
    assert initial > 0
    page.get_by_label("Sort by").select_option("az")
    titles = page.locator(selector + " h2, " + selector + " h3").all_text_contents()
    assert len(titles) == initial
    assert page.evaluate("(values)=>values.every((v,i)=>i===0||values[i-1].localeCompare(v,undefined,{sensitivity:'base'})<=0)", titles), "Alphabetical order"
    for label in ["Job category", "Category", "Date", "Issuer", "Entry type", "Project type"]:
        control = page.get_by_label(label, exact=True)
        if control.count() != 1:
            continue
        choices = control.locator("option").all()
        if len(choices) > 1:
            choice = choices[-1].get_attribute("value") or choices[-1].inner_text()
            control.select_option(choice)
            assert page.locator(selector).count() <= initial
            page.get_by_role("button", name="Clear filters").click()
            expect(page.locator(selector)).to_have_count(initial)
    q.fill('<b id="portfolio-audit-marker">test</b>')
    expect(q).to_have_value('<b id="portfolio-audit-marker">test</b>')
    expect(page.locator("#portfolio-audit-marker")).to_have_count(0)
    expect(page.get_by_text("No matching", exact=False)).to_be_visible()
    page.get_by_role("button", name="Clear filters").click()
    expect(page.locator(selector)).to_have_count(initial)

def run(browser, base, width, output):
    mobile = width < 600
    context = browser.new_context(viewport={"width": width, "height": 900}, is_mobile=mobile,
                                  has_touch=mobile, reduced_motion="reduce",
                                  ignore_https_errors=bool(os.getenv("PORTFOLIO_BROWSER_PROXY")))
    page = context.new_page()
    page.set_default_timeout(15000)
    errors, csp, network, failures = [], [], [], []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: csp.append(m.text) if ("Content Security Policy" in m.text or "violates the following" in m.text) and m.type == "error" else None)
    page.on("request", lambda r: network.append((r.method, r.url)))
    page.on("response", lambda r: failures.append((r.status, r.url)) if r.status >= 400 and r.url.startswith(base) else None)
    page.add_init_script("window.__portfolioCsp=[];document.addEventListener('securitypolicyviolation',e=>window.__portfolioCsp.push(e.violatedDirective));")
    response = page.goto(base, wait_until="domcontentloaded", timeout=60000)
    assert response and response.ok
    expect(page.get_by_role("heading", name="Tiana Schwarz", exact=True)).to_be_visible()
    policy = page.locator('meta[http-equiv="Content-Security-Policy"]').get_attribute("content")
    assert policy and "default-src 'none'" in policy and "script-src 'self'" in policy and "style-src 'self'" in policy
    assert "'unsafe-inline'" not in policy and "'unsafe-eval'" not in policy
    expect(page.locator(".portrait img")).to_be_visible()
    poll(page, "() => document.querySelector('.portrait img')?.naturalWidth>0")
    expect(page.get_by_role("link", name="Read The Ti Times")).to_have_attribute("href", "https://track001.github.io/The-Ti-Times/")
    expect(page.locator(".featured-grid").get_by_role("heading", name="A.R.E.S.", exact=True)).to_have_count(0)
    for slug, label in NAV:
        nav(page, label)
        layout(page)
        assert page.locator("main").count() == 1
        if slug == "projects":
            expect(page.locator(".project-card")).to_have_count(9)
            expect(page.locator(".project-card.is-featured")).to_have_count(4)
            assert not page.locator(".project-card").filter(has=page.get_by_role("heading", name="A.R.E.S.", exact=True)).evaluate("e=>e.classList.contains('is-featured')")
            for title, filename, tone in (
                ("The Ti Times", "ti-times-touch-icon.png", "app"),
                ("The Solafliy Times", "solafliy-touch-icon.png", "app"),
                ("SCC SOP Hub", "scc-icon.png", "black"),
                ("Battle of Brawn", "scc-icon.png", "black"),
                ("TRON Telemetry", "smirky_dog.png", "dog"),
                ("Technical Portfolio", "portfolio-icon.svg", "black"),
            ):
                card = page.locator(".project-card").filter(has=page.get_by_role("heading", name=title, exact=True))
                mark = card.locator(".brand-mark.mark-" + tone)
                expect(mark.locator("img")).to_have_attribute("src", PREFIX + "images/" + filename)
                assert mark.evaluate("e=>getComputedStyle(e).backgroundColor") != "rgb(244, 238, 232)"
            catalog(page, "Search projects", ".project-card")
            page.get_by_label("Project type").select_option("Featured")
            expect(page.locator(".project-card")).to_have_count(4)
            expect(page.locator(".project-card").get_by_role("heading", name="A.R.E.S.", exact=True)).to_have_count(0)
            page.get_by_role("button", name="Clear filters").click()
            page.get_by_role("button", name="View The Ti Times details", exact=True).click()
            dialog = page.get_by_role("dialog")
            expect(dialog).to_be_visible()
            poll(page, "() => document.querySelector('.gallery-image img')?.naturalWidth>0")
            before = dialog.locator(".gallery-image img").get_attribute("src")
            dialog.get_by_role("button", name="Next image").click()
            assert dialog.locator(".gallery-image img").get_attribute("src") != before
            page.keyboard.press("Escape")
            expect(dialog).to_have_count(0)
        elif slug == "credentials":
            catalog(page, "Search credentials", ".record-row")
            page.locator(".record-row summary").first.click()
            expect(page.locator(".record-row").first).to_have_attribute("open", "")
        elif slug == "recognition":
            for logo in ("skyview-logo.webp", "uccs-logo.webp", "amta-logo.webp"):
                assert page.locator(f'.record-row .brand-mark img[src$="{logo}"]').count() >= 1
            catalog(page, "Search entries", ".record-row")
            preview = page.locator(".article-record .article-thumbnail")
            expect(preview).to_have_count(1)
            expect(preview).to_have_attribute("href", "https://www.reinventedmagazine.com/post/between-chalk-and-code-lessons-from-climbing-and-cyber")
            expect(preview).to_have_attribute("target", "_blank")
            expect(preview.locator("img")).to_have_attribute("src", PREFIX + "images/betweenchalkandcode.png")
            preview.scroll_into_view_if_needed()
            poll(page, "() => document.querySelector('.article-thumbnail img')?.naturalWidth > 0")
            assert preview.evaluate("a=>{const r=a.getBoundingClientRect();return r.width>0&&r.left>=0&&r.right<=innerWidth}"), "Article thumbnail clipped"
            assert page.locator(".article-record").evaluate("e=>e.scrollWidth<=e.clientWidth+1"), "Article card overflow"
            if output:
                output.mkdir(parents=True, exist_ok=True)
                page.locator(".article-record").screenshot(path=str(output/f"reinvented-article-{width}.png"), animations="disabled")
            page.locator(".record-row summary").first.click()
            expect(page.locator(".record-row").first).to_have_attribute("open", "")
        elif slug == "community":
            expect(page.locator(".record-row")).to_have_count(11)
            for row in page.locator(".record-row").all():
                row.locator("summary").click()
                assert row.locator("a[href^='https://']").count() >= 1, row.locator("h2").inner_text()
            layout(page)
        elif slug == "resumes":
            for link in page.locator(".resume-card a[href*='.pdf']").all():
                r = context.request.head(link.get_attribute("href") if link.get_attribute("href").startswith("http") else base.split(PREFIX)[0] + link.get_attribute("href"), timeout=30000)
                assert r.ok and "application/pdf" in r.headers.get("content-type", "")
            page.get_by_text("Preview résumé", exact=True).first.click()
            technical = page.locator(".resume-card").first
            preview = technical.locator("img.pdf-preview")
            expect(preview).to_be_visible()
            assert preview.get_attribute("src").startswith(PREFIX + "resumes/")
            assert preview.evaluate("img => img.decode().then(() => img.naturalWidth > 0)")
            download = technical.locator("a[download]")
            assert preview.locator("..").get_attribute("href") == download.get_attribute("href")
            with page.expect_download() as event:
                download.click()
            assert event.value.path().read_bytes().startswith(b"%PDF-")
            page.get_by_text("Preview résumé", exact=True).last.click()
            expect(page.locator("iframe.pdf-preview")).to_be_visible()
            assert page.locator("iframe.pdf-preview").get_attribute("src").startswith(PREFIX + "resumes/")
            page.get_by_text("Preview résumé", exact=True).last.click()
            page.get_by_text("Preview résumé", exact=True).first.click()
        # Only visible content is checked; lazy images below the fold may not load yet.
        page.evaluate("document.querySelectorAll('img').forEach(e=>e.loading='eager')")
        poll(page, "() => Array.from(document.images).filter(e=>e.getBoundingClientRect().width>0).every(e=>e.complete&&e.naturalWidth>0)")
        assert not page.evaluate("window.__portfolioCsp"), "Browser reported CSP violations"
        if output:
            output.mkdir(parents=True, exist_ok=True)
            page.evaluate("window.scrollTo(0,0)")
            page.screenshot(path=str(output/f"{slug}-{width}.png"), animations="disabled")
    # Unsafe hash is treated as an unknown page rather than markup.
    page.goto(base+"#portfolio-audit-invalid-route",wait_until="domcontentloaded")
    expect(page.get_by_role("heading",name="Tiana Schwarz",exact=True)).to_be_visible()
    assert not errors, errors
    assert not csp, csp
    assert not failures, failures
    assert all(method in ("GET", "HEAD") for method,_ in network), "Unexpected write request"
    assert all(url.startswith(base) or url.startswith(("data:", "blob:", "chrome-extension:")) for _,url in network), "Unexpected external request"
    context.close()
    print(f"PASS {width}px: all 9 tabs, catalogs, featured status, gallery, PDF preview, safe navigation, CSP, no overflow", flush=True)

def main():
    parser = argparse.ArgumentParser()
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--local", action="store_true")
    group.add_argument("--live", action="store_true")
    parser.add_argument("--width", type=int, action="append")
    parser.add_argument("--screenshots", type=Path)
    args = parser.parse_args()
    with contextlib.ExitStack() as stack:
        base = stack.enter_context(local_server()) if args.local else LIVE
        p = stack.enter_context(sync_playwright())
        exe = os.getenv("CHROMIUM_EXECUTABLE")
        opts = {"headless": True, "args": ["--no-sandbox", "--disable-dev-shm-usage"]}
        if exe:
            opts["executable_path"] = exe
        if args.live and os.getenv("PORTFOLIO_BROWSER_PROXY"):
            opts["proxy"] = {"server": os.environ["PORTFOLIO_BROWSER_PROXY"]}
        browser = p.chromium.launch(**opts)
        try:
            for width in args.width or VIEWS:
                run(browser, base, width, args.screenshots)
        finally:
            browser.close()

if __name__ == "__main__":
    main()
