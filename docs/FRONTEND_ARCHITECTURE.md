# Frontend Architecture

## Status and boundaries

This is a proposed React structure for discussion. It does not create, move, or authorize changes to source files. The current frontend contains `App.tsx`, `main.tsx`, and `index.css`; the proposed feature folders below do not exist yet. Keep the existing React 19, TypeScript, Vite, Tailwind, React Router, TanStack Query, Zustand, React Hook Form, and Zod stack.

## Proposed folder structure

```text
frontend/src/
  app/
    AppProviders.tsx
    router.tsx
  assets/
  components/
    common/
    layout/
    ui/
  features/
    auth/
      components/
      pages/
      services/
      hooks/
      schemas/
      types/
    products/
    categories/
    cart/
    wishlist/
    checkout/
    orders/
    account/
    admin/
  hooks/
  lib/
    apiClient.ts
    queryClient.ts
  routes/
  services/
  stores/
  types/
  utils/
  styles/
```

Create folders only as features need them; avoid empty scaffolding and speculative abstractions.

## Organization and responsibilities

- **Feature modules:** Keep feature-specific pages, components, hooks, service calls, schemas, and types close together. Share only stable functionality that is genuinely reused.
- **Components:** Page components compose feature-level UI. Reusable components should have clear inputs and avoid API calls or business rules hidden in presentation code.
- **`components/ui`:** Small accessible primitives such as buttons, inputs, badges, and dialogs; do not make a second design system inside individual features.
- **`components/layout`:** Storefront and admin shells, navigation, footer, and responsive structural elements.
- **API service layer:** Put HTTP calls in feature services or a small shared service layer. Use a single configured Axios client for base URL, credentials, and shared error handling after the backend contract is confirmed.
- **TanStack Query hooks:** Encapsulate API queries/mutations, caching keys, loading/error states, and cache invalidation. The server remains authoritative for account, products, prices, stock, carts, and orders.
- **Zustand stores:** Use for client-owned UI state (for example, drawer visibility) or a specifically approved guest-cart design. Do not copy all server data into Zustand.
- **TypeScript types:** Keep API boundary types near feature services; keep shared primitives in `types/` only when multiple features need them. Do not assume a proposed API response type is a verified backend contract.
- **Route organization:** Define route groups for storefront, customer account, checkout, and admin. Route guards improve navigation UX but never replace backend authorization.
- **`utils/` and `hooks/`:** Add focused shared helpers/hooks only after repeated use is established.

## Data and error states

Each route should explicitly handle:

- Initial loading and background refresh.
- Empty results distinct from request failures.
- Field-level validation and form submission failures.
- Recoverable network/server errors and retry behavior appropriate to the operation.
- Authentication expiry and access denial without pretending an action succeeded.

Use TanStack Query for API lifecycle and cache invalidation. Keep errors visible and preserve enough detail for a customer to recover. Avoid global state for data that can be queried from the backend.

## Forms and accessibility

Use React Hook Form for form state and Zod for client-side input feedback. The backend must repeat validation. Labels, instructions, errors, focus behavior, and keyboard operation must be accessible. Follow semantic HTML and the design tokens documented in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

## Route and API dependencies

Before feature work, agree on API endpoints, request/response shapes, cookie/CORS behavior, and error formats with the backend owner. See [API_CONTRACT.md](./API_CONTRACT.md). Product, cart, checkout, and admin screens must not invent backend behavior to make the UI appear complete.

