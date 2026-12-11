# CargoUncle PAN-India SEO Architecture

## Objective
Build organic visibility across India for logistics, goods transportation, FTL/PTL, truck booking, packers & movers, household shifting, office shifting, car transport and bike transport. Convert relevant visits into quote requests through call, WhatsApp and the quote form.

## Current URL architecture
| Type | Pattern | Example |
|---|---|---|
| Home | `/` | `https://cargouncle.com/` |
| Service pages | `/services/<service>.html` | `/services/full-truckload-ftl.html` |
| National landing pages | `/<topic>.html` | `/packers-movers-india.html` |
| Location hub | `/locations/` | |
| City pages | `/locations/<city>.html` | `/locations/noida.html` |
| Route pages | `/routes/<origin>-to-<destination>-goods-transport.html` | `/routes/delhi-to-mumbai-goods-transport.html` |
| Blog | `/blog/` and `/blog/<slug>.html` | |

Preferred host: `https://cargouncle.com` (no www). Configure redirects from www to non-www and HTTP to HTTPS. Do not change existing URL paths without appropriate 301 redirects.

## Page rules
1. Every indexable page should satisfy a distinct search intent and provide genuinely useful content.
2. Do not create thin city/state/route pages by swapping place names.
3. Use one self-referencing canonical, a unique title and meta description, and one clear H1 per page.
4. Location pages must describe actual service coverage; do not invent offices, fleet sizes, prices, transit times or guarantees.
5. Every important page should have relevant internal links in and out.
6. Keep WhatsApp and the quote form as separate conversion paths.
7. Use the brand name consistently. The Instagram profile URL in structured data and existing footer links is `https://www.instagram.com/cargouncle_/`.
8. Use Bengaluru as the primary city name and mention Bangalore as an alternate where useful.

## Internal linking model
Home -> service pages -> relevant city pages -> relevant route pages.
Blog articles -> relevant service pages, location/route pages and other guides. This is implemented by `seo-internal-links.js` on blog pages.
Service pages -> related services, `/locations/`, `/areas-we-serve.html` and relevant blog guides.
City and route pages -> relevant services and each other.

## Structured data map
The `seo-schema.js` script is included on all 59 sitemap URLs. It enriches existing JSON-LD nodes instead of blindly adding duplicate Organization, WebSite, Service or page-type entities. Missing types are added in a single `@graph`.

| Page | Structured data |
|---|---|
| Every page | Organization, WebSite |
| Home | + WebPage |
| Service and national landing pages | + BreadcrumbList, Service |
| Route pages | + BreadcrumbList, Service (origin and destination) |
| City pages | + BreadcrumbList, Service (city) |
| Blog articles | + BreadcrumbList, BlogPosting (dates only when supplied by the page) |
| About / Contact | + BreadcrumbList, AboutPage / ContactPage |
| Blog index, locations hub | + BreadcrumbList, CollectionPage |
| Other pages (FAQ, areas, privacy) | + BreadcrumbList, WebPage |

Do not add LocalBusiness, AggregateRating, Review or price/Offer markup until the underlying address, reviews and prices are real and verifiable. FAQPage markup is intentionally not included.

## Technical SEO gates
- URL returns HTTP 200 and is linked from at least one other page.
- No accidental noindex directive (meta or X-Robots-Tag).
- Canonical points to the preferred URL.
- Sitemaps contain only canonical, indexable URLs returning HTTP 200.
- `robots.txt` lists the sitemap index only and does not block important pages.
- JSON-LD is checked with Google's Rich Results Test / Schema Markup Validator.
- Mobile layout and Core Web Vitals are checked separately.
- Internal links resolve and images have descriptive alt text.
- Run `python3 seo/check-seo.py` for offline consistency checks; use `--live` against a staging copy or after deployment.

## Known follow-up work outside this package
1. Expand thin service pages with useful service-specific information (audience, process, quote factors, preparation, FAQs and related links).
2. Add only verified trust signals: business address, GST/registration details, years of operation, real reviews and claims/insurance policy.
3. Add missing Open Graph image and Twitter card metadata to pages that lack it, using a real share image.
4. Standardize navigation/footer across pages where needed.
5. Differentiate possible overlapping page intents: national overview pages versus service detail pages for packers/movers, car transport and bike transport.
6. Confirm www/HTTP redirects and configure a Google Business Profile and Bing Webmaster Tools if appropriate.

## Content clusters
- Logistics: goods transportation, freight transport, truck booking, FTL, PTL, part-load, full-load and intercity transportation.
- Relocation: packers and movers, house shifting, office shifting, household goods, packing/loading/unloading.
- Vehicle movement: car transport and bike transport. Consider adding dedicated guides only when useful content is available.
- Route intent: build further route pages only after validating demand and writing genuinely route-specific content. Built and planned routes are tracked in `priority-routes.json`.

## Launch and measurement
1. Review the technical changes and validate representative pages.
2. Address redirects, trust signals, metadata and content gaps separately.
3. Submit `sitemap-index.xml` in Google Search Console after deployment.
4. Monitor indexed versus submitted pages, search queries, CTR by page type and call/WhatsApp/form conversions monthly.
5. Review pages that remain "Crawled - currently not indexed" before expanding.

