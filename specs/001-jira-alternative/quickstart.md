# Quickstart

## Prerequisites

- Node.js 22 LTS
- npm
- PostgreSQL 16 or compatible

## Environment Variables

### Backend

```env
DATABASE_URL=
JWT_SECRET=
CORS_ORIGIN=
```

### Frontend

```env
VITE_API_BASE_URL=
```

## Development Setup

1. Install dependencies for both packages.

```bash
cd backend
npm install

cd ../frontend
npm install
```

2. Create the backend database and run migrations.

```bash
cd backend
npm run migration:run
```

3. Start the backend API.

```bash
cd backend
npm run dev
```

4. Start the frontend application in a second terminal.

```bash
cd frontend
npm run dev
```

## Verification

- Open the landing page and confirm the public content renders without API
  errors.
- Register a user and confirm the dashboard loads.
- Create a project and card, then move the card through the board workflow.
- Verify admin-only actions remain unavailable to non-admin users.

## Testing

```bash
cd backend
npm run test

cd ../frontend
npm run test
```

## Production Build

```bash
cd backend
npm run build

cd ../frontend
npm run build
```

## Deployment Notes

- Deploy the frontend build output to a static host such as GitHub Pages,
  Netlify, Vercel, or Cloudflare Pages.
- Deploy the backend API to a Node.js host such as Railway, Render, Fly.io, or
  a VPS.
- Point the frontend API base URL to the deployed backend before release.
