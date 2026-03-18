# API Reference

Base URL: `http://localhost:4000` (or `NEXT_PUBLIC_API_URL`).

All JSON request/response. Errors: `{ "code": string, "message": string }`.

## Auth

### POST /api/auth/register

Body: `{ "email": string, "password": string, "name"?: string }`  
Returns: `{ user, accessToken, refreshToken, expiresIn }`

### POST /api/auth/login

Body: `{ "email": string, "password": string }`  
Returns: `{ user, accessToken, refreshToken, expiresIn }`

### POST /api/auth/refresh

Body: `{ "refreshToken": string }`  
Returns: `{ user, accessToken, refreshToken, expiresIn }`

### POST /api/auth/logout

Body (optional): `{ "refreshToken": string }`  
Returns: 204 No Content

## Users (protected: `Authorization: Bearer <accessToken>`)

### GET /api/users/me

Returns: `{ id, email, name, role, createdAt, updatedAt }`

### GET /api/users?page=1&limit=20

Returns: `{ data: User[], total, page, limit, totalPages }`

### GET /api/users/:id

Returns: User object

### PATCH /api/users/:id

Body: `{ "name"?: string, "role"?: "USER" | "MANAGER" | "ADMIN" }` (role only for ADMIN)  
Returns: User object

### DELETE /api/users/:id

Returns: 204 No Content (self or ADMIN only)

## Health

### GET /health

Returns: `{ "status": "ok" }`
