# Backend (Node.js + Express)

## Features
- Express server with CORS, Helmet, JSON parsing
- `/health` route
- `items` REST endpoints: list/create/update/delete
- Validation via **Zod**
- Error middleware returning `{ error: { message, details } }`
- **Two repository implementations**:
  - `memory` (default) – in-memory store
  - `prisma` (optional) – Prisma + SQLite

## Run (memory repo)
```bash
cp .env.example .env
npm install
npm run dev
```

## Run (prisma repo)
```bash
cp .env.example .env
# edit .env: REPO=prisma ; DATABASE_URL="file:./dev.db"
npm install
npm run prisma:generate
npm run db:push
npm run dev
```

## Env
- `PORT` – server port (default 5000)
- `REPO` – `memory` | `prisma` (default `memory`)
- `DATABASE_URL` – for Prisma SQLite (e.g. `file:./dev.db`)

## Endpoints
- `GET /health` – health check
- `GET /api/items` – list items
- `POST /api/items` – create item `{ title, description?, done? }`
- `PATCH /api/items/:id` – partial update
- `DELETE /api/items/:id` – delete

## Trade-offs / TODO
- Authentication is omitted for speed. Would add JWT, rate-limiting, and per-route policies.
- Pagination is omitted; add `limit/offset` in repo and controller.
- Tests skeleton not included; add `jest` + `supertest` and cover controller happy-path + validations.
- Prisma model stores `tags` as JSON (optional); in SQLite JSON defaults trickier, so we default tags in code.
