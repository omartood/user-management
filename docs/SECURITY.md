# Security

## Authentication & Tokens

- **JWT:** Access token (short-lived, default 15m) and refresh token (default 7d). Access token in `Authorization: Bearer` header; refresh token in request body or cookie (optional).
- **Passwords:** Hashed with bcrypt (12 rounds). Never stored or logged in plain text.
- **Refresh tokens:** Stored in DB; invalidated on logout and rotated on refresh.

## Authorization

- **Roles:** USER, MANAGER, ADMIN. Enforced in backend middleware and services. Only ADMIN can change roles or delete other users.
- **Frontend:** UI hides/ disables by role; backend always enforces.

## API Security (Backend)

- **Helmet:** Secure HTTP headers.
- **CORS:** Single origin from `CORS_ORIGIN` (e.g. frontend URL). No wildcard in production.
- **Rate limiting:** Auth routes (e.g. 10 req/15 min); general API (e.g. 100 req/min). Applied in production.
- **Input validation:** Zod on all request body/query. Invalid payloads rejected with 400.
- **No raw user input to DB:** Only validated/sanitized data; Prisma only (no concatenated queries).

## System / App

- **Secrets:** All in env (e.g. `JWT_SECRET`, `DATABASE_URL`). `.env` in `.gitignore`. Use `.env.example` as template.
- **HTTPS:** Use in production (reverse proxy: Nginx/Caddy).
- **Logging:** No passwords or tokens in logs. Auth failures and sensitive actions can be logged (e.g. for audit).

## Checklist

| Area      | Implementation                          |
| --------- | --------------------------------------- |
| Passwords | bcrypt, never log or return              |
| Tokens    | Short-lived access; refresh rotation     |
| API       | Zod + Helmet + CORS + rate limit         |
| DB        | Prisma only; no raw user input in queries |
| Secrets   | .env only; .env in .gitignore            |
| HTTPS     | Enforce in production                   |
