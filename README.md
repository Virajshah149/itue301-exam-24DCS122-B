# SwiftParcel – Courier Booking & Tracking System

**Course:** ITUE301 – Advanced Web Development Frameworks (Set A)  
**Student:** 24DCS122 | **Batch:** B

SwiftParcel is a full-stack courier booking and tracking platform built with React (Vite), Express.js, and MongoDB (Mongoose). Customers can register, login, book standard or express parcels with live charge calculation, filter their parcels, and cancel booked parcels. Delivery agents can update parcel statuses forward-only and manage hub availability.

---

## Project Structure

- `frontend/` – React + Vite client application
- `backend/` – Node.js + Express REST API

---

## Setup & Run Instructions

### 1. MongoDB Setup (Local)
1. Ensure MongoDB Community Server is running locally on `mongodb://127.0.0.1:27017`.
2. Seed the database with 3 hubs (including 1 non-operational hub) and the default agent account (`agent@swiftparcel.com` / `agent123`):
   ```powershell
   cd backend
   node seed.js
   ```

### 2. Backend
1. Copy `backend/.env.example` to `backend/.env` and set `PORT`, `MONGO_URI`, and `JWT_SECRET`.
2. Install dependencies and start the server:
   ```powershell
   cd backend
   npm install
   npm start
   ```
   *(Runs `node server.js` on `http://localhost:5000`.)*

### 3. Frontend
1. Copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL=http://localhost:5000`.
2. Install dependencies and start the Vite dev server:
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

---

## Richardson Maturity Model (Task 3)

SwiftParcel's API reaches **Level 2** of the Richardson Maturity Model. It uses distinct resource-oriented URIs (`/api/v1/hubs`, `/api/v1/parcels`) and proper HTTP methods (`GET`, `POST`, `PATCH`) with meaningful HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without implementing HATEOAS hypermedia links (Level 3).

---

## Bundle Size Comparison (Task 2 – Lazy Loading)

| Build | Main JS Bundle | Separate `AgentPanel` Chunk |
| --- | --- | --- |
| Before `React.lazy` | `270.77 kB` (gzip: `85.16 kB`) | None (bundled in main) |
| After `React.lazy` | `270.95 kB` (gzip: `85.68 kB`) | `1.87 kB` (gzip: `0.87 kB`) |

---

## Cache Response-Time Evidence (Task 5)

| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| 1 | `29 ms` | `8 ms` |
| 2 | `18 ms` | `6 ms` |
| 3 | `13 ms` | `5 ms` |
| **Average** | **20.00 ms** | **6.33 ms** |

**Interpretation:** Cache `HIT` responses are significantly faster than `MISS` responses because `node-cache` serves the hub list directly from in-memory RAM instead of querying MongoDB over the network.

---

## Scaling Analysis (Task 5)

If SwiftParcel runs 3 backend instances behind a load balancer, `node-cache` and the in-process `EventEmitter` break because each instance has its own isolated memory. Cache invalidation (`hubCache.del`) on Instance 1 will leave stale hub data in Instances 2 and 3, and an event emitted on Instance 1 will never reach listeners on other instances (and is lost if that instance crashes). To keep the backend **stateless**, we should replace `node-cache` with a shared **Redis** cache and replace the in-process `EventEmitter` with a shared message queue (such as **RabbitMQ** or **Redis Pub/Sub / BullMQ**) so all instances share the same state and background jobs.
