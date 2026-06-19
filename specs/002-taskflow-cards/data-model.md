# Data Model: taskflow-cards

This document defines entities, fields, relationships and validation rules derived from the spec.

Entities

1. Card
- id: uuid (PK)
- projectId: uuid (FK -> Project.id) — required
- columnId: uuid (FK -> Column.id) — required
- title: varchar(255) — required, non-empty
- description: text — optional
- assigneeId: uuid (FK -> User.id) — optional
- labels: jsonb or join table (Label ids) — optional
- position: numeric (high precision) — required; ordering within column
- status: enum [created, selected, in_progress, to_be_reviewed, in_acceptance, done]
- estimated: integer (minutes) or structured estimate object — optional
- createdAt: timestamptz — required
- updatedAt: timestamptz — required
- archived: boolean — default false

Indexes & Constraints
- Index on (projectId, columnId, position) for ordering queries
- Unique constraint on id
- Foreign keys for projectId, columnId, assigneeId

2. Comment
- id: uuid (PK)
- cardId: uuid (FK -> Card.id) — required
- authorId: uuid (FK -> User.id) — required
- content: text — required
- parentCommentId: uuid (FK -> Comment.id) — nullable; only allowed when parent is root (single-level replies)
- createdAt: timestamptz
- updatedAt: timestamptz

Indexes & Constraints
- Index on cardId, createdAt
- Validation: if parentCommentId != null then parentComment must have parentCommentId == null

3. ActivityEntry
- id: uuid (PK)
- cardId: uuid (FK -> Card.id) — nullable for project-level events
- actorId: uuid (FK -> User.id)
- type: enum (create, update, move, comment, archive, delete, assign)
- description: text
- payload: jsonb — optional structured metadata (e.g., {fromColumn, toColumn, changes: {...}})
- createdAt: timestamptz

Indexes
- Index on cardId, createdAt

4. Project
- id: uuid
- name: varchar(255) — required
- description: text
- status: enum (created, in_progress, done)
- createdAt, updatedAt

5. Column
- id: uuid
- projectId: uuid
- name: varchar(100)
- createdAt, updatedAt

6. Label
- id: uuid
- projectId: uuid
- name: varchar(50)
- color: varchar(20)

Notes on migration & reindex strategy
- Provide a migration that adds `position` for existing cards; initialize with integer multiples (e.g., 1024, 2048) so there's spacing.
- Implement a background job to reindex when position precision becomes too small (e.g., when two adjacent positions are equal due to rounding).

Validation rules
- Title: length 1..255
- Estimated: positive integer if present
- Position: numeric; treated as ordering key, not as positioning pixel value

API mapping and contracts are in `contracts/api.md`.
