# Development Phases

## Planning assumptions

This roadmap follows the requested phase order. It is not a commitment to dates or proof that backend dependencies are available. Any backend work remains Developer 2's responsibility. The MVP boundary and product decisions in [DECISIONS_AND_OPEN_QUESTIONS.md](./DECISIONS_AND_OPEN_QUESTIONS.md) must be confirmed before dependent work.

## Phase 0 — Repository Audit and Planning

- **Objective:** Establish verified baseline, ownership, architecture, and product/API decisions.
- **Tasks:** Audit source and dependencies; document current vs proposed architecture; confirm API contracts, design system, SEO direction, and MVP.
- **Dependencies:** Repository access and availability of both developers for decisions.
- **Deliverables:** The documentation set, confirmed API contracts, prioritized backlog, decision log.
- **Acceptance criteria:** Implemented/partial/missing/unknown status is evidence-based; ownership boundaries are explicit; unresolved decisions are assigned.
- **Definition of Done:** Both developers review docs and identify the first approved scope.
- **Frontend responsibility:** Audit frontend, propose UI architecture/design and document API requirements.
- **Backend dependency:** Backend owner verifies auth/API behavior and identifies backend prerequisites.

## Phase 1 — Frontend Foundation

- **Objective:** Establish an accessible, responsive application shell without inventing backend contracts.
- **Tasks:** Configure routing/layout, apply approved design tokens, build necessary shared UI, add a single API client, define common loading/error handling, establish SEO metadata conventions.
- **Dependencies:** Phase 0 decisions; API base URL and credentialed CORS/cookie agreement.
- **Deliverables:** Route shell, reusable primitives, API client, error boundary/pattern, SEO baseline.
- **Acceptance criteria:** Required public routes render, keyboard/responsive checks pass, and API failures are explicit.
- **Definition of Done:** Build/lint and agreed frontend checks pass; no backend files changed by frontend work.
- **Frontend responsibility:** Implement UI and test it.
- **Backend dependency:** Confirm origins, cookie behavior, error shape, and API base URL.

## Phase 2 — Authentication Integration

- **Objective:** Connect customer-facing auth screens to verified existing auth APIs.
- **Tasks:** Login, signup, logout, auth state on refresh, protected customer navigation, Google OAuth only after callback/config confirmation.
- **Dependencies:** Phase 1 and approved auth contract.
- **Deliverables:** Auth screens and session-aware navigation.
- **Acceptance criteria:** Valid and invalid flows display correct feedback; logout clears frontend state; auth remains cookie-based.
- **Definition of Done:** Auth UI tests cover validation, request failure, success, and relevant navigation.
- **Frontend responsibility:** Forms, accessible errors, route behavior, integration tests.
- **Backend dependency:** Confirm exact response/error contracts, current-user lookup needs, cookie/CORS configuration, OAuth callback.

## Phase 3 — Storefront

- **Objective:** Enable shoppers to discover categories and products.
- **Tasks:** Home page, navigation, categories, product listing, search, filters, sorting.
- **Dependencies:** Catalog/category APIs, approved content/brand configuration, pagination and URL rules.
- **Deliverables:** Responsive public catalog pages.
- **Acceptance criteria:** Results reflect agreed filters/sort; URLs and empty/loading/error states behave predictably.
- **Definition of Done:** Integration and accessibility checks pass against reviewed API contracts.
- **Frontend responsibility:** Storefront pages and client query layer.
- **Backend dependency:** Catalog/category/search endpoints, product data, image references, tenant/store resolution.

## Phase 4 — Product Experience

- **Objective:** Help customers evaluate and save products.
- **Tasks:** Product details, image gallery, variants, wishlist, related products if approved.
- **Dependencies:** Product/variant, media, inventory, wishlist contracts; wishlist priority decision.
- **Deliverables:** Product detail and approved save/related-product flows.
- **Acceptance criteria:** Variant, price, and availability reflect backend values; unavailable items cannot be represented as purchasable.
- **Definition of Done:** Product flows and responsive gallery tested with representative data.
- **Frontend responsibility:** Product UI and interaction/accessibility testing.
- **Backend dependency:** Product details, variant and stock semantics, image strategy, wishlist API if in scope.

