# Civil Square: audit, changes and open items (24 Dec 2026)

## Critical
1. **civilsquare.co.in is live with a different WordPress site** containing placeholder testimonials (lorem ipsum, stock names), “Texas” and “Austin” text, “25+ years”, “150+ projects” and “Licensed & ISO Certified”. 25+ years conflicts with a 2006 start. Remove anything you cannot prove, now.
2. **Two sites compete for one business.** Recommendation: make civilsquare.co.in the authoritative site, by moving the GitHub site to it after you confirm you control the domain and hosting. Then change canonicals, sitemap, schema URLs and the Google Business Profile link together, and redirect old WordPress URLs.

## Important
- `robots.txt` in a GitHub project folder is not read by crawlers (only the host root counts). `project-reports/keyword_audit_revised.csv` is therefore public and crawlable. Delete it from the repository.
- Emails differ: gmail (GitHub site) and mn@civilsquare.co.in (domain). Choose one.

## Already good on the GitHub site
Self-referencing canonicals, a WebSite and business entity with stable @id, Service entities, breadcrumbs, Kannada content, and no invented ratings.

## Changed
- Added `foundingDate: 2006`, with a matching visible line on the home and About pages.
- Replaced `makesOffer` with an `OfferCatalog` linking the existing Service entities.
- Linked service pages to their Service (`mainEntity`), added `provider` where missing, set AboutPage and ContactPage.
- Updated sitemap dates. Design, forms, phone and WhatsApp links untouched.

## GBP categories (check each in your dashboard; availability not verified)
Keep **Building firm** as primary. Consider as secondary: Construction company, Home builder, General contractor; Waterproofing service if it is regular work. Add trade categories (Plumber, Electrician, Painter) only if customers can hire you for that alone and it is a substantial line of work.

## Validation
Run: JSON-LD parses on every index page, sitemap XML parses, relative links checked.
Not run: Rich Results Test, validator.schema.org, Search Console, mobile rendering, page speed.
FAQ markup should not be expected to produce rich results for a business site.

## Not done in this pass
Competitor matrix, keyword demand research, new service pages (kitchen, bathroom, compound wall, etc.), full code/CSS/JS review.

## Please confirm
1. Do you control civilsquare.co.in and its hosting?
2. Which email is official?
3. May the 14 permanent employees be published? You earlier asked for no workforce number, so it is left out.
4. Are ISO certification, licences or a project count provable?
5. Map pin coordinates, opening hours, logo and social profile links.
6. Real project photos, by service.

## Publish (after you approve)
Upload the ZIP contents except REPORT.md over the repository, keeping folders. Commit, then test the home page and one service page in the Rich Results Test.
