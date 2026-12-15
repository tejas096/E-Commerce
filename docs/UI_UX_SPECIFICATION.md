# UI/UX Specification

## Scope and status

This describes proposed page behavior, not implemented screens. The current frontend is a placeholder. Each screen must use agreed API contracts, support responsive layouts, and provide loading, empty, error, and accessible interaction states. Brand styling should follow [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

## Customer-facing pages

| Page | Layout and main components | Main interactions | Responsive behavior | Loading, empty, and error states | Accessibility |
|---|---|---|---|---|---|
| Homepage | Store header, hero/content modules, category links, featured products, footer. | Navigate to catalog/category/product; promotional links. | Stack sections on narrow screens; images crop intentionally. | Loading content blocks; empty featured section omitted gracefully; failed content shows retry or fallback. | One page H1, semantic sections, descriptive image text, skip link. |
| Shop page | Breadcrumb, title, filter/sort controls, product grid, pagination. | Filter, sort, open product, change page. | Filters become a labelled drawer; grid columns adapt. | Product skeletons; empty catalog message; retry on API failure. | Keyboard-operable controls; announce result count and page changes. |
| Category page | Breadcrumb, category title/description, filters, product grid. | Browse products and category sublinks. | Same adaptive grid and filter drawer as shop. | Empty category guidance; category/product API errors with retry. | Breadcrumb navigation labelled; headings reflect category hierarchy. |
| Product details | Breadcrumb, image gallery, title, price, options, stock, quantity, add-to-cart. | Select variant, gallery image, quantity, add item. | Gallery and purchase panel stack; sticky purchase action only if it does not obscure content. | Image placeholders; unavailable state; explicit price/stock errors. | Gallery controls labelled; variant selection by keyboard; status announced. |
| Search results | Search field, query summary, filters/sort, product grid. | Edit query, submit, refine and clear filters. | Search remains usable; filters in drawer on mobile. | Loading results; no-results suggestions; retry on failure. | Search field has label; announce result count and no-results status. |
| Wishlist | Page title and saved-product grid/list. | Remove saved item; move/add to cart if supported. | Responsive product grid; controls remain reachable. | Sign-in prompt if required; empty state links to shopping; error with retry. | Removal buttons name the product; update announced. |
| Cart | Cart lines, quantity controls, subtotal/summary, continue shopping, checkout action. | Change quantity, remove line, proceed to checkout. | Summary follows items; avoid cramped side-by-side layout. | Empty-cart guidance; unavailable item warning; update errors preserve last known state. | Quantity controls labelled; totals and changes announced. |
| Checkout | Progress indicator, contact/address, delivery/payment summary, totals. | Enter/select address, review, submit payment/order. | Single-column steps; summary collapses without hiding totals. | Preserve safe form data; show stock/price changes; recover from payment/API errors. | Group fields with legends; errors linked to fields; clear progress and focus. |
| Order confirmation | Confirmation title, order summary, status, next steps. | View order details/history or continue shopping. | Stack summary sections. | Fetch state skeleton; no confirmation until server verifies; retry on retrieval error. | Success is communicated in text, not color alone; clear heading and status. |
| Login | Compact auth form, Google action if confirmed, signup link. | Submit credentials, toggle password visibility, OAuth redirect. | Full-width form on mobile, constrained panel on larger screens. | Pending button; field errors; generic/recoverable auth failure. | Labels, password toggle accessible name, errors announced. |
| Signup | Auth form for name/email/phone/password/confirmation as agreed. | Submit, reveal password, proceed to verification if required. | Single-column form at all widths. | Pending state; inline validation; duplicate/server error recovery. | Field descriptions and errors connected; logical focus order. |
| Forgot password | Email form and neutral confirmation screen. | Request reset; use emailed reset link if backend supports it. | Single-column form. | Pending, invalid email, and generic confirmation states. | Avoid account-existence disclosure; accessible status announcement. |
| Customer account | Account navigation, profile/contact details, saved addresses. | Edit allowed details, manage addresses, logout. | Sidebar becomes a labelled menu on small screens. | Skeleton profile; no saved addresses prompt; errors retain entered data. | Clear section headings and labelled forms. |
| Order history | Order list with dates, totals, statuses, detail links. | Open order, track if supported, paginate. | Cards or compact table; avoid horizontal overflow. | Empty state links to shop; loading rows; retry error. | Status expressed in text; table headers or equivalent labels. |
| About Us | Store-configured content and optional media. | Follow internal links. | Readable text width; images stack. | Content skeleton; approved fallback or retry on error. | Heading hierarchy, image alt, readable line length. |
| Contact Us | Contact details and approved contact form. | Submit inquiry or follow mail/phone links. | Full-width form; details stack. | Pending, validation, success, and submission failure states. | Labels, error summary, accessible success message. |
| Policies | Index or individual policy page: shipping, returns, privacy, terms. | Navigate among policies; follow anchors. | Single readable column. | Content unavailable message and retry if dynamically loaded. | Semantic headings, anchor labels, updated policy context if available. |

## Admin-facing pages

Admin UI is not implemented. Every operation must rely on backend authorization; hiding a page in the frontend is not access control.

| Page | Layout and main components | Main interactions | Responsive behavior | Loading, empty, and error states | Accessibility |
|---|---|---|---|---|---|
| Dashboard | Admin shell, summary metrics, recent orders, alerts. | Open operational queues and reports. | Metric cards wrap; charts have text alternatives. | Loading metric cards; first-use guidance; partial-data errors identified. | Each metric has a label and equivalent text; landmarks. |
| Products | Search/filter toolbar, product table/list, create action. | Search, filter, edit/archive, pagination. | Table becomes cards or scroll region with labels. | Empty catalog CTA; loading rows; retry API failures. | Table headers, labelled actions, keyboard controls. |
| Add/Edit Product | Product form, pricing/availability, image manager, save/cancel. | Create/update product and upload/remove images. | Form sections stack; actions stay visible. | Upload/progress states; validation; save conflict/server errors. | Field grouping, image controls with labels, error summary/focus. |
| Categories | Category list/tree, create/edit form. | Create, rename, order, archive; hierarchy only if approved. | Tree/list adapts without horizontal scroll. | Empty category prompt; load/save errors. | Tree semantics or simple list semantics, keyboard support. |
| Inventory | SKU/variant stock list, adjustment controls, history if supported. | Adjust stock, filter low stock. | Table adapts to cards/scroll region. | No inventory data guidance; save and concurrency errors. | Quantity fields labelled; announce saved values and errors. |
| Orders | Filterable order queue and order detail/status panel. | Inspect, transition allowed states, add tracking only if supported. | Detail panel stacks or opens as a route. | Empty queue; loading; stale/transition conflicts shown explicitly. | Status text, labelled actions, confirmation for consequential transitions. |
| Customers | Searchable customer list and detail summary. | Search and inspect authorized customer data. | Table becomes labelled cards. | Empty and retry states; unauthorized data is not rendered. | Minimize sensitive display; clear column headings. |
| Coupons | Coupon list and create/edit form. | Configure eligibility, dates, usage rules if approved. | Form sections stack. | Empty state; validation and save errors. | Explain constraints and date/time semantics accessibly. |
| Store settings | Brand/configuration sections for an authorized store. | Edit logo, colors, content, and settings only as approved. | Grouped sections; preview adapts. | Initial configuration guidance; save/asset failures. | Preview not sole representation; labels and contrast checks. |

## Cross-page behavior

- Keep navigation, typography, focus, form errors, and status messages consistent.
- Preserve user input when a request fails where safe.
- Do not show a paid/confirmed state until the backend confirms it.
- Include visible keyboard focus, semantic HTML, responsive reflow, and non-color status cues.
- Page-level SEO metadata and meaningful URLs are covered in [SEO_STRATEGY.md](./SEO_STRATEGY.md).

