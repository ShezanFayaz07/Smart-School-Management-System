# Auth API Test Report

Date: 2026-12-17 | Base URL: http://localhost:3001/api/v1 | DB: PostgreSQL 16 | Mail: local SMTP capture

**Result: 38/38 tests passed**

| # | Test | Status | Expected | Result |
|---|---|---|---|---|
| 1 | Valid login | 200 | 200 | PASS |
| 2 | Wrong password | 401 | 401 | PASS |
| 3 | Unknown email | 401 | 401 | PASS |
| 4 | Invalid email format | 400 | 400 | PASS |
| 5 | Missing password | 400 | 400 | PASS |
| 6 | Empty body | 400 | 400 | PASS |
| 7 | Extra unknown field | 400 | 400 | PASS |
| 8 | Wrong type (password is number) | 400 | 400 | PASS |
| 9 | Inactive account | 403 | 403 | PASS |
| 10 | Valid refresh token | 200 | 200 | PASS |
| 11 | Garbage token | 401 | 401 | PASS |
| 12 | Access token used as refresh token | 401 | 401 | PASS |
| 13 | Missing refreshToken | 400 | 400 | PASS |
| 14 | Valid access token | 200 | 200 | PASS |
| 15 | No token | 401 | 401 | PASS |
| 16 | Invalid token | 401 | 401 | PASS |
| 17 | Refresh token used as access token | 401 | 401 | PASS |
| 18 | Existing email | 200 | 200 | PASS |
| 19 | Unknown email | 200 | 200 | PASS |
| 20 | Invalid email format | 400 | 400 | PASS |
| 21 | Missing email | 400 | 400 | PASS |
| 22 | Password too short | 400 | 400 | PASS |
| 23 | Invalid token | 400 | 400 | PASS |
| 24 | Valid token | 200 | 200 | PASS |
| 25 | Reuse the same token | 400 | 400 | PASS |
| 26 | Login with OLD password after reset | 401 | 401 | PASS |
| 27 | Login with NEW password after reset | 200 | 200 | PASS |
| 28 | Forgot-password again, then expire token in DB | 200 | 200 | PASS |
| 29 | Expired token | 400 | 400 | PASS |
| 30 | No token | 401 | 401 | PASS |
| 31 | Wrong current password | 401 | 401 | PASS |
| 32 | New password too short | 400 | 400 | PASS |
| 33 | Missing fields | 400 | 400 | PASS |
| 34 | Valid change | 200 | 200 | PASS |
| 35 | Login with changed password | 200 | 200 | PASS |
| 36 | Logout | 200 | 200 | PASS |
| 37 | Access token after logout (still valid) | 200 | 200 | PASS |
| 38 | Unknown route | 404 | 404 | PASS |

---

# Details

## 1. POST /auth/login

### 1. Valid login

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "superadmin@school-system.local",
  "password": "Admin@12345"
}
```
Response: **200** (expected 200) PASS
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5c...<jwt>",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5c...<jwt>",
  "expiresIn": 900,
  "user": {
    "id": "7049ac5f-18f5-4978-9bf2-2405b74a0d35",
    "email": "superadmin@school-system.local",
    "fullName": "Super Admin",
    "roles": [
      "SUPER_ADMIN"
    ],
    "schoolId": null,
    "mustChangePassword": true
  }
}
```

### 2. Wrong password

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "superadmin@school-system.local",
  "password": "wrong"
}
```
Response: **401** (expected 401) PASS
```json
{
  "message": "Invalid email or password",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 3. Unknown email

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "nobody@x.com",
  "password": "x"
}
```
Response: **401** (expected 401) PASS
```json
{
  "message": "Invalid email or password",
  "error": "Unauthorized",
  "statusCode": 401
}
```
Note: Same message as wrong password, so attackers cannot tell which emails exist.

### 4. Invalid email format

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "not-an-email",
  "password": "x"
}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "email must be an email"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 5. Missing password

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "superadmin@school-system.local"
}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "password must be longer than or equal to 1 characters",
    "password must be a string"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 6. Empty body

`POST /api/v1/auth/login`

Request body:
```json
{}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "email must be an email",
    "password must be longer than or equal to 1 characters",
    "password must be a string"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 7. Extra unknown field

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "superadmin@school-system.local",
  "password": "Admin@12345",
  "role": "admin"
}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "property role should not exist"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```
Note: forbidNonWhitelisted rejects unknown fields.

### 8. Wrong type (password is number)

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "superadmin@school-system.local",
  "password": 12345
}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "password must be longer than or equal to 1 characters",
    "password must be a string"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 9. Inactive account

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "inactive@school.com",
  "password": "Pass@1234"
}
```
Response: **403** (expected 403) PASS
```json
{
  "message": "Account is inactive",
  "error": "Forbidden",
  "statusCode": 403
}
```

