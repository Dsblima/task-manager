# API Contracts: taskflow-cards

Base path: `/api/projects/:projectId`

1. List cards
- GET `/api/projects/:projectId/cards?columnId=&assigneeId=&label=&q=&page=&limit=`
- Response: 200
  ```json
  {
    "items": [ {"id":"...", "title":"...", "position":"123.45", "columnId":"...", "assigneeId":"..." } ],
    "total": 123
  }
  ```

2. Create card
- POST `/api/projects/:projectId/cards`
- Body: `{ "title": "...", "description": "...", "assigneeId": "...", "labels": ["id"], "columnId": "...", "estimated": 60 }`
- Response: 201 `{ "id":"...", "createdAt":"...", "position":"...", ... }`

3. Get card details
- GET `/api/projects/:projectId/cards/:cardId`
- Response: 200 `{ card: {...}, history: [...], comments: [...] }`

4. Update card
- PATCH `/api/projects/:projectId/cards/:cardId`
- Body: partial card fields (title, description, assigneeId, labels, estimated)
- Response: 200 updated card

5. Move card (explicit)
- POST `/api/projects/:projectId/cards/:cardId/move`
- Body: `{ "toColumnId": "...", "position": "..." }` (position optional — server can compute)
- Response: 200 updated card + new ActivityEntry created

6. Archive / Restore card
- POST `/api/projects/:projectId/cards/:cardId/archive` or `/restore`
- Response: 200

7. Comments
- POST `/api/projects/:projectId/cards/:cardId/comments` Body: `{ "content": "...", "parentCommentId": "..." }` -> 201
- GET `/api/projects/:projectId/cards/:cardId/comments?limit=&page=` -> paged list

8. Activity
- GET `/api/projects/:projectId/cards/:cardId/activity?limit=20` -> latest activity entries

Authentication & Authorization
- All endpoints require an authenticated user.
- Server validates project membership and admin flags where privileged actions (delete) are requested.

Errors
- Standard error envelope: `{ "error": { "code":"BAD_REQUEST", "message":"...", "details": {...} } }`

Notes
- Use stringified decimal for `position` in JSON to avoid JS float rounding issues.
- API provides server-side compute for `position` if client omits it (e.g., move to top/bottom or between cards).
