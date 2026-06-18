# Implementation Plan: TaskFlow - Open Source Jira Alternative

**Branch**: `001-jira-alternative` | **Date**: 2026-06-18 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-jira-alternative/spec.md`

**Note**: This plan was generated from the `/speckit-plan` workflow.

## Summary

Build TaskFlow as a modular Jira alternative with a static-deployable React
frontend and a separate Express + TypeORM backend backed by PostgreSQL. The
frontend owns the user experience, routing, and centralized customization,
while the backend owns authentication, persistence, business rules, and API
contracts. The plan keeps React components presentation-focused and moves all
business logic into services and repositories.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 22 LTS

**Primary Dependencies**: React 19, Vite, React Router DOM, Tailwind CSS 4,
Lucide React, Framer Motion, Express, TypeORM, PostgreSQL, Zod, JWT, bcrypt,
Vitest, React Testing Library, and Supertest

**Storage**: PostgreSQL with TypeORM migrations and repositories

**Testing**: Vitest, React Testing Library, Supertest

**Target Platform**: Static frontend on GitHub Pages, Netlify, Vercel, or
Cloudflare Pages; backend on Node.js hosts such as Railway, Render, Fly.io, or
VPS

**Project Type**: Full-stack web application

**Performance Goals**: Landing and dashboard flows should feel fast on 3G
connections, with key reads staying lightweight and board interactions feeling
immediate

**Constraints**: No business logic in React components; Context API limited to
authentication and theme concerns; TypeORM is the exclusive ORM; external input
must be validated with Zod; customization stays centralized in the frontend
config layer; one icon library only

**Scale/Scope**: Small-to-medium team task management product with users,
projects, cards, comments, activity history, admin controls, and Kanban flows

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- The stack remains centered on React 19, TypeScript, and Vite for the
  frontend.
- Supporting dependencies such as Express, PostgreSQL, TypeORM, Tailwind CSS,
  Zod, JWT, and bcrypt are justified by the need for persistence, styling, and
  authenticated API behavior.
- The repository structure expands beyond the base single-project template to a
  frontend/backend split so the client can stay static-deployable while the API
  handles business data.
- Central customization remains in the frontend config layer; no feature code
  may hard-code branding or SEO values.
- Design system, accessibility, SEO, and deployment constraints are documented
  for the feature.

## Project Structure

### Documentation (this feature)

```text
specs/001-jira-alternative/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── api.md
└── tasks.md
```

### Source Code (repository root)

```text
frontend/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── board/
│   │   ├── cards/
│   │   ├── projects/
│   │   ├── profile/
│   │   └── shared/
│   ├── pages/
│   │   ├── LandingPage/
│   │   ├── DashboardPage/
│   │   ├── ProjectPage/
│   │   ├── ProfilePage/
│   │   ├── CardDetailsPage/
│   │   └── AdminPage/
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── config/
│   ├── routes/
│   └── styles/
└── tests/
    ├── component/
    ├── hook/
    └── accessibility/

backend/
├── src/
│   ├── entities/
│   ├── repositories/
│   ├── services/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── database/
│   ├── migrations/
│   ├── validators/
│   └── types/
└── tests/
    ├── unit/
    └── integration/

docs/
design-system.md
```

**Structure Decision**: Use a two-package monorepo with a static frontend and a
separate API/backend. This is a deliberate architectural exception to the base
single-project template because the feature requires durable business data,
role-based access control, and API isolation. The frontend remains deployable to
static hosts, while the backend is deployed independently.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Frontend/backend monorepo split | Keeps static client deployment separate from authenticated API and persistence concerns | A single frontend-only package cannot satisfy durable data, server authorization, or independent deployment needs |
| PostgreSQL + TypeORM persistence layer | Required for relational business data, migrations, and queryable history | In-memory or file-based storage would lose data and block admin, history, and multi-user workflows |
| JWT auth with bcrypt password handling | Required for user accounts and admin-only operations | Anonymous access or mock auth would not meet security and permission requirements |
