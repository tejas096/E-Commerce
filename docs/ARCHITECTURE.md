# Architecture

## 1. Document status

This document separates what exists in the repository from proposed direction and decisions still owned by the team. Proposed architecture is not authorization to change the stack, backend, database schema, or deployment model.

## 2. Confirmed current architecture

```text
Browser
  └─ React 19 + TypeScript + Vite frontend
       └─ Current UI: placeholder App.tsx only

Node.js process
  └─ Express 5 + TypeScript API
       ├─ /api/auth/* routes
       └─ Prisma Client
            └─ MongoDB
```

Evidence: `frontend/src/main.tsx`, `frontend/src/App.tsx`, `backend/src/index.ts`, `backend/src/app.ts`, `backend/src/config/db.ts`, and `backend/prisma/schema.prisma`.

The Express app currently mounts the auth router only. User, guide, and review router lines are commented out; no product/cart/order router was found. The Prisma schema currently defines a `User` model. Commented relationship examples in the schema are not implemented models.

### Current architecture diagram

```mermaid
flowchart LR
  Browser[Browser] --> Vite[React + TypeScript + Vite]
  Vite --> Placeholder[Placeholder App]
  Browser --> Express[Node.js + Express API]
  Express --> Auth[Mounted auth routes]
  Express --> Prisma[Prisma Client]
  Prisma --> MongoDB[(MongoDB)]
```

This diagram describes the current code, not a deployed topology. Hosting, network boundaries, and production infrastructure are unknown.

## 3. Existing frontend setup

- Vite serves/builds the React TypeScript application.
- `main.tsx` mounts `App` under React `StrictMode`; `App.tsx` contains placeholder text.
- Tailwind CSS is imported into the global stylesheet and configured through the Vite plugin.
- React Router, TanStack Query, Zustand, React Hook Form, Zod, and Axios are declared dependencies, but no frontend feature integration was found in the inspected source.
- No application API client, router, query provider, store, component library, or test setup was found.

## 4. Existing backend setup

- `index.ts` loads environment configuration, connects Prisma, then starts Express.
- `app.ts` configures compression, Passport initialization, Helmet, CORS with credentials, cookie parsing, JSON/form parsing, and a global API rate limiter.
- `/api/auth/login`, `/api/auth/signup`, `/api/auth/logout`, `/api/auth/google`, and `/api/auth/google/callback` are registered.
- Auth input is validated with Zod. Password signup hashes with bcrypt. Auth responses omit the password. JWTs are set in an HTTP-only cookie and logout requires token validation.
- Prisma connects to MongoDB and currently models users and roles.
- A user router file is present but empty and not mounted.
- Middleware provides a 404 response and centralized validation/application error handling.

### Current authentication flow

1. Signup/login request is sent to the auth API.
2. The controller validates request data with Zod.
3. The service reads/writes a user through Prisma; signup hashes the password.
4. The controller signs a JWT and sets a cookie.
5. Protected logout validates the token and clears the cookie.
6. Google OAuth uses Passport to find or create a user and then sets a JWT cookie before redirecting to `CLIENT_URL/outh-success`.

The frontend does not currently implement these flows. The Google destination, credentials, cookie behavior across deployed origins, and full OAuth round-trip are not verified.

## 5. Proposed frontend architecture

This is a low-level proposal for discussion, not implemented structure:

- **Application shell and routing:** Define public storefront, customer account, checkout, and admin route groups. Guard admin-only UI for usability, while enforcing every permission in the backend.
- **Feature organization:** Keep catalog, cart, checkout, account, and admin UI separated into feature-level modules with shared UI primitives.
- **API access:** Use one typed Axios/API client for base URL, credentials, serialization, and normalized errors. Agree on API contracts with the backend owner before building dependent screens.
- **Server state:** Use TanStack Query for API-backed catalog, account, cart, and order data after backend contracts are established. Do not treat cached client data as authoritative for price, stock, authorization, or payment.
- **Client state:** Use Zustand only for transient/local UI state or a specifically agreed guest-cart approach. Decide when and how client state is reconciled with an authenticated server cart.
- **Forms:** Use React Hook Form with Zod/resolvers for client-side feedback; repeat all security and business validation on the backend.
- **SEO and accessibility:** Use semantic markup, accessible interactions, unique page metadata, crawlable URLs, and a rendering strategy that exposes product/category content to crawlers.

### Responsibilities of the selected frontend tools

