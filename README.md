# Tiana Schwarz | Technical Portfolio

Personal portfolio built to bring my technical work, cybersecurity experience, and side projects into one spot.

I’m a Computer Science graduate and cleared DoD contractor working in cyber mission analysis, with a tendency to turn repetitive problems into scripts, tools, or documentation that make life easier.

### What’s here

- Cybersecurity & mission analysis experience
- React / TypeScript applications
- PowerShell & Python automation
- NASA / Colorado Space Grant research
- Technical documentation & operations tools
- A few projects built because I thought, *there has to be a better way to do this*

### Live Portfolio

**[→ View my Portfolio](https://track001.github.io/tiana-schwarz-portfolio/)**

---

Built with **React + TypeScript** and deployed through **GitHub Pages**.

`Colorado Springs, CO` • [GitHub](https://github.com/track001) • [LinkedIn](https://www.linkedin.com/in/tschwarz001/)


## Development and verification

Requires Node.js 24 and Python 3.12 for the browser checks.

```sh
npm ci --ignore-scripts
npm run build
npm audit --audit-level=low
python3 scripts/security_scan.py --build
python -m pip install playwright==1.62.0
python -m playwright install chromium
npm test
```

The Pages release uses Vite, a locked dependency tree, and a security and browser acceptance gate. The same automated checks run weekly and on changes. See [Security and testing](SECURITY.md) for the scope and limitations.
