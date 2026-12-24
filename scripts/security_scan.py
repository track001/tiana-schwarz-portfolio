"""Targeted source/build checks. Never emit matched secrets or private values."""
from pathlib import Path
from html.parser import HTMLParser
import re
import sys
import json

ROOT = Path(__file__).resolve().parents[1]
SECRETS = {
    "private key": r"-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----",
    "GitHub token": r"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b",
    "Google OAuth secret": r"\bGOCSPX-[A-Za-z0-9_-]{20,}\b",
    "AWS access key": r"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b",
    "Supabase secret": r"\bsb_secret_[A-Za-z0-9_-]{20,}\b",
    "service-role assignment": r"""(?i)\b(?:service_role_key|client_secret|refresh_token)\s*[:=]\s*['"][A-Za-z0-9_.-]{24,}['"]""",
}
TEXT = {".html",".js",".jsx",".ts",".tsx",".json",".css",".svg",".txt",".md",".yml",".yaml"}
errors=[]
def fail(path, rule):
    errors.append(f"{path.relative_to(ROOT)}: {rule}")

class PolicyParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.policy=""
        self.referrer=""
        self.inline=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=="meta" and a.get("http-equiv","").lower()=="content-security-policy":
            self.policy=a.get("content","")
        if tag=="meta" and a.get("name","").lower()=="referrer":
            self.referrer=a.get("content","")
        if tag=="script" and not a.get("src"):
            self.inline.append("inline script")
        if "style" in a or any(k.lower().startswith("on") for k in a):
            self.inline.append("inline style or event handler")

def check_html(path):
    parser=PolicyParser();parser.feed(path.read_text(encoding="utf-8"))
    required=["default-src 'none'","script-src 'self'","style-src 'self'","object-src 'none'","base-uri 'none'","form-action 'none'","frame-src 'self'"]
    if any(d not in parser.policy.split("; ") for d in required) or "'unsafe-inline'" in parser.policy or "'unsafe-eval'" in parser.policy:
        fail(path,"missing or weakened CSP")
    if parser.referrer!="no-referrer":fail(path,"missing no-referrer policy")
    if parser.inline:fail(path,"inline executable or presentation markup")

def scan(paths, source=False):
    for p in paths:
        if not p.is_file() or p.suffix.lower() not in TEXT:continue
        value=p.read_text(encoding="utf-8",errors="replace")
        for label,pattern in SECRETS.items():
            if re.search(pattern,value):fail(p,label)
        if source and p.suffix in {".ts",".tsx",".js",".jsx"}:
            if re.search(r"\bdangerouslySetInnerHTML\b|\beval\s*\(|\bnew\s+Function\s*\(",value):
                fail(p,"unsafe dynamic HTML or code sink")
        if p.suffix.lower()==".svg" and re.search(r"<\s*script\b|\son\w+\s*=|<\s*foreignObject\b",value,re.I):
            fail(p,"active SVG content")

scan((ROOT/"src").rglob("*"),source=True)
scan((ROOT/"public").rglob("*"))
scan([ROOT/"index.html",ROOT/"package.json",ROOT/"package-lock.json"])
check_html(ROOT/"index.html")
package=json.loads((ROOT/"package.json").read_text())
lock=json.loads((ROOT/"package-lock.json").read_text())
if "react-scripts" in str(package) or any("node_modules/react-scripts" in p for p in lock.get("packages",{})):
    fail(ROOT/"package-lock.json","legacy React Scripts dependency")
if "--build" in sys.argv:
    dist=ROOT/"dist"
    if not (dist/"index.html").is_file():fail(dist,"missing build output")
    else:
        check_html(dist/"index.html")
        scan(dist.rglob("*"))
        if any(dist.rglob("*.map")):fail(dist,"source maps published")
if errors:
    print("Security scan failed:",*errors,sep="\n")
    sys.exit(1)
print("PASS: targeted secret, source sink, public SVG, CSP, and dependency-stack checks" + (" (including production artifact)" if "--build" in sys.argv else ""))