- **React:** Compose the UI from components and feature screens.
- **React Router:** Own client-side route matching, navigation, and route-level layouts. It is declared but not currently configured in the app.
- **TanStack Query:** Own API-backed server state, caching, request lifecycle, and invalidation. It is declared but not currently configured.
- **Zustand:** Own only appropriate client-local state (for example transient UI state); it must not duplicate server-owned cart, order, stock, or price data. It is declared but not currently configured.
- **React Hook Form:** Manage form state and field interactions. It is declared but not currently used.
- **Zod:** Validate/parse form input on the client for prompt feedback. Client validation is not a security boundary; backend validation remains authoritative. It is already used by backend auth code.
- **Axios:** A single shared HTTP client is a proposal because Axios is already declared. Do not introduce another HTTP or server-state library without approval. No frontend API client currently exists.

### Proposed API and request flow

```mermaid
flowchart LR
  Page[Route / feature component] --> Hook[Feature query or mutation hook]
  Hook --> Service[Typed API service]
  Service --> Client[Shared Axios client]
  Client --> API[Agreed Express API contract]
  API --> Query[Backend validation and authorization]
  Query --> DB[Prisma / MongoDB]
  API --> Client
  Client --> Hook
  Hook --> Page
```

The proposed flow keeps endpoint details out of presentational components. Query hooks should model loading, success, empty, and error states; mutations should invalidate or update only relevant cached data after confirmed API success. Cookie-based auth requires an agreed credential/CORS setup with the backend owner. The frontend must never treat its own state as proof of authorization or payment.

### Proposed form and validation flow

Use React Hook Form to manage field values and interaction state, with Zod/resolvers for client-side parsing and inline feedback. Keep schemas aligned to reviewed API contracts where practical. The backend must repeat validation and enforce business rules; report server validation errors at both field and form levels without silently discarding them.

## 6. Proposed backend architecture and contracts

No new backend modules are implemented by this document. Subject to review by Developer 2, the backend can evolve into separately owned route/controller/service/repository modules for catalog, cart, address, order, and administration. Keep authorization, pricing, inventory, and payment decisions authoritative on the server.

Frontend/backend contract requirements:

- Define request/response and error schemas before integrating each feature.
- Define cookie credentials, CORS origin allow-list, and local/deployed origin behavior together.
- Use server-side ownership checks for customer data and role/policy checks for administrative operations.
- Define pagination, filtering, sorting, and stable product identifiers/slugs for catalog APIs.
- Define idempotent checkout/payment operations and validated order state transitions.
- Keep secrets server-side; frontend configuration must contain only public values.
- Backend changes require approval from the backend owner and must not be made by the frontend owner.

### Image management

Current code does not show frontend image uploads or a configured Cloudinary flow. The proposed flow is: frontend selects an image and shows a local preview; the agreed backend upload endpoint validates file type/size and authorizes the operation; the backend stores/transforms the image through Cloudinary and returns an agreed public asset reference; the product API stores that reference. The backend remains responsible for upload authorization and secrets. Confirm accepted formats, size limits, transformations, responsive variants, and deletion/cleanup behavior before implementation.

### Payment flow

Razorpay is a declared dependency, but no payment endpoints or flow were found. Proposed flow, subject to backend approval:

1. Frontend submits checkout intent to the backend using the agreed cart/address references.
2. Backend revalidates prices, availability, shipping/tax rules, and creates a pending order/payment attempt.
3. Backend creates the provider order and returns only the fields needed by the approved frontend SDK flow.
4. Frontend opens the provider checkout and returns the provider result to the backend.
5. Backend verifies signatures and/or provider webhooks, processes duplicate events idempotently, and updates payment/order state.
6. Frontend fetches the server-confirmed order state; it never marks an order paid based only on browser state.

Capture/authorization policy, webhook endpoint, retries, refunds, and state transitions are unresolved backend requirements.

### Error handling

**Current:** Express has 404 and centralized error middleware. Zod errors return HTTP 400 with a `Validation Failed` message and issue path/message entries. `ExpressError` returns its status and message; other errors return HTTP 500. Auth responses use an `{ success, message, data? }` success wrapper.

**Proposed frontend behavior:** Normalize only the agreed API error envelope in the shared client; preserve field-level validation details, distinguish authentication/authorization/network/server failures, and show a useful recovery action. Keep query/mutation errors visible and retry only safe operations. Do not silently convert errors into successful empty results.

## 7. Database interaction

### Confirmed

- Prisma Client connects to MongoDB using `DATABASE_URL`.
- The current schema defines `User` with a role, optional mobile number/password/images, verification flags, and timestamps.

### Not designed or implemented

Product/category, product variant, inventory, cart, address, order, payment, coupon, shipping, and tenant/store models are absent. Do not infer a final schema from the commented relation examples in `schema.prisma`.

Before modeling these, agree on:

- Tenant/store identity and isolation, including whether every commerce record is tenant-scoped.
- Product option/variant and SKU rules.
- Inventory reservations and concurrent checkout behavior.
- Guest and signed-in cart merge/persistence behavior.
- Immutable order line/price snapshots and order/payment state transitions.
- Address retention/privacy, shipping, tax, coupon, and refund requirements.

