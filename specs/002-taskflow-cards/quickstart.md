# Quickstart: taskflow-cards (developer)

This quickstart shows how to run the project locally for development and how to use Docker for running backend + Postgres and the frontend.

Prerequisites

- Node 20+, npm
- Docker & docker-compose (for local DB and containers)

Run backend locally (dev)

```bash
cd backend
npm install
npm run dev    # uses tsx/watch in dev
```

Run frontend locally (dev)

```bash
cd frontend
npm install
npm run dev    # Vite dev server
```

Run via Docker Compose (backend + Postgres + frontend)

```bash
# from repo root
docker compose up -d --build
# backend: http://localhost:4000
# frontend: http://localhost:3000
```

Environment files

- `backend/.env.docker` — example environment for Docker run
- `backend/.env.postgres` — example local DB env

Migrations

- Generate migration (dev): `npm run migration:generate -- -n name`
- Run migrations: `npm run migration:run`

Notes

- The backend dev runtime uses ESM; TypeScript compile targets NodeNext. See `backend/tsconfig.json`.
- Frontend build should be provided `VITE_API_BASE_URL` build arg when building Docker image for production.
