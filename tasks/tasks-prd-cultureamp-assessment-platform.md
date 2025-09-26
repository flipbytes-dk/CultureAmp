## Relevant Files

- [tasks/prd-cultureamp-assessment-platform.md](file:///Users/dk2/Documents/CultureAmp/tasks/prd-cultureamp-assessment-platform.md#L1-L139) - Source PRD for requirements
- [AGENTS.md](file:///Users/dk2/Documents/CultureAmp/AGENTS.md#L1-L20) - Repo playbook (commands, style, acceptance gates)
- [/.cursor/rules/generate-tasks.mdc](file:///Users/dk2/Documents/CultureAmp/.cursor/rules/generate-tasks.mdc#L1-L125) - Task generation process and format
- [/.cursor/rules/login-architecture.mdc](file:///Users/dk2/Documents/CultureAmp/.cursor/rules/login-architecture.mdc#L2-L222) - JWT auth architecture to follow
- [context/style-guide.md](file:///Users/dk2/Documents/CultureAmp/context/style-guide.md#L1-L58) - UI style guidance (colors, typography, components)
- [context/design-principles.md](file:///Users/dk2/Documents/CultureAmp/context/design-principles.md#L1-L129) - Product design principles

### Notes

- Stack decision: Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui; API routes to start (extractable later). DB: PostgreSQL via Prisma. Auth: two-token JWT per rules. Testing: Jest + Testing Library.
- Offline/PWA: service worker + manifest + IndexedDB cache for assessments/responses; background sync.
- Use conventional commits and acceptance gates in AGENTS.md.

## Tasks

- [ ] 1. Repository bootstrap and tooling
  - [x] 1.1 Initialize Next.js 14 App Router TS app in `web/` with base folders and a visually appealing hero landing page using the logo and tagline
  - [x] 1.2 Add Tailwind CSS (postcss, tailwind config), enable `content` for `app/**/*.{ts,tsx}`
  - [ ] 1.3 Install and init shadcn/ui; set components path `src/components/ui`; scaffold Button/Input/Card
  - [ ] 1.4 ESLint + Prettier config (typescript-eslint), add npm scripts: `lint`, `format`, `typecheck`, `test`
  - [ ] 1.5 Testing: Jest + @testing-library/react/jsdom setup file `jest.setup.ts`; example spec in `src/components/__tests__/Button.test.tsx`
  - [ ] 1.6 CI: GitHub Actions workflow for lint/typecheck/tests on PR; Husky pre-commit run lint-staged
  - [ ] 1.7 Acceptance: `npm run lint && npm run typecheck && npm test` all pass

- [ ] 2. Architecture decision and data model
  - [ ] 2.1 Record ADR: `docs/adr/0001-frontend-next14-and-api-routes.md`, `0002-db-prisma-postgres.md`
  - [ ] 2.2 Prisma init and schema: `prisma/schema.prisma` with models: User, Company, AssessmentTemplate, Assessment, Section, Question, Option, Response, RefreshToken, TempToken, Branding, WebhookEvent
  - [ ] 2.3 ER diagram (`docs/architecture/erd.md`) with relationships and indexes; migration baseline
  - [ ] 2.4 Acceptance: `npx prisma validate` ok; `npx prisma migrate dev` creates schema

- [ ] 3. Authentication & authorization
  - [ ] 3.1 JWT utilities: `src/server/auth/jwt.ts` (sign/verify access/refresh), secrets via env
  - [ ] 3.2 Auth routes: `app/api/auth/{register,login,refresh,logout,forgot-password,reset-password}/route.ts`
  - [ ] 3.3 Role guard middleware: `src/server/auth/require-role.ts`; route handlers check `admin|assessor|candidate`
  - [ ] 3.4 Refresh token rotation persisted via Prisma; refresh token in httpOnly cookie; access token in memory
  - [ ] 3.5 Tests: unit for jwt utils; integration for login/refresh (200/401/403)
  - [ ] 3.6 Acceptance: OWASP checks, cookie flags (httpOnly, secure), happy + failure paths covered

- [ ] 4. Multi-company tenancy foundation
  - [ ] 4.1 Add `companyId` to multi-tenant tables; enforce RLS in queries via `companyId`
  - [ ] 4.2 Tenant resolution middleware: subdomain (`{company}.domain`) or header; store in request context
  - [ ] 4.3 Branding model + storage placeholders (`public/tenants/{company}/branding/*` initially)
  - [ ] 4.4 Acceptance: cross-tenant data access prevented in tests

- [ ] 5. User & candidate management
  - [ ] 5.1 API routes: `app/api/users/*`, `app/api/candidates/*` (CRUD, invites)
  - [ ] 5.2 Bulk candidate import (CSV) endpoint `app/api/candidates/import/route.ts` + parser
  - [ ] 5.3 UI pages: `app/(admin)/users`, `app/(admin)/candidates`; tables with shadcn/ui DataTable
  - [ ] 5.4 Tests: API validation, CSV edge cases; UI smoke tests
  - [ ] 5.5 Acceptance: import 1k candidates < 10s locally; server-side validation errors clear

- [ ] 6. Assessment engine core
  - [ ] 6.1 Domain types and Zod schemas: `src/lib/types/assessment.ts`
  - [ ] 6.2 Template CRUD: `app/(admin)/assessments/templates/*` + API `app/api/assessments/templates/*`
  - [ ] 6.3 Run engine: candidate flow pages `app/(candidate)/assessments/[id]/*` (timer, autosave)
  - [ ] 6.4 Autosave API `app/api/assessments/responses/route.ts`; optimistic UI updates
  - [ ] 6.5 Acceptance: complete a sample assessment end-to-end; autosave interval <= 5s

- [ ] 7. Offline capability & sync
  - [ ] 7.1 PWA setup: `public/manifest.webmanifest`, custom `app/sw.ts` and registration in root layout
  - [ ] 7.2 IndexedDB layer: `src/lib/storage/indexeddb.ts` for drafts/responses (idb wrapper)
  - [ ] 7.3 Background sync: queue offline writes, replay on reconnect; conflict policy (server-wins with merge rules)
  - [ ] 7.4 Acceptance: airplane-mode assessment completion; sync resolves with no data loss

- [ ] 8. Scoring & real-time results
  - [ ] 8.1 Scoring rules: `src/lib/scoring/*` with pluggable calculators and weights
  - [ ] 8.2 Server-side compute endpoint `app/api/assessments/[id]/score/route.ts`
  - [ ] 8.3 UI: real-time result view for assessor; candidate completion screen
  - [ ] 8.4 Acceptance: deterministic scores across refresh; calculators unit-tested

- [ ] 9. Templates & question library
  - [ ] 9.1 Library models & endpoints: categories, versions, company overrides
  - [ ] 9.2 UI for browsing/duplicating templates; shadcn/ui dialogs/forms
  - [ ] 9.3 Acceptance: create→publish→use template flow works; version immutability enforced

- [ ] 10. Reporting & analytics
  - [ ] 10.1 Individual report generator (server) → JSON view model + PDF layout stub
  - [ ] 10.2 Cohort analytics API: filters by campus/session/date/company
  - [ ] 10.3 Admin dashboards pages with charts (client lib TBD)
  - [ ] 10.4 Acceptance: cohort summary under 2s for 10k responses (seeded data)

- [ ] 11. Export services
  - [ ] 11.1 Async job pattern: enqueue export, status endpoint, download URL
  - [ ] 11.2 Formats: CSV first, PDF/Excel stubs; store in `public/exports/dev/*` (S3 later)
  - [ ] 11.3 Notifications: webhook/event or email placeholder
  - [ ] 11.4 Acceptance: 10k-row CSV exports complete under 30s locally

- [ ] 12. Public API & webhooks
  - [ ] 12.1 REST endpoints (key read-only first) with JWT auth for integrators
  - [ ] 12.2 Webhook topics: assessment.completed, candidate.imported; secret signing
  - [ ] 12.3 Docs: OpenAPI spec `openapi.yaml` + `docs/api.md`
  - [ ] 12.4 Acceptance: example client fetch works; signatures verified

- [ ] 13. Mobile-first responsive UI
  - [ ] 13.1 Global layout, typography, spacing via Tailwind; adhere to style guide
  - [ ] 13.2 Critical screens mobile-first (assessment, candidate intake, dashboards)
  - [ ] 13.3 A11y pass (labels, focus, contrast); axe CI check
  - [ ] 13.4 Acceptance: Lighthouse PWA score ≥ 85 mobile; no axe critical issues

- [ ] 14. White-label theming
  - [ ] 14.1 Theme tokens per tenant; Tailwind CSS variables strategy
  - [ ] 14.2 Upload logo/colors UI; preview; persist to Branding model
  - [ ] 14.3 Acceptance: per-tenant theme applies without redeploy

- [ ] 15. Security & compliance
  - [ ] 15.1 Rate limiting on auth and import routes
  - [ ] 15.2 Audit log model and middleware for sensitive actions
  - [ ] 15.3 Data encryption for sensitive fields at rest (where applicable)
  - [ ] 15.4 Acceptance: basic penetration checklist satisfied; logs redact PII

- [ ] 16. Backup & recovery
  - [ ] 16.1 DB backup scripts (dev) and retention policy docs
  - [ ] 16.2 Restore runbook with test restore in staging
  - [ ] 16.3 Acceptance: RPO/RTO targets documented and met in drill

- [ ] 17. Observability & performance
  - [ ] 17.1 Structured logging util; request IDs; error boundaries
  - [ ] 17.2 Metrics endpoints/instrumentation (basic counters/timers)
  - [ ] 17.3 Load test plan and k6 script for hot paths
  - [ ] 17.4 Acceptance: p95 < 300ms for core APIs locally

- [ ] 18. Deployment & environments
  - [ ] 18.1 Env management: `.env.local` template; required vars documented
  - [ ] 18.2 Infra plan (Vercel for web, managed Postgres); secrets strategy
  - [ ] 18.3 Acceptance: preview deploys per PR; database connected

- [ ] 19. QA strategy & test suites
  - [ ] 19.1 Unit tests (utilities, scoring), integration (API), e2e smoke (Playwright)
  - [ ] 19.2 Fixtures and seed scripts for realistic datasets
  - [ ] 19.3 Acceptance: coverage threshold (e.g., 70%) and green CI

- [ ] 20. Documentation & operations
  - [ ] 20.1 Developer onboarding README with commands and workflows
  - [ ] 20.2 Admin guide for assessors/HR
  - [ ] 20.3 Support runbooks for incidents (auth outage, export backlog)
  - [ ] 20.4 Acceptance: New dev can run app locally in <15 minutes
