# Decisions and Open Questions

Maintain this file as the shared record of approved decisions, unresolved questions, risks, and backend dependencies. A proposal elsewhere in `/docs` is not an approved decision.

## Confirmed decisions and constraints

- The product is intended to be a reusable, customizable e-commerce platform for multiple businesses/brands, not a single-brand website.
- Existing stack is React 19, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Zustand, React Hook Form, and Zod on the frontend; Node.js, Express 5, TypeScript, Prisma, and MongoDB on the backend.
- Razorpay, Cloudinary, Nodemailer, Passport Google OAuth, JWT cookies, and bcrypt are declared/used as described in the audit; package presence alone does not establish a working integration.
- Developer 1 owns frontend; Developer 2 owns backend. Frontend may inspect backend read-only. Backend changes require Developer 2's approval.
- Current code verifies basic auth routes and a user schema; commerce APIs/features are not verified as implemented.
- Planning documents distinguish current behavior from proposed requirements.

## Pending decisions requiring team confirmation

| Decision | Options/questions | Needed from |
|---|---|---|
| MVP and release scope | Which customer and admin features are required at first release? Is wishlist deferred? | Product owners / both developers |
| Business categories | Which initial categories and catalog needs must be supported? | Product owner |
| Multi-business configuration | How is a store resolved (domain/subdomain/config)? What is tenant isolation and platform-operator access? | Product owner and backend owner |
| Product model | Product fields, options/variants, SKU, categories, slug rules, images, archive behavior. | Backend owner with product input |
| Inventory | Stock units, reservations, oversell handling, adjustments, and audit history. | Backend owner / operations |
| Cart | Guest checkout support, guest persistence, cart merge on login, cart expiration, and price refresh. | Product owner and backend owner |
| Address and delivery | Address fields, delivery regions, shipping provider, rates, tracking, and restrictions. | Product owner and backend owner |
| Tax and coupons | Tax calculation responsibility, coupon eligibility/stacking/limits, and display rules. | Product owner and backend owner |
| Payment and orders | Razorpay capture/authorization flow, webhook source, idempotency, refunds, order states, cancellations, and reconciliation. | Backend owner / operations |
| Admin authorization | Admin roles, store membership, permission model, audit logging, platform-level access. | Product owner and backend owner |
| Authentication | Email/mobile verification, password reset, Google account linking, current-user lookup, session expiry. | Backend owner and product owner |
| API contract | API base URL, stable success/error envelopes, pagination, filtering, versioning, cookie/CORS settings. | Backend owner |
| SEO rendering | CSR validation vs prerender/SSR; dynamic catalog rendering, hosting and cache invalidation. | Both developers / product owner |
| Design customization | Brand tokens, content configuration, theme controls, per-store admin capabilities. | Product owner / frontend owner |
| Non-functional targets | Performance budgets, supported browsers, accessibility standard, availability/recovery targets. | Product owner / both developers |
| Deployment and operations | Hosting, domains, CI, secrets manager, monitoring, backups, incident response, and ownership. | Both developers / operations |
| Testing | Frontend and backend test runners, integration environment, browser matrix, release gates. | Both developers |

## Technical risks to track

- JWT signer and validator use a fallback secret if `SECRET` is unset; production configuration must be reviewed by Developer 2.
- Credentialed CORS currently reflects the request origin; deployment needs an approved trusted-origin policy.
- JWT cookie is marked `secure`; cross-origin/local-development behavior needs verification.
- Google callback currently redirects to `${CLIENT_URL}/outh-success`; confirm intended frontend route and provider setup.
- Wrong-password currently returns HTTP 500, while a missing user returns HTTP 404. Review error semantics and account-enumeration policy.
- Google OAuth-created users may have no password; password-login behavior for those accounts needs an explicit rule.
- No complete frontend auth flow, test suite, CI, deployment configuration, or `.env` example was found in the audit.
- Product/cart/order/payment data models and tenant isolation are absent, so premature frontend assumptions could create rework or security gaps.

## Backend dependencies for frontend

1. Confirm auth request/response/error contracts, current-user/session lookup, OAuth redirect, and production cookie/CORS behavior.
2. Provide product/category/search/filter/sort APIs and media reference semantics before storefront integration.
3. Define cart/guest-cart/address and server-side checkout validation before shopping flows.
4. Define payment verification, webhook/idempotency, and order states before payment UI.
5. Define tenant scoping, admin roles, and authorization before admin UI or multi-store configuration.
6. Define API error and pagination conventions before shared frontend service/query abstractions.

## Decision log

Record approved decisions here with date, decision, owner(s), rationale, and affected docs/code. No product or architecture proposal in the current documentation is considered approved until entered here by the team.