## 8. SEO and rendering strategy

The current React + Vite setup is a client-rendered SPA; no SSR, prerendering, route metadata, sitemap, or structured data implementation was found. CSR can provide a functioning storefront, but relying on it alone does not yet satisfy the stated requirement for crawlable, indexable product/category pages.

Options to evaluate without changing the stack automatically:

1. **Keep Vite CSR:** Simplest operationally. Verify crawler support and indexing for product pages; ensure metadata and content are available when rendered. Do not assume this meets SEO goals.
2. **Prerender static routes/content:** Can improve initial HTML for known routes, but dynamic catalog changes and route generation need a rebuild/update strategy.
3. **Add a React SSR-capable rendering layer or framework:** Can provide server-rendered product/category pages and metadata, at the cost of deployment/runtime complexity and a larger architecture decision. Evaluate compatibility with the existing React/TypeScript stack and get approval before migration.

Regardless of option, plan meaningful product/category URLs, unique titles/descriptions, canonical handling, semantic HTML, product structured data, sitemap generation, optimized images, and accessibility. Confirm rendering and hosting choices with the team before implementation.

## 9. Multi-business configuration

The product brief requires reusable storefronts, but no tenant resolution or data isolation mechanism exists in code. Pending product/security decision:

- Define how a request maps to a store (domain, subdomain, or another approved identifier).
- Define per-store branding, content, catalog visibility, settings, and administrative membership.
- Ensure database reads/writes and authorization are scoped to the resolved store.
- Decide whether a platform operator can access multiple stores and how that access is audited.
- Never rely on client-supplied tenant identifiers without server-side authorization.

## 10. Integrations

Declared dependencies exist for Razorpay, Cloudinary, and Nodemailer; implementation/configuration was not found in the inspected source. Treat each as a backend requirement requiring owner review:

- **Payments:** Provider order creation, signature/result verification, webhook processing, duplicate-event handling, refunds, and secrets.
- **Media:** Upload authorization, file validation, transformations, and lifecycle/cleanup.
- **Email:** Verified sender/configuration, templates, delivery failure handling, and notification triggers.
- **Google OAuth:** Confirm credentials, exact callback URLs, account linking, frontend redirect path, cookie settings, and failure handling.

## 11. Confirmed decisions

- The existing stack is React 19/TypeScript/Vite/Tailwind on the frontend and Node.js/Express 5/TypeScript/Prisma/MongoDB on the backend.
- Backend ownership belongs to Developer 2; Developer 1 inspects backend read-only and submits backend requirements for review.
- The project is intended to support multiple businesses/brands, not one fixed brand.
- Documentation and planning must precede frontend feature implementation.

## 12. Pending decisions

- MVP boundary and supported business categories.
- Tenant identification, configuration, and data isolation.
- Product/variant, stock, cart, guest checkout, address, tax, shipping, coupon, and order models/rules.
- Admin roles and platform-operator responsibilities.
- OAuth account behavior, frontend callback, and email/mobile verification.
- Payment lifecycle, webhooks, refunds, and idempotency.
- SEO rendering/hosting strategy and browser/performance/accessibility targets.
- Deployment, secrets management, CI, logging/monitoring, backups, and test strategy.

## 13. Technical risks and items to verify

- `signToken.ts` and `tokenValidate.ts` use a fallback JWT secret when `SECRET` is unset. Production startup should require an explicit secret; confirm remediation with the backend owner.
- CORS currently reflects the request origin (`origin: true`) while allowing credentials. Confirm an explicit trusted-origin policy for deployment.
- The JWT cookie is configured `secure: true`; verify local development and production behavior across frontend/backend origins.
- The Google callback redirects to `/outh-success`; confirm whether this is the intended route and that it exists in the future frontend.
- Login reports a wrong password with status 500; review error status and avoid revealing whether an account exists.
- OAuth-created users may have no password, while password login compares against the stored password; define the intended behavior for provider-only accounts.
- OAuth strategy configuration defaults missing client credentials to empty strings; fail clearly when required configuration is absent.
- No environment example, test files/scripts, CI workflow, or deployment configuration was found during this audit. Actual runtime environment values were not read or recorded.
- Declared integrations (Razorpay, Cloudinary, Nodemailer) are not evidence of working integrations.

## 14. Backend requirements for frontend work

Before dependent frontend implementation, request the backend owner to confirm/document:

1. Auth response shapes, cookie/CORS settings, current-user endpoint, and OAuth redirect.
2. Product/category/search/filter/sort API contract and image URL behavior.
3. Cart and guest-cart persistence/merge rules.
4. Address, checkout, order, inventory, and payment contracts and error/state models.
5. Store/tenant resolution and admin authorization.

