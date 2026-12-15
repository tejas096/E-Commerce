# SEO Strategy

## Current status

The frontend is React + Vite with a placeholder app. No route metadata, sitemap, robots file, structured data, prerendering, or SSR was found. SEO implementation is not present.

## Technical SEO requirements

- **URLs:** Use stable, readable paths such as `/products/{slug}` and `/categories/{slug}` after product identifiers and slug rules are agreed. Keep query parameters for search/filter state only where useful and canonicalize duplicate variants.
- **Titles and descriptions:** Provide unique, accurate title and description per indexable home, category, and product page. Avoid copied defaults.
- **Canonical URLs:** Emit canonical URLs for the preferred page version; define behavior for pagination, filters, sort, tracking parameters, and duplicate product routes.
- **Open Graph / Twitter cards:** Set page-specific title, description, canonical URL, and appropriate product/brand image. Treat Twitter card metadata as a compatible social preview requirement, not a ranking guarantee.
- **Sitemap:** Generate XML sitemap entries only for canonical, available, indexable pages; define update cadence and removal behavior for archived products.
- **robots.txt:** Publish crawler rules that do not accidentally block public product/category pages; exclude private account/checkout/admin areas as appropriate.
- **Structured data:** Generate valid JSON-LD from verified server/product data. Use `Product`/`Offer` for products, `BreadcrumbList` for navigable hierarchy, and `Organization`/`WebSite` where appropriate. Keep price and availability consistent with visible page content.
- **Images:** Use descriptive alt text for meaningful images and empty alt for decorative images; optimize formats/sizes, set width/height, and lazy-load below-fold media.
- **HTML and links:** Use semantic landmarks and headings, crawlable anchors, descriptive link text, and internal links between categories/products.
- **Redirects and 404:** Maintain redirects when slugs change; return a meaningful not-found page and correct server/hosting behavior for unknown routes.
- **E-commerce data:** Show product-specific title, description, price, currency, availability, image, variant selection, and canonical behavior based on confirmed API data. Do not publish stale or invented offer data.

## Rendering strategy: React + Vite

| Approach | Benefits | Trade-offs and risks |
|---|---|---|
| Client-side rendering (current Vite direction) | Fits existing setup; straightforward interactive app and deployment. | Product content and metadata may not be present in initial HTML; crawler execution and indexing are not guaranteed. Requires testing with actual crawler/render tools. |
| Pre-rendering/static generation | Provides HTML for known routes and can improve first response; suitable for relatively stable content. | Dynamic catalogs require regeneration/invalidation; route discovery and preview/authenticated pages need separate behavior. |
| Server-side rendering | Can return product/category HTML and metadata per request, supporting dynamic catalog and social previews. | Adds server/runtime, caching, deployment, hydration, and security complexity; requires an approved architecture decision. |

### Recommendation

Do not treat bare CSR as sufficient for the stated crawlable product-page requirement without validation. Preserve the existing React/TypeScript stack while evaluating a small SEO proof of concept. If product and category content cannot reliably be crawled and indexed through the current CSR deployment, prefer an approved React-compatible SSR approach for dynamic catalog pages, with pre-rendering for stable public pages where useful. Confirm the rendering mechanism, hosting, cache invalidation, and backend data access before implementation; this is not approval for framework migration or SSR infrastructure.

## E-commerce SEO

- Use stable product and category slugs with redirect rules on change.
- Ensure every indexable product has unique descriptive copy and metadata.
- Reflect actual price, currency, and availability; keep structured data synchronized.
- Provide optimized product image variants and meaningful alt text.
- Decide whether filter/sort combinations are indexable. Default to canonicalizing or excluding unbounded duplicate combinations until a deliberate landing-page strategy is approved.
- Define pagination URLs and canonical behavior; do not expose infinite-scroll-only content to crawlers.
- Avoid duplicate pages across stores/brands; tenant-specific canonical domain and duplicate-content policy require product decisions.

## Performance and Core Web Vitals

- Set measurable targets for LCP, INP, and CLS after baseline measurement; do not promise rankings from passing a metric.
- Lazy-load below-fold images; prioritize the main product/hero image appropriately.
- Serve appropriately sized modern images, reserve dimensions, and avoid layout shifts.
- Code-split route-level bundles and defer non-critical code.
- Use efficient fonts with limited weights and a robust fallback; avoid blocking content on unnecessary font loads.
- Define caching for static assets and rendered/catalog data with backend/deployment owners.
- Monitor real-user performance after release and test representative mobile networks/devices.