## Phase 5 — Shopping Experience

- **Objective:** Let shoppers prepare a valid order.
- **Tasks:** Cart, quantity changes, address management, checkout review.
- **Dependencies:** Cart persistence, guest-cart, address, pricing, shipping/tax, stock, and checkout contracts.
- **Deliverables:** Cart and pre-payment checkout UI.
- **Acceptance criteria:** Backend revalidation changes are surfaced; totals are not treated as client-authoritative.
- **Definition of Done:** Cart/checkout edge cases and errors tested; no duplicate submission behavior.
- **Frontend responsibility:** Cart and checkout interaction flows.
- **Backend dependency:** Cart/address/checkout APIs and authoritative price/stock rules.

## Phase 6 — Orders and Payments

- **Objective:** Complete secure payment and order follow-up.
- **Tasks:** Provider checkout UI, order confirmation, order history/details.
- **Dependencies:** Approved payment lifecycle, provider configuration, webhook/idempotency and order APIs.
- **Deliverables:** Payment handoff/result screens and order pages.
- **Acceptance criteria:** Only server-confirmed state is shown; failures, pending states, refresh, and duplicate callbacks are handled.
- **Definition of Done:** Test provider sandbox integration and server-side verification with backend owner; operational failure paths reviewed.
- **Frontend responsibility:** Provider UI integration and order views; never verify payment secrets client-side.
- **Backend dependency:** Provider order creation, signature/webhook verification, idempotency, refunds, order state/history APIs.

## Phase 7 — Admin Frontend

- **Objective:** Provide authorized store operations.
- **Tasks:** Dashboard, product/category management UI, inventory, orders, customers, coupons, store settings as approved.
- **Dependencies:** Admin roles, tenant isolation, APIs, audit/state-transition policies.
- **Deliverables:** Admin routes and workflows for approved scope.
- **Acceptance criteria:** Unauthorized API actions are denied by backend; UI accurately reflects permissions and operation outcomes.
- **Definition of Done:** Role/tenant scenarios and consequential actions are tested.
- **Frontend responsibility:** Admin UI and usability; no frontend-only authorization assumptions.
- **Backend dependency:** Admin authorization and all management APIs.

## Phase 8 — SEO, Testing and Optimization

- **Objective:** Validate search discoverability, quality, and performance.
- **Tasks:** SEO audit, accessibility audit, performance audit, responsive testing, integration and error-state testing.
- **Dependencies:** Representative deployed routes/data and approved rendering strategy.
- **Deliverables:** Audit results, issue list, regression checks, performance baseline.
- **Acceptance criteria:** Agreed metrics/targets are met or deviations are explicitly accepted.
- **Definition of Done:** Critical journeys pass on supported browsers/devices and canonical/metadata/schema are verified.
- **Frontend responsibility:** Audits, fixes in frontend scope, and test evidence.
- **Backend dependency:** Crawlable product data, sitemap/route behavior, performance and API stability.

## Phase 9 — Deployment and Handover

- **Objective:** Release with operational ownership and safe configuration.
- **Tasks:** Production configuration, domain/tenant setup, deployment, monitoring, documentation, handover.
- **Dependencies:** Approved hosting, domains, secrets management, CI, backup and incident plans.
- **Deliverables:** Deployed application and handover materials.
- **Acceptance criteria:** Production smoke tests pass; no secret values are exposed; monitoring and rollback process are known.
- **Definition of Done:** Both owners sign off on deployment, support ownership, and known issues.
- **Frontend responsibility:** Frontend build/deployment checks, metadata/domain verification, handover.
- **Backend dependency:** API deployment, production CORS/cookies/OAuth, database and integration configuration.

