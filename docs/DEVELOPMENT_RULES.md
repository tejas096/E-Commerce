# Development Rules

These rules govern future AI-assisted work in this repository. They do not authorize any code change by themselves.

## 1. No unapproved changes

- Do not modify source code unless the user gives an explicit implementation task.
- For approved work, modify only files required for that task; avoid unrelated refactors.
- Inspect relevant files and current behavior first. For broad or sensitive work, explain the proposed files, impacts, dependencies, and plan, then wait for approval.
- Do not overwrite useful existing documentation without reviewing and preserving it.

## 2. Backend protection

Backend ownership belongs to Developer 2. Never edit `backend/**`, Prisma schema, database configuration, authentication, JWT, Passport, password hashing, middleware, environment files, payment implementation, backend dependencies, or database records.

Backend may be inspected read-only. If a frontend feature requires backend work, document it as a **BACKEND REQUIREMENT**, identify the contract needed, and wait for Developer 2's approval. Never implement a backend workaround.

## 3. No destructive or broad configuration changes without approval

Without explicit approval, do not delete, overwrite, rename project directories, change dependencies, alter build configuration, modify environment files, run database migrations, reset databases, or execute destructive shell/database operations.

## 4. Security-sensitive changes require approval

Do not independently change JWT handling, cookies, authentication, authorization, CORS, security headers, rate limiting, payment verification, secrets, or OAuth configuration.

## 5. Preserve existing behavior

Before an approved code change:

1. Inspect relevant files and call sites.
2. Understand dependencies and observable behavior.
3. Identify the smallest required changes.
4. Preserve unrelated work and existing functionality.
5. Validate the exact requested behavior with existing project checks.

## 6. Dependencies

Do not install packages without explaining why they are needed, what they provide, and whether an existing dependency can do the job. Wait for explicit approval before adding a dependency.

## 7. API contracts

Never assume endpoint names, request bodies, response shapes, error formats, or authorization behavior. Inspect actual backend APIs or ask Developer 2. Document proposed contracts as **PROPOSED**. Do not bypass backend validation or security.

## 8. Environment and secrets

Never expose, print, copy into docs, or commit secret values. Never modify `.env` files. Documentation may name environment variable keys, but must not include their values.

## 9. TypeScript

- Prefer explicit, reusable types and narrow runtime guards.
- Avoid unnecessary `any` and unsafe type assertions.
- Handle API errors explicitly.
- Keep types aligned with verified API contracts; label proposed types clearly.

## 10. Frontend architecture

- Use TanStack Query for server state and Zustand only for appropriate client state.
- Use React Hook Form with Zod for forms and client validation.
- Keep API communication in service/query layers.
- Reuse components when useful, but avoid excessive abstraction and duplicate logic.
- Do not add a competing state-management or data-fetching solution without approval.

## 11. SEO and accessibility

Use semantic HTML, accessible controls, useful metadata, and proper heading hierarchy. Do not sacrifice accessibility for visual effects. Do not promise search rankings.

## 12. Approval protocol

For sensitive or broad tasks:

1. Inspect relevant files.
2. Explain the proposed change and list files to modify.
3. Identify impact and backend dependencies.
4. Wait for explicit approval.
5. Implement only the approved scope.

If work can be safely completed within an explicitly authorized narrow scope, do not expand it.

