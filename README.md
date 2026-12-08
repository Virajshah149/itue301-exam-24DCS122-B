# SwiftParcel – Courier Booking & Tracking System

ITUE301: Advanced Web Development Frameworks – External Practical Examination (Set A)

## Project Structure

- `frontend/` – React + Vite client application
- `backend/` – Node.js + Express REST API

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB (local or MongoDB Atlas)

## Setup & Run Instructions

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm start
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Bundle Size Comparison (Task 2 – Lazy Loading)

| Build | Main JS Bundle | Separate `AgentPanel` Chunk |
| --- | --- | --- |
| Before `React.lazy` | `270.77 kB` (gzip: `85.16 kB`) | None (bundled in main) |
| After `React.lazy` | `270.95 kB` (gzip: `85.68 kB`) | `1.87 kB` (gzip: `0.87 kB`) |

## Scaling Analysis (Task 5)

If SwiftParcel runs 3 backend instances behind a load balancer, `node-cache` and the in-process `EventEmitter` break because each instance has its own isolated memory. Cache invalidation (`hubCache.del`) on Instance 1 will leave stale hub data in Instances 2 and 3, and an event emitted on Instance 1 will never reach listeners on other instances (and is lost if that instance crashes). To keep the backend **stateless**, we should replace `node-cache` with a shared **Redis** cache and replace the in-process `EventEmitter` with a shared message queue (such as **RabbitMQ** or **Redis Pub/Sub / BullMQ**) so all instances share the same state and background jobs.


