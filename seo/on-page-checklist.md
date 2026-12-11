# On-page SEO checklist

This checklist describes recommended future HTML improvements. It does not automatically rewrite page copy or metadata.

## Head template
Adapt each value to the actual page; do not reuse the same title or description across pages.

```html
<title>Full Truckload (FTL) Transport Across India | CargoUncle</title>
<meta name="description" content="Book dedicated FTL truck transport across India with CargoUncle for bulk, commercial and industrial cargo. Get a tailored quote by call or WhatsApp.">
<link rel="canonical" href="https://cargouncle.com/services/full-truckload-ftl.html">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CargoUncle">
<meta property="og:title" content="Full Truckload (FTL) Transport Across India | CargoUncle">
<meta property="og:description" content="Dedicated FTL truck transport for bulk and commercial cargo across India.">
<meta property="og:url" content="https://cargouncle.com/services/full-truckload-ftl.html">
<meta property="og:image" content="https://cargouncle.com/assets/images/og-default.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Full Truckload (FTL) Transport Across India | CargoUncle">
<meta name="twitter:description" content="Dedicated FTL truck transport for bulk and commercial cargo across India.">
<meta name="twitter:image" content="https://cargouncle.com/assets/images/og-default.jpg">
<script src="/seo-schema.js" defer></script>
```

Use an actual 1200x630 share image before setting `og:image` / `twitter:image`. Blog articles should include publication/modified dates only when those dates are known and accurate. Blog pages load `seo-internal-links.js` separately.

## Service page outline
Aim for 500-800 useful words where the subject supports it:
1. One clear H1 describing the service and geographic scope.
2. A concise summary and quote CTAs (call, WhatsApp, quote form).
3. Who the service suits (shipment sizes, business/household use).
4. How it works: requirements, quote, pickup/loading and delivery.
5. Quote factors: distance, weight/volume, vehicle type, loading/unloading and route.
6. Available vehicle and load options (only what CargoUncle actually offers).
7. Preparation and document checklist.
8. Service-specific FAQs.
9. Relevant services, locations and blog guides.
10. Final quote CTA.

## Route page outline
Include origin/destination context, relevant cargo types, FTL/PTL guidance, pickup/delivery planning, documents, quote CTAs and links to both city pages and relevant services. Route pages must be meaningfully different; do not invent prices, transit times or guarantees.

## Trust information
Add only verified information: registered business name, GST details, real address, years in operation, authentic reviews and an accurate explanation of claims/damage handling.

## Before publishing
Run `python3 seo/check-seo.py`, validate representative page types in Google's Rich Results Test, and review the live pages for layout and working links.
