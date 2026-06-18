# Data Model

## Overview

The product centers on users, projects, cards, comments, memberships, and
activity history. Persistence is relational so workflow and access rules stay
consistent across devices and sessions.

## Enums

### ProjectStatus

- `created`
- `in-progress`
- `done`

### CardStatus

- `created`
- `selected`
- `in-progress`
- `to-be-reviewed`
- `in-acceptance`
- `done`

### ActivityType

- `card-created`
- `card-updated`
- `card-status-changed`
- `card-assigned`
- `card-unassigned`
- `comment-added`
- `project-created`
- `project-updated`
- `project-archived`
- `user-promoted`
- `user-revoked`
- `card-reopened`

## Entities

### User

Represents an authenticated person in the system.

**Fields**

- `id`: unique identifier
- `name`: display name
- `email`: unique login email
- `passwordHash`: stored credential hash
- `image`: avatar URL or path
- `isAdmin`: role flag
- `createdAt`: creation timestamp
- `updatedAt`: last profile update timestamp

**Rules**

- Email must be unique.
- Name and email are required.
- Avatar is optional.

### Project

Represents a workspace where cards are organized.

**Fields**

- `id`: unique identifier
- `name`: project name
- `description`: project summary
- `status`: `ProjectStatus`
- `archivedAt`: optional archive timestamp
- `createdAt`: creation timestamp
- `updatedAt`: last change timestamp

**Rules**

- Project names must be required and user-friendly.
- Archived projects remain readable but are excluded from active workflows.

### ProjectMember

Represents a user participating in a project.

**Fields**

- `projectId`: related project
- `userId`: related user
- `joinedAt`: membership timestamp

**Rules**

- A user can be a member of many projects.
- A project can have many members.

### Card

Represents a unit of work moving through the workflow.

**Fields**

- `id`: unique identifier
- `title`: card title
- `description`: card details
- `estimatedHours`: expected effort
- `status`: `CardStatus`
- `projectId`: related project
- `createdBy`: creator user id
- `assignedTo`: optional responsible user id
- `createdAt`: creation timestamp
- `updatedAt`: last change timestamp

**Rules**

- Title is required.
- Estimated hours must be zero or positive.
- A card must always belong to one project.
- A card may optionally have one assignee.

### Comment

Represents a discussion entry attached to a card.

**Fields**

- `id`: unique identifier
- `cardId`: related card
- `authorId`: commenting user
- `body`: comment text
- `createdAt`: creation timestamp
- `updatedAt`: last edit timestamp

**Rules**

- Comment body must be present and trimmed.
- Comments are append-only in history even if edited in the UI.

### ActivityEntry

Represents a record of a meaningful change.

**Fields**

- `id`: unique identifier
- `entityType`: `card`, `project`, or `user`
- `entityId`: affected entity
- `actorId`: user who performed the action
- `type`: `ActivityType`
- `details`: structured payload for the change
- `createdAt`: timestamp

**Rules**

- Important changes must create an activity entry.
- Activity is immutable once written.

## Relationship Summary

- One `User` can create many `Card` records.
- One `User` can participate in many `Project` records through `ProjectMember`.
- One `Project` contains many `Card` records.
- One `Card` can have many `Comment` records.
- One `Card` can have many `ActivityEntry` records.

## State Transitions

### Card Workflow

- `created` -> `selected`
- `selected` -> `in-progress`
- `in-progress` -> `to-be-reviewed`
- `to-be-reviewed` -> `in-acceptance`
- `in-acceptance` -> `done`
- `done` -> `selected` only through the reopen action and only for admins

### Project Lifecycle

- Projects move through `created`, `in-progress`, and `done`
- Archiving is represented separately through `archivedAt`

## Validation Rules

- All identifiers must be stable strings.
- Relationships must point to existing records.
- Deleting a user or project must respect referential integrity and the chosen
  soft-delete or archive policy.
- Sensitive credential data must never be exposed to the frontend.
