# Project Overview

## Vision

Build a reusable, customizable e-commerce platform that can serve multiple businesses and brands. Each storefront should be configurable for its own branding, products, categories, content, and settings rather than being hard-coded for one retailer.

## Problem and goals

The project aims to give businesses a maintainable way to operate a branded online store, while giving customers a clear, accessible, and reliable shopping experience. The intended platform should support the journey from product discovery through purchase and order management, with room to support different business categories.

Goals stated for the project:

- Deliver a professional, responsive, SEO-conscious shopping experience.
- Support reusable storefronts and configurable brand content.
- Keep the codebase maintainable and scalable as commerce features are added.
- Separate frontend and backend ownership and coordinate API dependencies.

## Target customers and users

- **Target customers:** Businesses and brands that need an online storefront. Specific industries, customer segments, and commercial model are not yet confirmed.
- **Store shoppers:** Browse products, manage a cart, and place and track orders.
- **Store administrators:** Manage products, inventory, and orders.
- **Platform operators:** A platform-level role or workflow for onboarding and managing multiple businesses has not been defined.

## Scope

### Intended product scope

The requested product scope includes authentication, storefront discovery, product catalog and categories, search and filtering, wishlist, cart, address management, checkout and payment, customer accounts and order history, and administrative product, inventory, and order management.

The MVP boundary is **pending team confirmation**. See [PRD.md](./PRD.md) for a proposed MVP split and per-feature status.

### Provisional out of scope

The project brief does not define native mobile applications, a marketplace for unrelated sellers, or external fulfillment/shipping integrations. Treat these as out of scope for the initial release unless the team approves them; this is not a permanent product decision.

## Technology stack

### Frontend

- React 19, TypeScript, Vite, Tailwind CSS.
- React Router, TanStack Query, Zustand, React Hook Form, and Zod are declared dependencies.
- Current frontend source consists of the Vite entry point, global stylesheet, and a placeholder `App.tsx`. The declared routing, query, state, and form libraries are not yet wired into application features.

### Backend

- Node.js, Express 5, TypeScript, Prisma, and MongoDB.
- Authentication dependencies include Passport Google OAuth, JWT, and bcrypt.
- Other declared integrations include Razorpay, Cloudinary, and Nodemailer. Their packages are present, but corresponding commerce integrations are not verified as implemented.

### Evidence

See `frontend/package.json`, `backend/package.json`, `frontend/src/App.tsx`, `backend/src/app.ts`, and `backend/prisma/schema.prisma`.

## Documentation map

- [Product requirements](./PRD.md)
- [System architecture](./ARCHITECTURE.md)
- [Frontend architecture](./FRONTEND_ARCHITECTURE.md)
- [API contracts](./API_CONTRACT.md)
- [Design system](./DESIGN_SYSTEM.md)
- [UI/UX specification](./UI_UX_SPECIFICATION.md)
- [SEO strategy](./SEO_STRATEGY.md)
- [Development phases](./DEVELOPMENT_PHASES.md)
- [Development rules](./DEVELOPMENT_RULES.md)
- [Testing strategy](./TESTING_STRATEGY.md)
- [Decisions and open questions](./DECISIONS_AND_OPEN_QUESTIONS.md)

## Team responsibilities

As specified in the project brief:

- **Developer 1 (frontend):** UI/UX, responsive React application, frontend architecture and routing, API integration, client/server state, forms and validation, SEO, accessibility, and frontend testing.
- **Developer 2 (backend):** Express architecture and APIs, authentication/authorization, Prisma and MongoDB, product/cart/order APIs, payments, Cloudinary, email, validation, and backend security.

The backend is owned by Developer 2. Frontend work must treat backend code and the Prisma schema as read-only. Any required backend changes should be documented as backend requirements and agreed with the backend developer before implementation.

## Current project status

### Verified as implemented

- Express server startup and Prisma connection to MongoDB.
- Signup and login with Zod validation and bcrypt password hashing.
- JWT cookie creation and protected logout.
- Google OAuth routes and Passport strategy scaffolding.
- Express middleware for CORS, Helmet, compression, cookies, request parsing, rate limiting, 404 handling, and error responses.
- A Prisma `User` model.

### Partial or not verified end to end

- Google OAuth is configured in backend code, but credentials, deployment callback configuration, and the frontend callback destination are not verified.
- Authenticated user endpoints are not mounted; no user profile feature was found.
- Integration dependencies for payments, images, and email exist, but working flows were not found.

### Not implemented in the inspected source

- Storefront pages and frontend navigation.
- Product and category models/APIs, product browsing, search, filters, and sorting.
- Wishlist, cart, addresses, checkout, orders, and payment flow.
- Admin dashboard and product, inventory, or order management.

## Unknowns and decisions to confirm

- Initial business categories, tenant onboarding, and per-business configuration/isolation model.
- MVP boundary and release priorities.
- Product variants, inventory reservation, shipping, coupons, taxes, and returns policies.
- Payment capture/refund and order state rules.
- SEO rendering approach and deployment platforms.
- Production CORS, cookie, OAuth, and secret-management configuration.
- Test strategy, CI, hosting, monitoring, and backup requirements.

