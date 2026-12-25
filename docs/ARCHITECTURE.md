# Architecture: an evidence ledger, not a keyword generator
Evidence (Search Console, enquiries, hand observations) -> local classification (rules) -> opportunity and next action -> human approval -> page -> enquiry outcome -> back into evidence.

The lasting advantage is Civil Square's own labelled enquiries and site knowledge, which competitors cannot copy. Rules and models can be replaced.

## Sources
- Search Console: manual export now; API later (needs OAuth). Shows only searches where the site already appeared.
- Trends: official API is alpha, approved testers only (checked December 2026). Use the website by hand; values are relative, not volumes.
- Autocomplete, competitor pages: record by hand; no scraping.
- Enquiries: log every call and message with page and outcome.

## Stages and cost
1. Now: rules, CSV, static dashboard. No fees.
2. After a few hundred labelled enquiries: compare a local multilingual embedding model with the rules on held-out data. No per-query fee; needs compute. Adopt only if it wins.
3. LLM for unmatched queries only, with personal data removed. Per-use fee.
4. SQLite and Search Console API when CSV becomes a burden.

## Limits
Knowledge graph is a small hand-written problem, stage and question map. No competitor discovery, ranking prediction, automatic call tracking or model. Enquiry counts depend on your log.
