# Auth API (frontend reference)

Base URL: `http://localhost:3001/api/v1`
Swagger: `http://localhost:3001/api/docs`

## Flow
1. `POST /auth/login` → `{ accessToken, refreshToken, expiresIn, user }`
2. Send `Authorization: Bearer <accessToken>` on protected routes.
3. On 401 from an expired access token, call `POST /auth/refresh` with `{ refreshToken }` to get a new pair. **Refresh tokens are rotated** — the old one stops working immediately.
4. On logout, call `POST /auth/logout` with the Bearer token. All refresh tokens for that user are revoked.

## Endpoints

| Method | Path | Auth | Body | Success |
| --- | --- | --- | --- | --- |
| POST | `/auth/login` | no | `{ email, password }` | 200 + token pair + user |
| POST | `/auth/refresh` | no | `{ refreshToken }` | 200 + new token pair |
| POST | `/auth/forgot-password` | no | `{ email }` | 200 (always, even if unknown) |
| POST | `/auth/reset-password` | no | `{ token, password }` (min 8) | 200 |
| POST | `/auth/change-password` | Bearer | `{ currentPassword, newPassword }` (min 8) | 200 |
| POST | `/auth/logout` | Bearer | – | 200 (revokes all refresh tokens) |
| GET | `/auth/me` | Bearer | – | 200 + user |

`user` shape: `{ id, email, fullName, roles: string[], schoolId: string | null, mustChangePassword: boolean }`

Roles are UPPERCASE strings (`SUPER_ADMIN`, `SCHOOL_ADMIN`, `PRINCIPAL`, `HOD`, `TEACHER`, `PARENT`, `STUDENT`).
Email is case-insensitive: it is trimmed and lowercased on login and password reset.

## Errors
- `400` validation failure (bad email, short password, missing/extra fields, wrong types)
- `401` bad credentials or missing/invalid/expired token
- `403` inactive account or insufficient role
- `404` unknown route
- `429` rate limit exceeded (auth routes allow 5 requests per minute)

Password reset link points to `${FRONTEND_URL}/reset?token=<token>` — implement that page.

## Known issues (work around them, don't rely on them)
- After logout the **access token stays valid until its 15-minute expiry**. Discard it on the client.
- After a password change or reset, existing access tokens stay valid until expiry, but all refresh tokens are revoked.
- Login accepts email only — no phone login yet.
