# API Contracts

## Conventions

- All endpoints return JSON.
- Protected endpoints require `Authorization: Bearer <token>`.
- Validation failures return `400` with a machine-readable error payload.
- Unauthorized requests return `401`; forbidden requests return `403`.

## Error Shape

```json
{
  "message": "Validation failed",
  "issues": [
    {
      "path": "email",
      "message": "Email is required"
    }
  ]
}
```

## Authentication

### `POST /auth/register`

Creates a new account.

**Body**

```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "password": "secret123",
  "image": "https://example.com/avatar.png"
}
```

**Success**: `201`

### `POST /auth/login`

Authenticates a user and returns an access token.

**Body**

```json
{
  "email": "ada@example.com",
  "password": "secret123"
}
```

**Success**: `200`

### `GET /auth/me`

Returns the current user profile.

**Success**: `200`

## Users

### `GET /users`

Lists users. Admin only.

### `GET /users/:id`

Returns a single user profile.

### `PUT /users/:id`

Updates the user profile. Users may update themselves; admins may update any
user.

### `DELETE /users/:id`

Removes a user. Admin only.

## Projects

### `GET /projects`

Lists accessible projects.

### `POST /projects`

Creates a project. Admin only.

### `GET /projects/:id`

Returns project details including members and board summary.

### `PUT /projects/:id`

Updates project metadata. Admin only.

### `PATCH /projects/:id/archive`

Archives a project. Admin only.

## Cards

### `GET /cards`

Lists cards with optional filters such as `projectId`, `assignedTo`, and
`status`.

### `POST /cards`

Creates a card.

### `GET /cards/:id`

Returns card details, comments, and activity history.

### `PUT /cards/:id`

Updates card metadata.

### `DELETE /cards/:id`

Deletes a card owned by the current user or removed by an admin.

### `POST /cards/:id/comments`

Adds a comment to a card.

### `GET /cards/:id/comments`

Lists comments for a card.

### `PATCH /cards/:id/status`

Changes card status.

**Body**

```json
{
  "status": "in-progress"
}
```

### `PATCH /cards/:id/reopen`

Reopens a completed card. Admin only.

## Authorization Rules

- Registration and login are public.
- User profile and project/card operations require authentication.
- Project creation, archiving, user management, and reopening completed cards
  require admin privileges.
- Card ownership checks apply where the spec requires personal edit/delete
  behavior.