## 2. POST /auth/refresh

### 10. Valid refresh token

`POST /api/v1/auth/refresh`

Request body:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5c..."
}
```
Response: **200** (expected 200) PASS
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5c...<jwt>",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5c...<jwt>",
  "expiresIn": 900,
  "user": {
    "id": "7049ac5f-18f5-4978-9bf2-2405b74a0d35",
    "email": "superadmin@school-system.local",
    "fullName": "Super Admin",
    "roles": [
      "SUPER_ADMIN"
    ],
    "schoolId": null,
    "mustChangePassword": true
  }
}
```

### 11. Garbage token

`POST /api/v1/auth/refresh`

Request body:
```json
{
  "refreshToken": "abc.def.ghi"
}
```
Response: **401** (expected 401) PASS
```json
{
  "message": "Invalid or expired refresh token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 12. Access token used as refresh token

`POST /api/v1/auth/refresh`

Request body:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5c..."
}
```
Response: **401** (expected 401) PASS
```json
{
  "message": "Invalid or expired refresh token",
  "error": "Unauthorized",
  "statusCode": 401
}
```
Note: Signed with a different secret, so it is rejected.

### 13. Missing refreshToken

`POST /api/v1/auth/refresh`

Request body:
```json
{}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "refreshToken must be longer than or equal to 1 characters",
    "refreshToken must be a string"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

## 3. GET /auth/me

### 14. Valid access token

`GET /api/v1/auth/me` (Authorization: Bearer <token>)

Request body:
```json
(none)
```
Response: **200** (expected 200) PASS
```json
{
  "id": "7049ac5f-18f5-4978-9bf2-2405b74a0d35",
  "email": "superadmin@school-system.local",
  "fullName": "Super Admin",
  "roles": [
    "SUPER_ADMIN"
  ],
  "schoolId": null,
  "mustChangePassword": true
}
```

### 15. No token

`GET /api/v1/auth/me`

Request body:
```json
(none)
```
Response: **401** (expected 401) PASS
```json
{
  "message": "Missing bearer token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 16. Invalid token

`GET /api/v1/auth/me` (Authorization: Bearer <token>)

Request body:
```json
(none)
```
Response: **401** (expected 401) PASS
```json
{
  "message": "Invalid or expired token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 17. Refresh token used as access token

`GET /api/v1/auth/me` (Authorization: Bearer <token>)

Request body:
```json
(none)
```
Response: **401** (expected 401) PASS
```json
{
  "message": "Invalid or expired token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

## 4. POST /auth/forgot-password

### 18. Existing email

`POST /api/v1/auth/forgot-password`

Request body:
```json
{
  "email": "superadmin@school-system.local"
}
```
Response: **200** (expected 200) PASS
```json
{
  "message": "If the account exists, a password reset link has been sent."
}
```

Email captured by test SMTP server: reset link found = **True**

### 19. Unknown email

`POST /api/v1/auth/forgot-password`

Request body:
```json
{
  "email": "nobody@x.com"
}
```
Response: **200** (expected 200) PASS
```json
{
  "message": "If the account exists, a password reset link has been sent."
}
```
Note: Same response as an existing email, so account existence is not leaked.

### 20. Invalid email format

`POST /api/v1/auth/forgot-password`

Request body:
```json
{
  "email": "bad"
}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "email must be an email"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 21. Missing email

`POST /api/v1/auth/forgot-password`

Request body:
```json
{}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "email must be an email"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

## 5. POST /auth/reset-password

### 22. Password too short

`POST /api/v1/auth/reset-password`

Request body:
```json
{
  "token": "0b41cd5384c2f68276abed7b7...",
  "password": "short"
}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "password must be longer than or equal to 8 characters"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 23. Invalid token

`POST /api/v1/auth/reset-password`

Request body:
```json
{
  "token": "0000000000000000000000000...",
  "password": "NewPass@123"
}
```
Response: **400** (expected 400) PASS
```json
{
  "message": "Invalid or expired reset token",
  "error": "Bad Request",
  "statusCode": 400
}
```

### 24. Valid token

`POST /api/v1/auth/reset-password`

Request body:
```json
{
  "token": "0b41cd5384c2f68276abed7b7...",
  "password": "NewPass@123"
}
```
Response: **200** (expected 200) PASS
```json
{
  "message": "Password has been reset."
}
```

### 25. Reuse the same token

`POST /api/v1/auth/reset-password`

Request body:
```json
{
  "token": "0b41cd5384c2f68276abed7b7...",
  "password": "Another@123"
}
```
Response: **400** (expected 400) PASS
```json
{
  "message": "Invalid or expired reset token",
  "error": "Bad Request",
  "statusCode": 400
}
```

### 26. Login with OLD password after reset

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "superadmin@school-system.local",
  "password": "Admin@12345"
}
```
Response: **401** (expected 401) PASS
```json
{
  "message": "Invalid email or password",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 27. Login with NEW password after reset

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "superadmin@school-system.local",
  "password": "NewPass@123"
}
```
Response: **200** (expected 200) PASS
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5c...<jwt>",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5c...<jwt>",
  "expiresIn": 900,
  "user": {
    "id": "7049ac5f-18f5-4978-9bf2-2405b74a0d35",
    "email": "superadmin@school-system.local",
    "fullName": "Super Admin",
    "roles": [
      "SUPER_ADMIN"
    ],
    "schoolId": null,
    "mustChangePassword": false
  }
}
```

### 28. Forgot-password again, then expire token in DB

`POST /api/v1/auth/forgot-password`

Request body:
```json
{
  "email": "superadmin@school-system.local"
}
```
Response: **200** (expected 200) PASS
```json
{
  "message": "If the account exists, a password reset link has been sent."
}
```

### 29. Expired token

`POST /api/v1/auth/reset-password`

Request body:
```json
{
  "token": "186525b858b96a7181185400c...",
  "password": "Late@12345"
}
```
Response: **400** (expected 400) PASS
```json
{
  "message": "Invalid or expired reset token",
  "error": "Bad Request",
  "statusCode": 400
}
```

## 6. POST /auth/change-password

### 30. No token

`POST /api/v1/auth/change-password`

Request body:
```json
{
  "currentPassword": "NewPass@123",
  "newPassword": "Changed@123"
}
```
Response: **401** (expected 401) PASS
```json
{
  "message": "Missing bearer token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 31. Wrong current password

`POST /api/v1/auth/change-password` (Authorization: Bearer <token>)

Request body:
```json
{
  "currentPassword": "nope",
  "newPassword": "Changed@123"
}
```
Response: **401** (expected 401) PASS
```json
{
  "message": "Current password is incorrect",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 32. New password too short

`POST /api/v1/auth/change-password` (Authorization: Bearer <token>)

Request body:
```json
{
  "currentPassword": "NewPass@123",
  "newPassword": "short"
}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "newPassword must be longer than or equal to 8 characters"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 33. Missing fields

`POST /api/v1/auth/change-password` (Authorization: Bearer <token>)

Request body:
```json
{}
```
Response: **400** (expected 400) PASS
```json
{
  "message": [
    "currentPassword must be longer than or equal to 1 characters",
    "currentPassword must be a string",
    "newPassword must be longer than or equal to 8 characters",
    "newPassword must be a string"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 34. Valid change

`POST /api/v1/auth/change-password` (Authorization: Bearer <token>)

Request body:
```json
{
  "currentPassword": "NewPass@123",
  "newPassword": "Changed@123"
}
```
Response: **200** (expected 200) PASS
```json
{
  "message": "Password has been changed."
}
```

### 35. Login with changed password

`POST /api/v1/auth/login`

Request body:
```json
{
  "email": "superadmin@school-system.local",
  "password": "Changed@123"
}
```
Response: **200** (expected 200) PASS
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5c...<jwt>",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5c...<jwt>",
  "expiresIn": 900,
  "user": {
    "id": "7049ac5f-18f5-4978-9bf2-2405b74a0d35",
    "email": "superadmin@school-system.local",
    "fullName": "Super Admin",
    "roles": [
      "SUPER_ADMIN"
    ],
    "schoolId": null,
    "mustChangePassword": false
  }
}
```

## 7. POST /auth/logout

### 36. Logout

`POST /api/v1/auth/logout`

Request body:
```json
(none)
```
Response: **200** (expected 200) PASS
```json
{
  "message": "Logged out."
}
```

### 37. Access token after logout (still valid)

`GET /api/v1/auth/me` (Authorization: Bearer <token>)

Request body:
```json
(none)
```
Response: **200** (expected 200) PASS
```json
{
  "id": "7049ac5f-18f5-4978-9bf2-2405b74a0d35",
  "email": "superadmin@school-system.local",
  "fullName": "Super Admin",
  "roles": [
    "SUPER_ADMIN"
  ],
  "schoolId": null,
  "mustChangePassword": false
}
```
Note: KNOWN LIMITATION: logout is a stub, tokens stay valid until they expire. See the issues list.

## 8. Other

### 38. Unknown route

`GET /api/v1/nope`

Request body:
```json
(none)
```
Response: **404** (expected 404) PASS
```json
{
  "message": "Cannot GET /api/v1/nope",
  "error": "Not Found",
  "statusCode": 404
}
```

---

# Changes I made to the code in AUTH-MODULE.md (3 bugs that stopped it working)

1. **`auth/auth.module.ts`**: `TypeOrmModule.forFeature` only listed `User` and `PasswordResetToken`. With `autoLoadEntities: true` the app crashed on start: `Entity metadata for User#school was not found`. Fix: added `Role`, `UserRole`, `School` to `forFeature`.
2. **`mail/mail.service.ts`**: with `MAIL_USER` empty (the default in `.env`), nodemailer fails with `EAUTH`, so `/auth/forgot-password` returned 500. Fix: only send `auth` when `MAIL_USER` is set.
3. **Run order in the md is wrong**: `npm run seed:super-admin` runs before any table exists (migrations only run when the API starts), so it fails on a fresh database. Correct order: start postgres, `npm run start:dev` once (migration runs), stop it, run the seed. Or run the migration first with the TypeORM CLI.

Also note: the entities use `string | null` types. This needs `"strictNullChecks": false` in tsconfig (the NestJS default). With it on, TypeORM throws `Data type "Object" is not supported`.

# Issues found, not fixed (decide with Shezan)

| # | Issue | Why it matters |
|---|---|---|
| 1 | **Logout does nothing.** Test 37: the access token still works after logout. | Stolen tokens stay valid. Fix later: store refresh tokens (the `refresh_tokens` table in schema v2) and revoke them. |
| 2 | **Old refresh token still works after a password change.** | If someone steals a session, changing the password does not log them out. |
| 3 | **Refresh tokens are not rotated.** | The same refresh token can be reused for 7 days. |
| 4 | **Login email is case sensitive.** `SUPERADMIN@...` gets 401. | Users who type capitals cannot log in. Fix: lower-case the email on login and save. |
| 5 | **No rate limit** on login and forgot-password. | Password guessing and email spam. |
| 6 | **If the mail server is down, forgot-password returns 500.** | That tells an attacker the email exists. Fix: catch and log the mail error, still return 200. |
| 7 | **Login uses only email**, but the UI spec says "email or phone". | The `/login` page has a phone option. |
| 8 | **This migration differs from my schema v2** (roles per school, UPPERCASE role names, `users.email` not null, no `school_id` index on `user_roles`, `status` has only active/inactive). | Teams must agree on one schema before more modules are built on it. |

How I tested: a real PostgreSQL 16 database, the API running from the compiled code, a local SMTP server to capture the reset email, and HTTP calls for every case below. The raw request and response for each call is in the Details section.
