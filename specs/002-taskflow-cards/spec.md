# Taskflow - Cards

## Short name

taskflow-cards

## Summary

Provide a clear, testable specification for the "Taskflow - Cards" feature as defined in `Taskflow - cards.pdf`.
This feature defines how cards (tasks) are created, moved, updated, and tracked across project boards; it covers card lifecycle, history, assignment, comments, and basic permissions.

## Actors

- Project member: a user who is a member of a project and can create and interact with cards according to permissions.
- Project admin: a user with elevated permissions to manage projects and card settings.
- System (automated): background jobs that record activity history and notify watchers.

## Goals

- Allow members to create, edit, move, and archive cards within project boards.
- Maintain an auditable history for each card showing changes and comments.
- Provide APIs and UI flows that enable filtering, searching, and viewing card details.

## User Scenarios

1. Create a card
   - Actor: Project member
   - Steps: Member opens board, clicks "New Card", fills title/description/assignee/labels, saves.
   - Outcome: Card appears in the selected column with provided metadata; activity entry created.

2. Move a card between columns
   - Actor: Project member
   - Steps: Drag-and-drop or use "Move" action to place card in target column.
   - Outcome: Card location updated; activity entry created recording from/to columns and user.

3. Edit card details
   - Actor: Project member
   - Steps: Open card details, change fields (title, description, due date, assignee), save.
   - Outcome: Card updated; history captures previous and new values.

4. Comment on a card
   - Actor: Project member
   - Steps: Add comment in card discussion; optional mention other users.
   - Outcome: Comment saved with author and timestamp; watchers notified.

5. Archive or delete a card
   - Actor: Project member (archive), Project admin (delete)
   - Steps: Use archive action to remove card from active board; deletion requires admin confirmation.
   - Outcome: Archived cards no longer show in active lists but remain queryable; deleted cards are removed.

## Functional Requirements (testable)

1. Card CRUD
   - FR1.1: The system exposes endpoints to Create, Read, Update, and Archive/Delete a card.
   - FR1.2: Creating a card requires a title and project context; optional fields include description, assignee (user id), labels, due date.
   - FR1.3: Updating returns the full current card state including last modified timestamp and updated-by user.

2. Card Movement
   - FR2.1: Cards can be moved between columns; moves must record previous column and new column and the user who moved.
   - FR2.2: Concurrency: simultaneous moves must result in a deterministic final position; last write wins is acceptable but must be documented.

3. Card History
   - FR3.1: Every create/update/move/archive/comment action on a card must generate an immutable activity entry linked to that card, containing actor, timestamp, and a short description of the change.
   - FR3.2: The card details API returns the most recent N history entries with pagination.

4. Comments
   - FR4.1: Users can add comments with text content; each comment stores author, timestamp, and optional parent reference for threading.
   - FR4.2: Comments support mentions using @username syntax; mentions produce notification events to mentioned users.

5. Permissions
   - FR5.1: Only project members can create, edit, move, or comment on cards within that project.
   - FR5.2: Project admins can delete cards; archived cards can be restored by admins.

6. Search and Filter
   - FR6.1: The system supports listing cards by project, column, assignee, labels, and text search on title/description.

7. Notifications (system)
   - FR7.1: Users who are assigned to a card, mentioned in a comment, or watching a card receive notifications when relevant changes occur.

## Success Criteria

- SC1: Users can create and view a new card within 5 seconds of submission in 95% of attempts.
- SC2: Card move operations complete within 2 seconds for 95% of requests under normal load.
- SC3: 100% of create/update/move/archive actions produce an activity entry within the data store.
- SC4: Users can retrieve card details with the last 20 history entries in a single API call.

## Key Entities

- Card: id (uuid), title, description, assigneeId, labels[], columnId, projectId, status (active/archived), createdAt, updatedAt
- Comment: id (uuid), cardId, authorId, content, parentCommentId?, createdAt
- ActivityEntry: id (uuid), cardId, actorId, type, description, payload, createdAt
- Project, User, Column, Label (referenced by id)

## Assumptions

- Projects and users exist; user and project validation is handled by existing services.
- Notifications and watchers are handled by existing infrastructure; spec requires emitting events but not the delivery mechanism.
- Card deletion is a privileged operation limited to project admins.
- History entries are append-only and not altered by updates.

## Dependencies

- Authentication and project membership service
- User service for resolving assignee ids and mentions
- Activity persistence (database table for activity entries)

## Acceptance Criteria

- AC1: Creating a card with minimal fields returns HTTP 201 and the card object with `id`, `createdAt`, and `columnId` populated.
- AC2: Moving a card updates `columnId`, returns HTTP 200, and generates an ActivityEntry describing the move.
- AC3: Adding a comment returns HTTP 201 and includes `authorId` and `createdAt`.
- AC4: Archived cards are excluded from default list endpoints but can be retrieved by explicit filter.

## Testing Scenarios

- TS1: API test to create a card and verify presence in board list
- TS2: API test to move a card and verify ActivityEntry created
- TS3: Integration test for comment creation and mention notification event emission
- TS4: Permission test ensuring non-members cannot create or modify cards

## Open Questions [NEEDS CLARIFICATION]

1. Card Position Ordering: When cards are moved into a column, should the system preserve an explicit ordering index (position) to maintain ordering, or is insertion at top/bottom sufficient? [NEEDS CLARIFICATION]

2. Comment threading depth: Should comment threading be supported indefinitely or limited (e.g., single-level replies)? [NEEDS CLARIFICATION]

(Max 2 clarifications — others assumed reasonable defaults.)

## Next Steps

- Resolve clarification questions above (position ordering and comment threading).
- Proceed to `/speckit-plan` to create implementation tasks once clarifications are provided.

---

*Spec generated from 'Taskflow - cards.pdf' content and repository context. Assumptions documented above.*
