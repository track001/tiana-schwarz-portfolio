# Security and testing

This is a public, read-only portfolio. Do not add personal records, private keys, access tokens, passwords, or unpublished résumés to this repository or to its commit history.

## Current controls

- Vite, React, and TypeScript are installed with the committed npm lockfile. Continuous integration runs `npm ci --ignore-scripts` and fails on any reported npm advisory.
- Dependabot proposes weekly dependency and GitHub Actions updates. A separate CodeQL job analyzes JavaScript/TypeScript using security-extended queries.
- The targeted security scanner checks source and production text assets for common credential patterns, unsafe source sinks, active SVG content, a strict CSP, and accidentally published source maps. It does not output credential values or constitute comprehensive secret or vulnerability detection.
- The production HTML applies a restrictive Content Security Policy with no inline or eval script/style permission, no object embeds, no forms, same-origin scripts/styles/images and PDF frames, and no-referrer. Local development on loopback omits the policy only to support Vite’s development style injection; production and preview builds retain it.
- GitHub Actions use full commit-SHA pins and read-only checkout credentials. Only the deploy job is granted Pages write and OIDC privileges. Deployments require the build, audit, browser checks, and completion of CodeQL analysis. Review CodeQL alerts separately; completion does not imply zero findings.
- Automated acceptance tests exercise nine navigation sections, all catalogs, sorting and filter reset, featured projects, gallery and keyboard dismissal, résumé PDFs, security-related link attributes, inert search input, CSP violations, and responsive width constraints. Local production builds are tested before publication; the live site is tested after publication and during the weekly workflow.
- The tests are read-only, use no private account data, and retain screenshots in GitHub Actions for 14 days.

## Limitations

GitHub Pages project paths share one origin. A meta CSP cannot set response-only controls such as frame-ancestors, report-only CSP, or site-specific HTTP headers. Browser tests simulate a mobile viewport in Chromium rather than a physical iPhone with Safari. The npm result reflects the advisory database and exact locked dependency tree at the time of the audit; it is not a guarantee of zero vulnerabilities. Automated acceptance coverage is not a substitute for human usability review, accessibility evaluation, or comprehensive penetration testing.

Contact the repository owner privately if you identify a suspected security issue.
