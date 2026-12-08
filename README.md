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

