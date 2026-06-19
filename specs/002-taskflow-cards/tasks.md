# Tasks: taskflow-cards

Feature: Taskflow - Cards
Spec: specs/002-taskflow-cards/spec.md
Plan: specs/002-taskflow-cards/plan.md

## Phase 1 — Setup

- [ ] T001 Initialize backend dev scripts and npm hooks in `backend/package.json`
- [ ] T002 Initialize frontend dev scripts and build scripts in `frontend/package.json`
- [ ] T003 Add example environment files `backend/.env.example` and `backend/.env.docker` (copy from existing .env.postgres/.env.docker)

## Phase 2 — Foundational

- [ ] T004 Create migration file to add `position` column to cards at `backend/src/migrations/0002-add-card-position.ts`
- [ ] T005 Create migration file for comments at `backend/src/migrations/0003-add-comments.ts`
- [ ] T006 Implement `ActivityEntry` service in `backend/src/services/activity.service.ts` and ensure `backend/src/repositories/activity.repository.ts` has methods to append and query entries
- [ ] T007 Add DB indexes for `(projectId, columnId, position)` in migration `backend/src/migrations/0004-add-indexes.ts`

## Phase 3 — User Stories (priority order)

### US1: Criar perfil de usuário (P1)

- [ ] T008 [US1] Implement POST `/api/users` endpoint in `backend/src/routes/users.routes.ts`
- [ ] T009 [US1] Implement `createUser` controller in `backend/src/controllers/users.controller.ts` that uses `backend/src/services/user.service.ts`
- [ ] T010 [US1] Implement frontend profile page `frontend/src/pages/ProfilePage/ProfilePage.tsx` with form and API integration
- [ ] T011 [US1] Implement frontend hook `frontend/src/hooks/useProfile.tsx` to call user endpoints

### US2: Gerenciar cards (create, move, edit, archive) (P1)

- [ ] T012 [US2] Implement POST `/api/projects/:projectId/cards` in `backend/src/controllers/cards.controller.ts`
- [ ] T013 [US2] Implement GET `/api/projects/:projectId/cards` listing with filtering in `backend/src/controllers/cards.controller.ts`
- [ ] T014 [US2] Implement POST `/api/projects/:projectId/cards/:cardId/move` in `backend/src/controllers/cards.controller.ts` to update `columnId` and `position` and create an ActivityEntry
- [ ] T015 [US2] Implement PATCH `/api/projects/:projectId/cards/:cardId` for edits in `backend/src/controllers/cards.controller.ts`
- [ ] T016 [US2] Implement archive/restore endpoints in `backend/src/controllers/cards.controller.ts`
- [ ] T017 [US2] Frontend: Update board components `frontend/src/components/board/Board.tsx`, `frontend/src/components/board/BoardColumn.tsx`, and `frontend/src/components/board/CardTile.tsx` to call APIs and order by `position`
- [ ] T018 [US2] Frontend: Implement `CardModal` in `frontend/src/components/cards/CardModal.tsx` for create/edit and integrate with backend
- [ ] T019 [US2] Frontend: Implement activity timeline component `frontend/src/components/cards/CardHistory.tsx` that reads `/activity` API

### US3: Criar projeto (admin) (P2)

- [ ] T020 [US3] Implement POST `/api/projects` in `backend/src/controllers/projects.controller.ts` (admin only)
- [ ] T021 [US3] Frontend: Implement project creation UI in `frontend/src/pages/AdminPage/AdminPage.tsx` and `frontend/src/components/projects/ProjectForm.tsx`

### US4: Ações de admin (excluir usuário, reabrir card) (P2)

- [ ] T022 [US4] Implement DELETE `/api/users/:userId` in `backend/src/controllers/admin.controller.ts` with admin permission check
- [ ] T023 [US4] Implement POST `/api/projects/:projectId/cards/:cardId/reopen` in `backend/src/controllers/cards.controller.ts` to move card from `done` to `selected` and create ActivityEntry
- [ ] T024 [US4] Frontend: Add admin user management UI in `frontend/src/pages/AdminPage/UserManagement.tsx`

### US5: Configuração de tema (P3)

- [ ] T025 [US5] Add theme configuration API in `backend/src/controllers/admin.controller.ts` to store project-level theme settings
- [ ] T026 [US5] Frontend: Implement theme settings UI in `frontend/src/pages/AdminPage/ThemeSettings.tsx` and persist to project settings API
- [ ] T027 [US5] Frontend: Ensure `frontend/src/config/theme.ts` loads project theme and exposes CSS variables to components

### US6: Deploy estático (P3)

- [ ] T028 [US6] Ensure `frontend/package.json` has `build` script and `homepage`/base path suitable for GitHub Pages/Vercel/Netlify
- [ ] T029 [US6] Add a short `DEPLOY.md` at `docs/DEPLOY.md` with commands for GitHub Pages / Vercel / Netlify
- [ ] T030 [US6] Update `specs/002-taskflow-cards/quickstart.md` with deploy notes (already present; verify)

## Final Phase — Polish & Cross-cutting

- [ ] T031 Run accessibility & performance checks and document fixes in `design-system.md`
- [ ] T032 Add CI workflow to run TypeScript build + lint + tests in `.github/workflows/ci.yml`
- [ ] T033 Update `README.md` with development and Docker instructions (repo root)

## Dependencies & Parallelization

- Setup tasks (T001-T003) must run first.
- Foundational migrations (T004-T007) must be applied before backend endpoints (T008-T016, T020-T023).
- Frontend UI tasks (T010, T017, T018, T021, T024, T026) can run in parallel with backend implementation for their respective stories if API contracts are mocked ([P] where safe).

## Summary

- Total tasks: 33
- Tasks per story: US1=4, US2=8, US3=2, US4=3, US5=3, US6=3, Setup/Foundational/Polish=10
- Suggested MVP scope: Implement Setup + Foundational + US1 + US2 minimal create/list/move (T001-T019)


**Output file**: `specs/002-taskflow-cards/tasks.md`
