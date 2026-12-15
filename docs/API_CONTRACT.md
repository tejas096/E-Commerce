# API Contract

## Purpose and evidence policy

This document records only API behavior found in the current backend source. Proposed paths are clearly labeled and are not approved or implemented contracts. Confirm request/response details with Developer 2 before frontend integration.

## Base URL and shared behavior

- The backend reads `PORT` and falls back to port `5000`; no frontend API base URL/configuration was found.
- API routes are mounted under `/api`; auth routes are mounted under `/api/auth`.
- Auth routes use a 15-minute auth rate limiter. The app also applies a global API rate limiter.
- Authentication uses a JWT cookie named `token` (`httpOnly`, `secure`, `sameSite: "lax"`, seven-day max age in the token signer).
- CORS allows credentials and currently reflects the request origin. Production origin policy and cross-origin cookie behavior require backend-owner confirmation.
- Successful JSON auth responses use `{ success: true, message: string, data?: object }`.

## 1. Existing verified APIs

### `POST /api/auth/signup`

- **Purpose:** Create a local user and issue an auth cookie.
- **Authentication:** Not required.
- **Request body:** `name` (trimmed, 2–50 characters), `email` (trimmed, valid, lowercased), optional `mobileNumber` (10 digits beginning 6–9), `password` (6–100 characters), `confirmPassword` (required; must match). Unknown properties are not documented as accepted.
- **Success:** HTTP 200; `{ "success": true, "message": "User Signed in Successfully.", "data": <safe user> }`. `data` is the created Prisma user with `password` removed; available user fields are defined by the current Prisma `User` model.
- **Errors verified:** Zod validation returns HTTP 400 with `{ message: "Validation Failed", errors: [{ path, message }] }`. Duplicate email returns HTTP 400 with `{ message: "User Already Exist" }`. Other unhandled errors use HTTP 500 `{ success: false, message }`.
- **Availability:** Implemented and mounted. No frontend form currently exists.

### `POST /api/auth/login`

- **Purpose:** Authenticate a local user and issue an auth cookie.
- **Authentication:** Not required.
- **Request body:** `email` (valid email), `password` (minimum six characters).
- **Success:** HTTP 200; `{ "success": true, "message": "User Logged in Successfully.", "data": <safe user> }`. Password is omitted from `data`.
- **Errors verified:** Invalid input returns HTTP 400 in the Zod error format above. Missing user returns HTTP 404 `{ message: "User Not Found" }`. Wrong password currently returns HTTP 500 `{ message: "Wrong Password" }` through `ExpressError` handling.
- **Availability:** Implemented and mounted. No frontend form currently exists.

### `DELETE /api/auth/logout`

- **Purpose:** Clear the auth cookie.
- **Authentication:** Required; sends the `token` cookie. The route runs token validation before the controller.
- **Request body:** None used by the controller.
- **Success:** HTTP 200; `{ "success": true, "message": "User Logout Successfully." }`.
- **Errors verified:** Missing token becomes HTTP 401 `{ message: "Token Not Found" }`. Other token verification errors are passed to generic error middleware; their exact status/body is not a stable verified contract.
- **Availability:** Implemented and mounted. No frontend logout control currently exists.

### `GET /api/auth/google`

- **Purpose:** Start Google OAuth with `profile` and `email` scopes.
- **Authentication:** Not required; Google provider interaction is required.
- **Request body:** None.
- **Response:** Passport redirects to the provider; no JSON response contract.
- **Errors:** Provider/configuration failures are not documented as a stable response contract.
- **Availability:** Route and Passport strategy exist. Credentials, deployed callback configuration, and end-to-end behavior are unverified.

### `GET /api/auth/google/callback`

- **Purpose:** Complete Google OAuth, find/create a user, set the JWT cookie, and redirect to the frontend.
- **Authentication:** OAuth callback; not an existing local token requirement.
- **Request body:** None.
- **Response:** Redirects to `${CLIENT_URL}/outh-success`; no JSON response contract.
- **Errors:** No stable JSON failure contract is verified.
- **Availability:** Route and handler exist. The target route, configured credentials, and full frontend flow are unverified.

## Shared current error behavior

The centralized error handler formats Zod issues as above, returns `ExpressError` as `{ message }` with its configured status, and returns other errors as HTTP 500 `{ success: false, message }`. Some controller-specific errors therefore expose different envelopes. The frontend should not normalize these into a single assumed contract until the backend owner confirms it.

## 2. Planned frontend API requirements

These are frontend needs, not existing endpoint contracts:

- A way to determine the current authenticated user/session on page reload.
- Product/category listing and detail data, including stable IDs/slugs, image references, availability, pagination, search, filters, and sort.
- Cart read/update operations and an agreed guest-cart persistence/merge strategy.
- Address management and checkout submission.
- Server-confirmed order and payment state.
- Customer order history/details and profile updates.
- Admin catalog, inventory, order, and store-setting operations.

## 3. Missing backend APIs

No mounted API was found for user profile, products, categories, search, filters, sorting, wishlist, cart, addresses, checkout, orders, payment, inventory, or administration. These require backend implementation by Developer 2 and explicit contract agreement; this document does not create them.

## 4. APIs requiring backend developer confirmation

Before wiring frontend auth, confirm:

- Exact safe-user response fields and whether they should be returned to the browser.
- Login failure statuses/messages, particularly current user-not-found and wrong-password behavior.
- Current-user/session lookup endpoint (none found).
- Cookie domain/path/secure policy, local development behavior, credentialed CORS allow-list, and frontend origin.
- Google OAuth callback URL, frontend destination (`/outh-success` in current code), failure handling, and account-linking behavior.
- Stable API error schema, request size limits, pagination conventions, and API versioning strategy.
- Product/cart/checkout/payment/admin contracts, authorization rules, and idempotency behavior before those screens are built.

