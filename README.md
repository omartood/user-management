# User Management System

Professional user management: Next.js 16 frontend, Node.js backend, MongoDB + Prisma. Secure API with JWT, role-based access, and layered architecture.

## Structure

- `backend/` – Node.js API (Express, Prisma, MongoDB)
- `frontend/` – Next.js 16 (App Router, TypeScript)

## Quick start

### Backend

```bash
cd backend
cp .env.example .env   # set DATABASE_URL, JWT_SECRET, etc.
npm install
npx prisma generate
npx prisma db push     # or migrate for MongoDB
npm run dev
```

### Frontend

```bash
cd frontend
cp .env.local.example .env.local   # set NEXT_PUBLIC_API_URL
npm install
npm run dev
```

### Docs

- [docs/API.md](docs/API.md) – API reference
- [docs/SECURITY.md](docs/SECURITY.md) – Security decisions
