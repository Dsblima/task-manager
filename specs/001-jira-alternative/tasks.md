# Tasks: TaskFlow - Open Source Jira Alternative

**Input**: Design documents from `/specs/001-jira-alternative/`

**Prerequisites**: plan.md (required), spec.md (required for user stories),
research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included because the feature spec defines testing strategy and the
definition of done requires tests to pass.

**Organization**: Tasks are grouped by user story to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- Shared project layers use `frontend/src/config/`, `frontend/src/types/`,
  `frontend/src/components/`, `frontend/src/hooks/`, `frontend/src/services/`,
  `frontend/src/assets/`, and matching backend layers under `backend/src/`
- Feature-specific tests should prefer `frontend/tests/component/`,
  `frontend/tests/hook/`, `frontend/tests/accessibility/`,
  `backend/tests/unit/`, and `backend/tests/integration/`
- Paths shown below assume the monorepo structure defined in `plan.md`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create the monorepo workspace structure for `frontend/`, `backend/`,
  and `docs/`, plus `design-system.md`
- [x] T002 Create root and package-level workspace manifests and TypeScript
  configuration in `package.json`, `frontend/package.json`,
  `backend/package.json`, and `tsconfig.base.json`
- [x] T003 [P] Scaffold the frontend Vite entry point and app shell in
  `frontend/src/main.tsx`, `frontend/src/App.tsx`, and
  `frontend/src/routes/index.tsx`
- [x] T004 [P] Scaffold the backend Express bootstrap in `backend/src/app.ts`,
  `backend/src/server.ts`, and `backend/src/routes/index.ts`
- [x] T005 [P] Establish the design system and centralized frontend config in
  `design-system.md`, `frontend/src/config/app.ts`, `frontend/src/config/theme.ts`,
  and `frontend/src/config/seo.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story
can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [x] T006 [P] Set up PostgreSQL access, TypeORM datasource wiring, and
  migration bootstrap in `backend/src/database/data-source.ts` and
  `backend/src/migrations/0001-initial-schema.ts`
- [x] T007 [P] Define shared frontend and backend domain contracts in
  `frontend/src/types/auth.ts`, `frontend/src/types/domain.ts`,
  `backend/src/types/api.ts`, and `backend/src/types/domain.ts`
- [x] T008 [P] Implement password hashing, JWT helpers, and authorization
  middleware in `backend/src/services/password.service.ts`,
  `backend/src/services/jwt.service.ts`, and `backend/src/middleware/auth.middleware.ts`
- [x] T009 [P] Build the frontend application shell, navigation layout, and
  theme hook in `frontend/src/components/layout/AppShell.tsx`,
  `frontend/src/components/layout/Sidebar.tsx`,
  `frontend/src/components/layout/TopNav.tsx`, and `frontend/src/hooks/useTheme.ts`
- [x] T010 [P] Implement API client, request error handling, and validation
  helpers in `frontend/src/services/http.ts`, `frontend/src/services/apiClient.ts`,
  `backend/src/middleware/error-handler.ts`, `backend/src/validators/auth.validator.ts`,
  `backend/src/validators/project.validator.ts`, and
  `backend/src/validators/card.validator.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin in
parallel

---

## Phase 3: User Story 1 - Join and Set Up Profile (Priority: P1) 🎯 MVP

**Goal**: Users can register, sign in, and manage their profile identity.

**Independent Test**: A tester can register a user, log in, update the profile,
and verify the updated data is reflected in the UI.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T011 [P] [US1] Add backend auth route coverage in
  `backend/tests/integration/auth.routes.test.ts`
- [ ] T012 [P] [US1] Add frontend auth and profile coverage in
  `frontend/tests/component/auth-pages.test.tsx` and
  `frontend/tests/hook/useAuth.test.ts`

### Implementation for User Story 1

- [x] T013 [P] [US1] Implement the `User` entity and persistence mapping in
  `backend/src/entities/User.ts`
- [x] T014 [US1] Implement auth use cases for registration, login, and current
  user lookup in `backend/src/services/auth.service.ts`
- [x] T015 [US1] Implement auth and profile controllers and routes in
  `backend/src/controllers/auth.controller.ts`,
  `backend/src/controllers/users.controller.ts`,
  `backend/src/routes/auth.routes.ts`, and
  `backend/src/routes/users.routes.ts`
- [x] T016 [P] [US1] Build the landing page and authentication screens in
  `frontend/src/pages/LandingPage/LandingPage.tsx` and
  `frontend/src/pages/AuthPage/AuthPage.tsx`
- [x] T017 [P] [US1] Implement auth state and profile API hooks in
  `frontend/src/hooks/useAuth.ts`, `frontend/src/hooks/useProfile.ts`,
  `frontend/src/services/auth.service.ts`, and
  `frontend/src/services/users.service.ts`
- [x] T018 [US1] Build the profile page and avatar editing UI in
  `frontend/src/pages/ProfilePage/ProfilePage.tsx` and
  `frontend/src/components/profile/ProfileForm.tsx`
