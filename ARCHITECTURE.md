# Architecture Overview

This backend powers the **Playable Ads SaaS** system.
It is designed to be simple, easy to extend, and safe to run in production.

---

## Tech Choices

* **Express (Node.js + TypeScript)** → Small and popular framework for building APIs. TypeScript helps avoid bugs.
* **PostgreSQL + Prisma** → Stores users, projects, assets, jobs, and analytics. Prisma makes DB queries easier and type-safe.
* **Redis + BullMQ** → Used as a job queue. Rendering can take time, so we put it in a queue instead of blocking the API.
* **JWT Auth** → Tokens for login. No sessions needed, works well if we scale to many servers.
* **Multer** → For uploading files (assets). Currently stores them on disk in `/outputs`.
* **dotenv** → Keeps secrets (DB URL, JWT secret, etc.) outside of the code.

---

## Project Layout

```
src/
 ├─ routes/        → API endpoints
 ├─ controllers/   → Handle requests
 ├─ services/      → Shared logic (JWT, queue, worker)
 ├─ middlewares/   → Auth check
 ├─ utils/         → Helpers (file paths, etc.)
 ├─ prismaClient.ts→ Database client
 └─ index.ts       → Starts the server
```

This keeps code organized and easy to find.

---

## Jobs & Rendering

* User requests a render → we create a job in Postgres and add it to Redis.
* A **worker process** takes jobs from Redis, does the work, and updates the job status in Postgres.
* Resulting file is saved in `/outputs` and the DB stores the file path.

---

## Error Handling

* Express 5 already supports async errors.
* A global error handler returns clear JSON messages.

---

## Why This Design?

* **Simple** → Easy to follow, no heavy frameworks.
* **Safe** → Database + queue keep data consistent.
* **Scalable** → Adding more workers or API servers is possible later.
* **Flexible** → File storage is local now, but can be swapped for cloud (e.g. S3) later.

---

**Summary:**
We chose tools that are **common, reliable, and easy to understand**. The system uses a database for data, Redis for background jobs, and JWT for authentication. This makes it simple to build new features and scale later.
