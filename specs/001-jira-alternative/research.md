# Research

## 1. Repository Layout

**Decision**: Use a two-package monorepo with `frontend/` and `backend/`
directories.

**Rationale**: The feature needs a static-deployable client and a separately
hosted API with persistence. Splitting the repository keeps deployment targets
clear and prevents backend concerns from leaking into the frontend.

**Alternatives Considered**:
- Single-package frontend-only app: rejected because it cannot satisfy durable
  data storage, admin endpoints, and authenticated business rules.
- Single-package full-stack app: rejected because it blurs deployment
  boundaries and makes the static frontend requirement harder to preserve.

## 2. Frontend Architecture

**Decision**: Build the client with React Router DOM, route-based pages, and
hooks/context only for auth and theme state.

**Rationale**: The app has clear page boundaries and a familiar Jira-like
navigation model. Route-driven composition keeps the UI easy to understand and
fits the no-business-logic-in-components rule.

**Alternatives Considered**:
- Global state libraries such as Redux or Zustand: rejected because the scope is
  manageable without extra state infrastructure.
- Server-rendered frontend: rejected because the deployment requirement favors
  static hosting.

## 3. Backend Architecture

**Decision**: Use Express with thin controllers, a service layer for business
rules, and repositories for persistence access.

**Rationale**: This separation keeps HTTP handling, domain logic, and storage
concerns independent. It also makes the API easier to test in isolation.

**Alternatives Considered**:
- Direct database access from controllers: rejected because it mixes transport
  and business rules.
- A heavier framework with more opinionated structure: rejected because Express
  is sufficient and easier to reason about for the current scope.

## 4. Persistence and Data Integrity

**Decision**: Persist business data in PostgreSQL through TypeORM migrations and
explicit entity relationships.

**Rationale**: The product needs durable records for users, projects, cards,
comments, memberships, and activity history. Relational constraints matter for
assignment and workflow integrity.

**Alternatives Considered**:
- In-memory storage: rejected because data must survive deploys and restarts.
- File-based storage: rejected because it scales poorly for multi-user workflows
  and complicates concurrent updates.

## 5. Validation and Security

**Decision**: Validate all inbound data with Zod, use JWT for authentication, and
hash passwords with bcrypt.

**Rationale**: The API accepts user input from forms and route parameters. A
validated boundary and token-based auth keep access control explicit and testable.

**Alternatives Considered**:
- Session cookies with server state: rejected for this plan because the API is
  designed as a stateless service.
- Unvalidated request bodies: rejected because they would increase security and
  correctness risk.

## 6. Styling and Motion

**Decision**: Use Tailwind CSS 4 with design-system tokens, Lucide React for
icons, and Framer Motion only for meaningful transitions.

**Rationale**: Tailwind keeps styling consistent and low-friction, while the
design system remains the single source of truth for visual decisions. Motion is
kept limited so the interface stays fast and intentional.

**Alternatives Considered**:
- Hand-written global CSS only: rejected because the app has many repeated UI
  patterns and state styles.
- Multiple icon packs or animation libraries: rejected because they add noise
  without clear value.

## 7. Testing Strategy

**Decision**: Use Vitest and React Testing Library on the frontend, and Supertest
for API integration coverage.

**Rationale**: The chosen tools match the boundaries of the system: components
and hooks on the client, HTTP contracts on the API, and service/repository logic
on the backend.

**Alternatives Considered**:
- End-to-end testing as the only safety net: rejected because it would be slower
  and less precise for this scope.
- Framework-specific test stacks for each layer: rejected because they increase
  maintenance cost without clear benefit.