- [x] T019 [US1] Add authenticated navigation and route protection in
  `frontend/src/routes/index.tsx` and
  `frontend/src/components/layout/ProtectedRoute.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and
testable independently

---

## Phase 4: User Story 2 - Manage Work on a Kanban Board (Priority: P2)

**Goal**: Users can manage projects and cards through a Kanban workflow.

**Independent Test**: A tester can create a project card, move it across the
board, add comments, and confirm the board and card detail views update.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T020 [P] [US2] Add backend project and card route coverage in
  `backend/tests/integration/projects-cards.routes.test.ts`
- [ ] T021 [P] [US2] Add frontend board interaction coverage in
  `frontend/tests/component/board.test.tsx`

### Implementation for User Story 2

- [x] T022 [P] [US2] Implement `Project`, `Card`, `Comment`, `ProjectMember`,
  and `ActivityEntry` entities in `backend/src/entities/Project.ts`,
  `backend/src/entities/Card.ts`, `backend/src/entities/Comment.ts`,
  `backend/src/entities/ProjectMember.ts`, and
  `backend/src/entities/ActivityEntry.ts`
- [x] T023 [P] [US2] Implement project, card, and comment repositories and
  services in `backend/src/repositories/project.repository.ts`,
  `backend/src/repositories/card.repository.ts`,
  `backend/src/repositories/comment.repository.ts`,
  `backend/src/services/project.service.ts`, and
  `backend/src/services/card.service.ts`
- [x] T024 [US2] Implement project, card, board, and comment controllers/routes
  in `backend/src/controllers/projects.controller.ts`,
  `backend/src/controllers/cards.controller.ts`,
  `backend/src/routes/projects.routes.ts`, and
  `backend/src/routes/cards.routes.ts`
- [x] T025 [P] [US2] Build the dashboard, project page, card details page, and
  board components in `frontend/src/pages/DashboardPage/DashboardPage.tsx`,
  `frontend/src/pages/ProjectPage/ProjectPage.tsx`,
  `frontend/src/pages/CardDetailsPage/CardDetailsPage.tsx`, and
  `frontend/src/components/board/Board.tsx`
- [x] T026 [P] [US2] Implement project and card data hooks and API services in
  `frontend/src/hooks/useProjects.ts`, `frontend/src/hooks/useCards.ts`,
  `frontend/src/services/projects.service.ts`, and
  `frontend/src/services/cards.service.ts`
- [x] T027 [US2] Add the card modal, drag-and-drop status updates, comments,
  and activity history UI in `frontend/src/components/cards/CardModal.tsx`,
  `frontend/src/components/cards/CardHistory.tsx`, and
  `frontend/src/components/board/BoardColumn.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work
independently

---

## Phase 5: User Story 3 - Administer Projects and Team Access (Priority: P3)

**Goal**: Administrators can manage projects, users, global settings, and
completed work.

**Independent Test**: A tester can create, edit, archive, and inspect a
project; manage a user role; and reopen a completed card.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T028 [P] [US3] Add backend admin workflow coverage in
  `backend/tests/integration/admin.routes.test.ts`
- [ ] T029 [P] [US3] Add frontend admin screen coverage in
  `frontend/tests/component/admin-page.test.tsx`

### Implementation for User Story 3

- [x] T030 [P] [US3] Implement admin-only controller routes for project
  archiving, user role changes, user removal, and card reopen in
  `backend/src/controllers/admin.controller.ts` and
  `backend/src/routes/admin.routes.ts`
- [x] T031 [P] [US3] Extend backend services and repositories for admin
  workflows in `backend/src/services/admin.service.ts`,
  `backend/src/repositories/user.repository.ts`,
  `backend/src/repositories/project.repository.ts`, and
  `backend/src/repositories/card.repository.ts`
- [x] T032 [P] [US3] Build the admin page and management tables in
  `frontend/src/pages/AdminPage/AdminPage.tsx`,
  `frontend/src/components/projects/ProjectAdminTable.tsx`, and
  `frontend/src/components/profile/UserAdminTable.tsx`
- [ ] T033 [US3] Add global theme and settings management UI in
  `frontend/src/components/shared/ThemeSettings.tsx`,
  `frontend/src/config/theme.ts`, and `frontend/src/config/app.ts`

**Checkpoint**: All user stories should now be independently functional

---

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T034 [P] Update documentation deliverables in `docs/architecture.md`,
  `docs/erd.md`, `docs/api.md`, `docs/setup.md`, and `docs/deployment.md`
- [ ] T035 [P] Add accessibility, SEO, and responsive verification coverage in
  `frontend/tests/accessibility/landing-page.test.tsx`,
  `frontend/tests/accessibility/board.test.tsx`,
  `frontend/src/components/layout/Meta.tsx`, and
  `frontend/src/config/seo.ts`
- [ ] T036 [P] Finalize build, deployment, and environment scripts in
  `frontend/package.json`, `backend/package.json`, `package.json`,
  `.env.example`, `frontend/.env.example`, and `backend/.env.example`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user
  stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No
  dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate
  with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate
  with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel
  (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Add backend auth route coverage in backend/tests/integration/auth.routes.test.ts"
Task: "Add frontend auth and profile coverage in frontend/tests/component/auth-pages.test.tsx"

# Launch all UI work for User Story 1 together:
Task: "Build the landing page and authentication screens in frontend/src/pages/LandingPage/LandingPage.tsx and frontend/src/pages/AuthPage/AuthPage.tsx"
Task: "Implement auth state and profile API hooks in frontend/src/hooks/useAuth.ts and frontend/src/hooks/useProfile.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break
  independence
