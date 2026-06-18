<!--
Sync Impact Report
Version change: unversioned template -> 1.0.0
Modified principles:
- [PRINCIPLE_1_NAME] -> Static-First Simplicity
- [PRINCIPLE_2_NAME] -> Config-Driven Customization
- [PRINCIPLE_3_NAME] -> Typed Domain Boundaries
- [PRINCIPLE_4_NAME] -> Reusable UI Composition
- [PRINCIPLE_5_NAME] -> Quality, Accessibility, and Delivery Gates
Added sections:
- Architecture & Stack Requirements
- Quality, Documentation & Release Gates
Removed sections:
- None
Templates reviewed:
- ✅ .specify/templates/plan-template.md
- ✅ .specify/templates/spec-template.md
- ✅ .specify/templates/tasks-template.md
- ✅ .specify/templates/checklist-template.md
- ⚠ .specify/templates/commands/*.md not present in this repository
Deferred items:
- None
-->

# Task MG Constitution

## Core Principles

### I. Static-First Simplicity
The application MUST remain a simple, static-friendly product. Prefer the
smallest solution that satisfies the current requirement. Do not introduce
backend dependencies for rendering or core app usage, speculative abstractions,
or extra infrastructure unless there is a clear, present-day need and an
explicit trade-off justification.

### II. Config-Driven Customization
All user-facing customization MUST live in `src/config.ts` or `src/config/`.
Project name, description, links, theming, user information, and SEO data MUST
be editable there only. Components and services MUST consume configuration
instead of hard-coding brand or content values.

### III. Typed Domain Boundaries
TypeScript MUST run in `strict` mode. Shared contracts MUST be defined in
`src/types/` as named interfaces or types. Avoid `any`; prefer `unknown` when
data is not fully trusted. External input MUST be validated before use. The
allowed data flow is `config -> types -> services/utils -> components`; reverse
flow is prohibited. UI components MUST not contain business rules.

### IV. Reusable UI Composition
The UI MUST use functional components and hooks only. Shared behavior,
formatting, and state logic MUST be reused through components, hooks, or
utilities instead of duplicated. Components MUST stay small, accessible, and
focused on presentation. Direct DOM manipulation and class components are
prohibited.

### V. Quality, Accessibility, and Delivery Gates
Every change MUST preserve testability, accessibility, SEO, and static
deployment compatibility. Critical behavior MUST have deterministic tests.
Interfaces MUST support keyboard navigation, visible focus states, semantic
HTML, and WCAG AA contrast at `320px+`. Security, performance, and
maintainability concerns MUST be addressed before release.

## Architecture & Stack Requirements

The project stack is locked to React 19, TypeScript, and Vite. Exactly one icon
library MAY be used across the codebase.

Repository structure MUST follow:

```text
src/
├── config/
├── types/
├── components/
├── hooks/
├── services/
├── utils/
└── assets/
```

All project-wide customization MUST come from `src/config.ts` or `src/config/`.
No other file may require edits for project name, description, links, themes,
user details, or SEO metadata.

Components MAY depend on `config`, `types`, `services`, and `utils`. Those
layers MUST NOT depend on components. Services MAY contain business rules and
integrations. Utils MUST remain pure and reusable.

New dependencies MUST be exceptional, minimal, and justified by a concrete
technical need. Prefer built-in platform capabilities and existing React/Vite
functionality first.

## Quality, Documentation & Release Gates

The file `design-system.md` is the source of truth for colors, typography,
spacing, borders, shadows, and visual states. Visual values MUST NOT be
invented ad hoc in feature code.

All important content MUST remain indexable without JavaScript. Implement
complete meta tags, Open Graph, Twitter Cards, Schema.org structured data,
sitemap, and `robots.txt` for public-facing content.

Every externally supplied value MUST be validated, including query strings,
configuration values, API data, and user inputs. Do not use
`dangerouslySetInnerHTML` unless there is no safer alternative and the risk is
explicitly justified.

Features MUST include the documentation required by the current spec workflow:
functional requirements, non-functional requirements, acceptance criteria,
technical notes, and implementation plan. Changes with architectural impact
MUST include the trade-offs, migration path, and affected dependencies.

`vite build` output MUST work unchanged on static hosts such as GitHub Pages,
Netlify, Vercel, and Cloudflare Pages. The application MUST not require a
backend to render or deliver the primary user experience.

## Governance

This constitution overrides all other project guidance when documents conflict.
Any proposed exception MUST include justification, impact analysis, and a
migration plan.

Amendments MUST be reviewed for consistency with the stack, architecture,
accessibility, SEO, and delivery constraints in this document. Semantic
versioning applies to the constitution itself:

- MAJOR: breaking governance or principle changes
- MINOR: new principle or section, or materially expanded guidance
- PATCH: clarifications and non-semantic refinements

All plans, specs, tasks, and implementation reviews MUST check compliance
against this constitution before approval. The latest approved version is:

**Version**: 1.0.0 | **Ratified**: 2026-06-18 | **Last Amended**: 2026-06-18
