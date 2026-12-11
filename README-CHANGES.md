# CargoUncle SEO package — review branch

This package is prepared on `review/optimized-seo-dec-2026`. It has **not** been merged, published or deployed. Production remains unchanged.

## Included changes
- Replace `robots.txt` and the three sitemap files plus sitemap index. The same 59 canonical URL entries are retained; the city sitemap no longer uses Google-ignored priority/changefreq values.
- Replace `seo-schema.js` with structured data for Organization, WebSite, BreadcrumbList and relevant page types. Existing JSON-LD entities are enriched in place to avoid skipping the richer properties or adding a second entity of the same type.
- Add `seo-schema.js` to all 59 URLs in the current sitemap.
- Replace `seo-internal-links.js` with contextual service, location/route, quote and guide links; load it on the blog index and eight blog articles.
- Update route and location planning data to distinguish built pages from planned pages and include all union territories.
- Add `seo/check-seo.py` and `seo/on-page-checklist.md` for future validation and content work.
- Use the confirmed Instagram profile URL: `https://www.instagram.com/cargouncle_/`. Existing matching page links and structured data in the review branch use this handle.

## Validation
Run from the repository root:
```sh
python3 seo/check-seo.py
python3 seo/check-seo.py --live
```
The offline checker validates sitemap structure, route data and internal-link targets. The live mode fetches the sitemap URLs and checks HTTP availability, noindex, canonical, title, meta description, H1 count, duplicate metadata and Open Graph image presence. Run live checks against a staging copy or after a separately approved deployment.

Validate representative pages in Google's Rich Results Test before publishing. Search Console sitemap submission is a post-deployment step.

## Follow-up work not included
This integration does not rewrite page content or metadata, add trust claims, invent address/reviews/prices, change page URLs, create new location/route pages, or alter tracking and visual styling. Thin service-page content, missing OG/Twitter tags, shared navigation/footer consistency and redirect configuration remain separate follow-up work.

## Deployment status
No merge or deployment has been performed. Do not merge this branch or trigger GitHub Pages until separately approved.
