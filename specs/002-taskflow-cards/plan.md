# Implementation Plan: Taskflow - Cards

**Branch**: `main` | **Date**: 2026-06-19 | **Spec**: `specs/002-taskflow-cards/spec.md`

**Input**: Feature specification from `/specs/002-taskflow-cards/spec.md` and
design notes in `plan cardsImplementação Técnica.pdf` (project root).

## Summary

Add a cards management feature that mirrors common board/task flows (create,
move, edit, comment, archive) with auditable history and basic permissions for
project members and admins. The implementation targets the existing monorepo
stack (React + Vite frontend; Node/TypeScript backend with TypeORM; Postgres
for persistence). Key design decisions from Phase 0: numeric `position` for
card ordering and single-level comment replies.

## Technical Context

**Language/Version**: Node.js 20+, TypeScript 5.x for backend; React + Vite
for frontend.

**Primary Dependencies**: TypeORM (Postgres), Express/Koa/fastify-style HTTP
server (current project uses custom app), Vite, React, fetch API on client.

**Storage**: PostgreSQL (project already includes DB integration and migrations).

**Testing**: Unit tests (Jest or Vitest); integration tests for API endpoints
using test DB; end-to-end tests recommended (Cypress/Playwright) — decision
deferred to implementation.

**Target Platform**: Linux server / Docker containers for production images;
browser-based UI supporting mobile/responsive layouts.

**Project Type**: Web application (frontend + backend services).

**Performance Goals**:
- Page load within 2 seconds on 3G (spec acceptance)
- Card create/move operations respond within 2 seconds in normal load

**Constraints**:
- TypeScript `strict` enabled across the workspace (builds must pass)
- ESM module resolution (NodeNext) and TypeORM runtime constraints

**Scale/Scope**: MVP aims for project-level scale (teams of up to a few
dozens); designs should be compatible with later scale upgrades.

## Constitution Check

GATE: The repository follows the expected stack (React + TypeScript + Vite),
TypeORM and Postgres are appropriate for persistence. No constitution violations
detected for this feature; any new dependency (e.g., queuing, search) must be
justified in Phase 1.

## Project Structure (this feature)

```
specs/002-taskflow-cards/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── api.md
└── tasks.md        # created by /speckit-tasks (Phase 2)
```

## Phase 0 — Research (completed)

Outputs:
- `research.md` — resolves two clarifications: (1) card ordering by numeric
  `position` (decimal) with reindex fallback; (2) single-level comment replies.

Decisions captured in `research.md` and considered in Phase 1.

## Phase 1 — Design & Contracts (completed)

Outputs created:
- `data-model.md` — entity definitions, fields, indexes, validation, and
  reindexing strategy for `position`.
- `contracts/api.md` — REST API endpoints for cards, moves, comments, and
  activity retrieval.
- `quickstart.md` — developer quickstart and Docker run instructions.

Design notes:
- Use `position` numeric stored as Postgres `numeric` (or stringified decimal in
  APIs) to avoid JS float rounding.
- Comments allow one reply level (parentCommentId); server validates reply
  depth.

## Phase 2 — Implementation Planning (next steps)

Planned tasks (seed list — `/speckit-tasks` will expand):

1. Backend: Add `position` column migration and initialize positions for
   existing cards.
2. Backend: Implement Card CRUD endpoints and move endpoint with server-side
   position computation.
3. Backend: Implement Comment endpoints with validation for single-level
   replies and ActivityEntry creation on actions.
4. Backend: Add unit/integration tests for key flows and migration verification.
5. Frontend: Card board UI updates to use `position` for ordering and drag-and-drop
   interactions; server-side move calls for persists.
6. Frontend: Card details modal with comments, add comment/reply UI, and
   activity timeline component.
7. Ops: Docker image build steps and migration execution in container startup.

## Artifacts generated

- `specs/002-taskflow-cards/research.md`
- `specs/002-taskflow-cards/data-model.md`
- `specs/002-taskflow-cards/contracts/api.md`
- `specs/002-taskflow-cards/quickstart.md`

## Branch & Paths

- Branch: `main` (feature directory pinned in `.specify/feature.json`)
- IMPL_PLAN: `specs/002-taskflow-cards/plan.md`

## Next actions

1. Run `/speckit-tasks` to expand the task list into `tasks.md` (Phase 2).
2. Implement migrations and backend endpoints; run integration tests.
3. Iterate on UI UX for drag-and-drop ordering and reindex fallback.

---

*Plan generated from `specs/002-taskflow-cards/spec.md` and `plan cardsImplementação Técnica.pdf`.*
