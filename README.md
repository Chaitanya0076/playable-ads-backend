# Playable Ads Backend

This is the backend service for the **Playable Ads SaaS** application.
It provides APIs for authentication, project management, asset uploads, job rendering, and analytics.
The system uses PostgreSQL, Redis, and Express with TypeScript.

---

## Features

* User authentication with **JWT**
* Project creation and asset upload
* Job queue with **Redis + BullMQ** for rendering
* Rendered files stored locally in `/outputs`
* Analytics event tracking
* Modular TypeScript codebase with Prisma ORM

---

## Requirements

* Node.js (>=18)
* npm
* Docker & Docker Compose

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/playable-ads-backend.git
cd playable-ads-backend
```

### 2. Environment variables

Copy the example file and adjust values as needed:

```bash
cp .env.example .env
```

Make sure to set:

```
DATABASE_URL=postgresql://postgres:mysecretpassword@localhost:5432/playable_ads
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_jwt_secret
OUTPUT_DIR=./outputs
PORT=4000
```

### 3. Start dependencies with Docker Compose

```bash
docker-compose up -d
```

This runs PostgreSQL and Redis in containers.

### 4. Install dependencies

```bash
npm install
```

### 5. Initialize Prisma

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 6. Run the server

```bash
npm run dev
```

### 7. Run the worker

In another terminal:

```bash
npm run worker
```

---

## API Endpoints

* `POST /auth/signup` → Register new user
* `POST /auth/login` → Login user, get JWT token
* `POST /projects` → Create new project
* `POST /projects/:projectId/assets` → Upload asset file
* `POST /projects/:projectId/render` → Enqueue render job
* `GET /jobs/:jobId` → Check job status/result
* `POST /analytics` → Record analytics event

Use `Authorization: Bearer <token>` for protected routes.

---

## File Storage

* Uploaded assets are stored in `/outputs/assets`.
* Rendered outputs are stored in `/outputs`.
* Only **paths** are saved in the database.

---

## Development Notes

* **Architecture**: See [ARCHITECTURE.md](./ARCHITECTURE.md) for details about tech choices and system design.
* **Error handling**: Express 5 async/await support, plus a global error handler.
* **Scalability**: Stateless JWT + Redis queue allow easy horizontal scaling.
* **Future work**: Replace local storage with S3/GCS, add refresh tokens, analytics batching.

---

