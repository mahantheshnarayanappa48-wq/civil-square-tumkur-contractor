# CSX v0.2
Node 18+, no packages.
- Test: `node tests/test.js` (must pass), `node tests/eval.js` (accuracy report)
- Build: `node build.js` writes `public/`
- Approve pages: `node admin/server.js`, open http://127.0.0.1:4321
- Search Console: `node scripts/search-console.js Queries.csv`
- Business data and verified services: `config.json`

## GitHub
Create an empty private repository, then in this folder: `git init && git add . && git commit -m "CSX v0.2" && git branch -M main && git remote add origin <repo URL> && git push -u origin main`.
Do not copy public/ over the live website: its home page, sitemap and robots.txt would replace yours. Merge the approved service folders, /search/, /engine/ and sitemap entries.

## Before going live
Check phone, domain, services and locations in config.json, then set "verified": true. Until then builds are noindex with an empty sitemap. Compound, RCC, foundation, bathroom, kitchen and others are pending: add only those you offer.

## Changes in v0.3
Kannada stems; non-construction categories; typo correction tightened; roofing and aluminium added; verification switch; stronger publish gates; admin headers and origin check; real CSV parser; CI fails on any evaluation miss.

## Rules, embeddings or LLM (judgement, not measured)
Keep rules first: free, instant, private, predictable, but weak on new phrasing. A local multilingual embedding model is the next trial (no per-query fee, needs a server, Kannada-English quality unknown). An LLM fallback for unmatched queries only is likely best at unseen phrasing but adds cost, delay and sends text to a third party. Decide after labelling a few hundred real enquiries. Neither is connected.

## Limits
Test queries were written by the developer of the engine. No Search Console API, Business Profile, database or ranking data. Mobile layout and GitHub Actions not run.

## Intelligence dashboard (v0.4)
Put queries.csv (Search Console Queries export), enquiries.csv, observed.csv and competitors.csv (headers in templates/) in data/, run `node scripts/intel.js`, open reports/dashboard.html. All are optional. data/ and reports/ are gitignored: keep names and numbers out of the files anyway.
