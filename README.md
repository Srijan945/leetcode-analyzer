# RevDSA — AI LeetCode revision platform

Monorepo layout:

- **`frontend/`** — Next.js 15 (App Router), TypeScript, Tailwind v4, shadcn/ui (Base UI), Framer Motion, TanStack Query, Zustand, Monaco editor, Clerk auth.
- **`backend/`** — FastAPI, OpenAI structured JSON analysis, optional PostgreSQL + pgvector schema (SQLAlchemy models), Clerk JWT verification.

## Quick start

### 1. Backend

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# set OPENAI_API_KEY; for local testing without Clerk JWT setup:
# DISABLE_AUTH=true
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env.local
# add Clerk keys + NEXT_PUBLIC_API_URL=http://localhost:8000
npm install
npm run dev
```

### 3. Postgres + pgvector (optional)

From the repo root:

```bash
docker compose up -d db
```

Use `DATABASE_URL=postgresql+asyncpg://revdsa:revdsa@localhost:5432/revdsa` in `backend/.env` when the API should create tables on startup (`User`, `Solution`, `Analysis` with optional `vector(1536)` for embeddings).

## API

- `GET /health` — liveness.
- `POST /v1/analyze` — body: `{ "code", "language", "leetcode_url?", "problem_statement?" }`  
  Returns JSON aligned with `SolutionAnalysis` in `frontend/src/types/analysis.ts`.  
  Send `Authorization: Bearer <Clerk session token>` unless `DISABLE_AUTH=true`.

## Deployment sketch

- Frontend: Vercel (set Clerk + `NEXT_PUBLIC_API_URL` to your API host).
- Backend + DB: Railway or Render with a PostgreSQL image that supports `pgvector`, plus the same environment variables as in `backend/.env.example`.
