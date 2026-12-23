# Schools and Users API Test Report

Date: 2026-12-20 | Base URL: http://localhost:3001/api/v1 | DB: PostgreSQL 16 | Built on latest `main` (commit 70fcc77)

**Result: 70/70 tests passed**

| # | Test | Status | Expected | Result |
|---|---|---|---|---|
| 1 | Super admin login | 200 | 200 | PASS |
| 2 | GET /schools without token | 401 | 401 | PASS |
| 3 | GET /schools with invalid token | 401 | 401 | PASS |
| 4 | GET /users without token | 401 | 401 | PASS |
| 5 | GET /roles without token | 401 | 401 | PASS |
| 6 | Create school (all fields) | 201 | 201 | PASS |
| 7 | Create school (only code and name) | 201 | 201 | PASS |
| 8 | Duplicate code | 409 | 409 | PASS |
| 9 | Missing code | 400 | 400 | PASS |
| 10 | Name too short | 400 | 400 | PASS |
| 11 | Invalid email | 400 | 400 | PASS |
| 12 | Code longer than 50 characters | 400 | 400 | PASS |
| 13 | Unknown extra field | 400 | 400 | PASS |
| 14 | Empty body | 400 | 400 | PASS |
| 15 | List all | 200 | 200 | PASS |
| 16 | Search by name | 200 | 200 | PASS |
| 17 | Search by code | 200 | 200 | PASS |
| 18 | Search with no match | 200 | 200 | PASS |
| 19 | Pagination page=2 limit=1 | 200 | 200 | PASS |
| 20 | Filter status=active | 200 | 200 | PASS |
| 21 | Invalid status | 400 | 400 | PASS |
| 22 | limit=101 (max is 100) | 400 | 400 | PASS |
| 23 | page=0 | 400 | 400 | PASS |
| 24 | page=abc | 400 | 400 | PASS |
| 25 | Get one | 200 | 200 | PASS |
| 26 | Not a UUID | 400 | 400 | PASS |
| 27 | Unknown UUID | 404 | 404 | PASS |
| 28 | Update name and address | 200 | 200 | PASS |
| 29 | Update with empty body (no change) | 200 | 200 | PASS |
| 30 | Update with invalid email | 400 | 400 | PASS |
| 31 | Update unknown school | 404 | 404 | PASS |
| 32 | Try to change code via PATCH | 200 | 200 | PASS |
| 33 | Deactivate school | 200 | 200 | PASS |
| 34 | Filter status=inactive | 200 | 200 | PASS |
| 35 | Invalid status value | 400 | 400 | PASS |
| 36 | Status on unknown school | 404 | 404 | PASS |
| 37 | Reactivate school | 200 | 200 | PASS |
| 38 | Create school admin | 201 | 201 | PASS |
| 39 | Duplicate admin email | 409 | 409 | PASS |
| 40 | Duplicate email in different case | 409 | 409 | PASS |
| 41 | Password too short | 400 | 400 | PASS |
| 42 | Invalid email | 400 | 400 | PASS |
| 43 | Unknown school | 404 | 404 | PASS |
| 44 | Create admin with capital letters in email | 201 | 201 | PASS |
| 45 | Login as the new school admin | 200 | 200 | PASS |
| 46 | Login with the capitalised email | 200 | 200 | PASS |
| 47 | School admin: GET /schools | 403 | 403 | PASS |
| 48 | School admin: POST /schools | 403 | 403 | PASS |
| 49 | School admin: GET /users | 403 | 403 | PASS |
| 50 | School admin: PATCH user status | 403 | 403 | PASS |
| 51 | School admin: GET /roles | 403 | 403 | PASS |
| 52 | List users | 200 | 200 | PASS |
| 53 | Search users by name | 200 | 200 | PASS |
| 54 | Filter by schoolId | 200 | 200 | PASS |
| 55 | Filter by role SCHOOL_ADMIN | 200 | 200 | PASS |
| 56 | Filter by role SUPER_ADMIN | 200 | 200 | PASS |
| 57 | Invalid role | 400 | 400 | PASS |
| 58 | Invalid schoolId | 400 | 400 | PASS |
| 59 | List roles | 200 | 200 | PASS |
| 60 | Deactivate school admin | 200 | 200 | PASS |
| 61 | Deactivated user tries to log in | 403 | 403 | PASS |
| 62 | Deactivated user tries /auth/me with old token | 200 | 200 | PASS |
| 63 | Reactivate user | 200 | 200 | PASS |
| 64 | Invalid user status | 400 | 400 | PASS |
| 65 | Status for unknown user | 404 | 404 | PASS |
| 66 | User id not a UUID | 400 | 400 | PASS |
| 67 | Deactivate school, then its admin logs in | 200 | 200 | PASS |
| 68 | Admin of inactive school logs in | 200 | 200 | PASS |
| 69 | Super admin deactivates own account | 200 | 200 | PASS |
| 70 | 22 quick requests: limit kicks in | 429 | 429 | PASS |

---

# Details

### 1. Super admin login

`POST /api/v1/auth/login` (no token)

Body: `{"email": "superadmin@school-system.local", "password": "Admin@12345"}`

Response **200** (expected 200) PASS
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...<jwt>",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...<jwt>",
  "expiresIn": 900,
  "user": {
    "id": "a639918b-e376-4384-9e48-51904d805d2f",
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

## A. Access control

### 2. GET /schools without token

`GET /api/v1/schools` (no token)

Body: `none`

Response **401** (expected 401) PASS
```json
{
  "message": "Missing bearer token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 3. GET /schools with invalid token

`GET /api/v1/schools` (Bearer token)

Body: `none`

Response **401** (expected 401) PASS
```json
{
  "message": "Invalid or expired token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 4. GET /users without token

`GET /api/v1/users` (no token)

Body: `none`

Response **401** (expected 401) PASS
```json
{
  "message": "Missing bearer token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 5. GET /roles without token

`GET /api/v1/roles` (no token)

Body: `none`

Response **401** (expected 401) PASS
```json
{
  "message": "Missing bearer token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

## B. Schools - create

### 6. Create school (all fields)

`POST /api/v1/schools` (Bearer token)

Body: `{"code": "GHS001", "name": "Green Valley High School", "email": "info@greenvalley.edu", "phone": "0194-2345678", "address": "Rajbagh, Srinagar"}`

Response **201** (expected 201) PASS
```json
{
  "id": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
  "code": "GHS001",
  "name": "Green Valley High School",
  "email": "info@greenvalley.edu",
  "phone": "0194-2345678",
  "address": "Rajbagh, Srinagar",
  "status": "active",
  "createdAt": "2026-12-20T10:22:15.668Z",
  "updatedAt": "2026-12-20T10:22:15.668Z"
}
```

### 7. Create school (only code and name)

`POST /api/v1/schools` (Bearer token)

Body: `{"code": "DPS002", "name": "Delhi Public School"}`

Response **201** (expected 201) PASS
```json
{
  "id": "b3525862-84e6-49e4-a56a-dc4648e78635",
  "code": "DPS002",
  "name": "Delhi Public School",
  "email": null,
  "phone": null,
  "address": null,
  "status": "active",
  "createdAt": "2026-12-20T10:22:15.677Z",
  "updatedAt": "2026-12-20T10:22:15.677Z"
}
```
Note: email, phone and address come back as null.

### 8. Duplicate code

`POST /api/v1/schools` (Bearer token)

Body: `{"code": "GHS001", "name": "Another"}`

Response **409** (expected 409) PASS
```json
{
  "message": "A school with this code already exists",
  "error": "Conflict",
  "statusCode": 409
}
```

### 9. Missing code

`POST /api/v1/schools` (Bearer token)

Body: `{"name": "No Code School"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "code must be shorter than or equal to 50 characters",
    "code must be longer than or equal to 2 characters",
    "code must be a string"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 10. Name too short

`POST /api/v1/schools` (Bearer token)

Body: `{"code": "XX1", "name": "A"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "name must be longer than or equal to 2 characters"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 11. Invalid email

`POST /api/v1/schools` (Bearer token)

Body: `{"code": "XX2", "name": "Test School", "email": "nope"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "email must be an email"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 12. Code longer than 50 characters

`POST /api/v1/schools` (Bearer token)

Body: `{"code": "CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC", "name": "Test School"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "code must be shorter than or equal to 50 characters"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 13. Unknown extra field

`POST /api/v1/schools` (Bearer token)

Body: `{"code": "XX3", "name": "Test School", "status": "active"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "property status should not exist"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```
Note: Status cannot be set on create (forbidNonWhitelisted).

### 14. Empty body

`POST /api/v1/schools` (Bearer token)

Body: `{}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "code must be shorter than or equal to 50 characters",
    "code must be longer than or equal to 2 characters",
    "code must be a string",
    "... (3 more)"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

## C. Schools - list

### 15. List all

`GET /api/v1/schools` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "b3525862-84e6-49e4-a56a-dc4648e78635",
      "code": "DPS002",
      "name": "Delhi Public School",
      "email": null,
      "phone": null,
      "address": null,
      "status": "active",
      "createdAt": "2026-12-20T10:22:15.677Z",
      "updatedAt": "2026-12-20T10:22:15.677Z"
    },
    {
      "id": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
      "code": "GHS001",
      "name": "Green Valley High School",
      "email": "info@greenvalley.edu",
      "phone": "0194-2345678",
      "address": "Rajbagh, Srinagar",
      "status": "active",
      "createdAt": "2026-12-20T10:22:15.668Z",
      "updatedAt": "2026-12-20T10:22:15.668Z"
    }
  ],
  "total": 2,
  "page": 1,
  "limit": 20
}
```

### 16. Search by name

`GET /api/v1/schools?search=green` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
      "code": "GHS001",
      "name": "Green Valley High School",
      "email": "info@greenvalley.edu",
      "phone": "0194-2345678",
      "address": "Rajbagh, Srinagar",
      "status": "active",
      "createdAt": "2026-12-20T10:22:15.668Z",
      "updatedAt": "2026-12-20T10:22:15.668Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```

### 17. Search by code

`GET /api/v1/schools?search=dps` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "b3525862-84e6-49e4-a56a-dc4648e78635",
      "code": "DPS002",
      "name": "Delhi Public School",
      "email": null,
      "phone": null,
      "address": null,
      "status": "active",
      "createdAt": "2026-12-20T10:22:15.677Z",
      "updatedAt": "2026-12-20T10:22:15.677Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```

### 18. Search with no match

`GET /api/v1/schools?search=zzzz` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [],
  "total": 0,
  "page": 1,
  "limit": 20
}
```

### 19. Pagination page=2 limit=1

`GET /api/v1/schools?page=2&limit=1` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
      "code": "GHS001",
      "name": "Green Valley High School",
      "email": "info@greenvalley.edu",
      "phone": "0194-2345678",
      "address": "Rajbagh, Srinagar",
      "status": "active",
      "createdAt": "2026-12-20T10:22:15.668Z",
      "updatedAt": "2026-12-20T10:22:15.668Z"
    }
  ],
  "total": 2,
  "page": 2,
  "limit": 1
}
```

### 20. Filter status=active

`GET /api/v1/schools?status=active` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "b3525862-84e6-49e4-a56a-dc4648e78635",
      "code": "DPS002",
      "name": "Delhi Public School",
      "email": null,
      "phone": null,
      "address": null,
      "status": "active",
      "createdAt": "2026-12-20T10:22:15.677Z",
      "updatedAt": "2026-12-20T10:22:15.677Z"
    },
    {
      "id": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
      "code": "GHS001",
      "name": "Green Valley High School",
      "email": "info@greenvalley.edu",
      "phone": "0194-2345678",
      "address": "Rajbagh, Srinagar",
      "status": "active",
      "createdAt": "2026-12-20T10:22:15.668Z",
      "updatedAt": "2026-12-20T10:22:15.668Z"
    }
  ],
  "total": 2,
  "page": 1,
  "limit": 20
}
```

### 21. Invalid status

`GET /api/v1/schools?status=banana` (Bearer token)

Body: `none`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "status must be one of the following values: active, inactive"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 22. limit=101 (max is 100)

`GET /api/v1/schools?limit=101` (Bearer token)

Body: `none`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "limit must not be greater than 100"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 23. page=0

`GET /api/v1/schools?page=0` (Bearer token)

Body: `none`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "page must not be less than 1"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 24. page=abc

`GET /api/v1/schools?page=abc` (Bearer token)

Body: `none`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "page must not be less than 1",
    "page must be an integer number"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

## C2. Schools - get one

### 25. Get one

`GET /api/v1/schools/05d5638d-44a5-42d4-b878-d9334e1e2e90` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "id": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
  "code": "GHS001",
  "name": "Green Valley High School",
  "email": "info@greenvalley.edu",
  "phone": "0194-2345678",
  "address": "Rajbagh, Srinagar",
  "status": "active",
  "createdAt": "2026-12-20T10:22:15.668Z",
  "updatedAt": "2026-12-20T10:22:15.668Z"
}
```

### 26. Not a UUID

`GET /api/v1/schools/123` (Bearer token)

Body: `none`

Response **400** (expected 400) PASS
```json
{
  "message": "Validation failed (uuid is expected)",
  "error": "Bad Request",
  "statusCode": 400
}
```

### 27. Unknown UUID

`GET /api/v1/schools/00000000-0000-4000-8000-000000000000` (Bearer token)

Body: `none`

Response **404** (expected 404) PASS
```json
{
  "message": "School not found",
  "error": "Not Found",
  "statusCode": 404
}
```

## D. Schools - update and status

### 28. Update name and address

`PATCH /api/v1/schools/05d5638d-44a5-42d4-b878-d9334e1e2e90` (Bearer token)

Body: `{"name": "Green Valley Public School", "address": "Lal Chowk, Srinagar"}`

Response **200** (expected 200) PASS
```json
{
  "id": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
  "code": "GHS001",
  "name": "Green Valley Public School",
  "email": "info@greenvalley.edu",
  "phone": "0194-2345678",
  "address": "Lal Chowk, Srinagar",
  "status": "active",
  "createdAt": "2026-12-20T10:22:15.668Z",
  "updatedAt": "2026-12-20T10:23:16.554Z"
}
```

### 29. Update with empty body (no change)

`PATCH /api/v1/schools/05d5638d-44a5-42d4-b878-d9334e1e2e90` (Bearer token)

Body: `{}`

Response **200** (expected 200) PASS
```json
{
  "id": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
  "code": "GHS001",
  "name": "Green Valley Public School",
  "email": "info@greenvalley.edu",
  "phone": "0194-2345678",
  "address": "Lal Chowk, Srinagar",
  "status": "active",
  "createdAt": "2026-12-20T10:22:15.668Z",
  "updatedAt": "2026-12-20T10:23:16.554Z"
}
```

### 30. Update with invalid email

`PATCH /api/v1/schools/05d5638d-44a5-42d4-b878-d9334e1e2e90` (Bearer token)

Body: `{"email": "bad"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "email must be an email"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 31. Update unknown school

`PATCH /api/v1/schools/00000000-0000-4000-8000-000000000000` (Bearer token)

Body: `{"name": "Ghost School"}`

Response **404** (expected 404) PASS
```json
{
  "message": "School not found",
  "error": "Not Found",
  "statusCode": 404
}
```

### 32. Try to change code via PATCH

`PATCH /api/v1/schools/05d5638d-44a5-42d4-b878-d9334e1e2e90` (Bearer token)

Body: `{"code": "NEWCODE"}`

Response **200** (expected 200) PASS
```json
{
  "id": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
  "code": "GHS001",
  "name": "Green Valley Public School",
  "email": "info@greenvalley.edu",
  "phone": "0194-2345678",
  "address": "Lal Chowk, Srinagar",
  "status": "active",
  "createdAt": "2026-12-20T10:22:15.668Z",
  "updatedAt": "2026-12-20T10:23:16.554Z"
}
```
Note: Accepted but ignored: the service never copies code. The response shows the code unchanged.

### 33. Deactivate school

`PATCH /api/v1/schools/b3525862-84e6-49e4-a56a-dc4648e78635/status` (Bearer token)

Body: `{"status": "inactive"}`

Response **200** (expected 200) PASS
```json
{
  "id": "b3525862-84e6-49e4-a56a-dc4648e78635",
  "code": "DPS002",
  "name": "Delhi Public School",
  "email": null,
  "phone": null,
  "address": null,
  "status": "inactive",
  "createdAt": "2026-12-20T10:22:15.677Z",
  "updatedAt": "2026-12-20T10:23:16.569Z"
}
```

### 34. Filter status=inactive

`GET /api/v1/schools?status=inactive` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "b3525862-84e6-49e4-a56a-dc4648e78635",
      "code": "DPS002",
      "name": "Delhi Public School",
      "email": null,
      "phone": null,
      "address": null,
      "status": "inactive",
      "createdAt": "2026-12-20T10:22:15.677Z",
      "updatedAt": "2026-12-20T10:23:16.569Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```

### 35. Invalid status value

`PATCH /api/v1/schools/b3525862-84e6-49e4-a56a-dc4648e78635/status` (Bearer token)

Body: `{"status": "deleted"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "status must be one of the following values: active, inactive"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 36. Status on unknown school

`PATCH /api/v1/schools/00000000-0000-4000-8000-000000000000/status` (Bearer token)

Body: `{"status": "active"}`

Response **404** (expected 404) PASS
```json
{
  "message": "School not found",
  "error": "Not Found",
  "statusCode": 404
}
```

### 37. Reactivate school

`PATCH /api/v1/schools/b3525862-84e6-49e4-a56a-dc4648e78635/status` (Bearer token)

Body: `{"status": "active"}`

Response **200** (expected 200) PASS
```json
{
  "id": "b3525862-84e6-49e4-a56a-dc4648e78635",
  "code": "DPS002",
  "name": "Delhi Public School",
  "email": null,
  "phone": null,
  "address": null,
  "status": "active",
  "createdAt": "2026-12-20T10:22:15.677Z",
  "updatedAt": "2026-12-20T10:24:17.532Z"
}
```

## E. School admin account

### 38. Create school admin

`POST /api/v1/schools/05d5638d-44a5-42d4-b878-d9334e1e2e90/admin` (Bearer token)

Body: `{"email": "admin@greenvalley.edu", "fullName": "Ayesha Khan", "password": "School@1234", "phone": "9876543210"}`

Response **201** (expected 201) PASS
```json
{
  "id": "e1c69932-2912-4ed8-a203-80d96ac1c34e",
  "email": "admin@greenvalley.edu",
  "fullName": "Ayesha Khan",
  "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
  "roles": [
    "SCHOOL_ADMIN"
  ],
  "mustChangePassword": true
}
```
Note: mustChangePassword is true.

### 39. Duplicate admin email

`POST /api/v1/schools/05d5638d-44a5-42d4-b878-d9334e1e2e90/admin` (Bearer token)

Body: `{"email": "admin@greenvalley.edu", "fullName": "Other", "password": "School@1234"}`

Response **409** (expected 409) PASS
```json
{
  "message": "A user with this email already exists",
  "error": "Conflict",
  "statusCode": 409
}
```

### 40. Duplicate email in different case

`POST /api/v1/schools/b3525862-84e6-49e4-a56a-dc4648e78635/admin` (Bearer token)

Body: `{"email": "ADMIN@GreenValley.edu", "fullName": "Other", "password": "School@1234"}`

Response **409** (expected 409) PASS
```json
{
  "message": "A user with this email already exists",
  "error": "Conflict",
  "statusCode": 409
}
```
Note: Fixed by me: emails are now lower-cased before the duplicate check.

### 41. Password too short

`POST /api/v1/schools/b3525862-84e6-49e4-a56a-dc4648e78635/admin` (Bearer token)

Body: `{"email": "a2@dps.edu", "fullName": "DPS Admin", "password": "short"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "password must be longer than or equal to 8 characters"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 42. Invalid email

`POST /api/v1/schools/b3525862-84e6-49e4-a56a-dc4648e78635/admin` (Bearer token)

Body: `{"email": "bad", "fullName": "DPS Admin", "password": "School@1234"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "email must be an email"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 43. Unknown school

`POST /api/v1/schools/00000000-0000-4000-8000-000000000000/admin` (Bearer token)

Body: `{"email": "x@y.com", "fullName": "No School", "password": "School@1234"}`

Response **404** (expected 404) PASS
```json
{
  "message": "School not found",
  "error": "Not Found",
  "statusCode": 404
}
```

### 44. Create admin with capital letters in email

`POST /api/v1/schools/b3525862-84e6-49e4-a56a-dc4648e78635/admin` (Bearer token)

Body: `{"email": "Principal@DPS.edu", "fullName": "DPS Admin", "password": "School@1234"}`

Response **201** (expected 201) PASS
```json
{
  "id": "a2c254f9-88de-4875-b0aa-be6af3aff213",
  "email": "principal@dps.edu",
  "fullName": "DPS Admin",
  "schoolId": "b3525862-84e6-49e4-a56a-dc4648e78635",
  "roles": [
    "SCHOOL_ADMIN"
  ],
  "mustChangePassword": true
}
```
Note: Stored lower-case.

### 45. Login as the new school admin

`POST /api/v1/auth/login` (no token)

Body: `{"email": "admin@greenvalley.edu", "password": "School@1234"}`

Response **200** (expected 200) PASS
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...<jwt>",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...<jwt>",
  "expiresIn": 900,
  "user": {
    "id": "e1c69932-2912-4ed8-a203-80d96ac1c34e",
    "email": "admin@greenvalley.edu",
    "fullName": "Ayesha Khan",
    "roles": [
      "SCHOOL_ADMIN"
    ],
    "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
    "mustChangePassword": true
  }
}
```

### 46. Login with the capitalised email

`POST /api/v1/auth/login` (no token)

Body: `{"email": "Principal@DPS.edu", "password": "School@1234"}`

Response **200** (expected 200) PASS
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...<jwt>",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...<jwt>",
  "expiresIn": 900,
  "user": {
    "id": "a2c254f9-88de-4875-b0aa-be6af3aff213",
    "email": "principal@dps.edu",
    "fullName": "DPS Admin",
    "roles": [
      "SCHOOL_ADMIN"
    ],
    "schoolId": "b3525862-84e6-49e4-a56a-dc4648e78635",
    "mustChangePassword": true
  }
}
```
Note: Works only because of my email fix.

### 47. School admin: GET /schools

`GET /api/v1/schools` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 48. School admin: POST /schools

`POST /api/v1/schools` (Bearer token)

Body: `{"code": "HAC1", "name": "Hack School"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 49. School admin: GET /users

`GET /api/v1/users` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 50. School admin: PATCH user status

`PATCH /api/v1/users/a639918b-e376-4384-9e48-51904d805d2f/status` (Bearer token)

Body: `{"status": "inactive"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 51. School admin: GET /roles

`GET /api/v1/roles` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

## F. Users and roles

### 52. List users

`GET /api/v1/users` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "a2c254f9-88de-4875-b0aa-be6af3aff213",
      "email": "principal@dps.edu",
      "fullName": "DPS Admin",
      "schoolId": "b3525862-84e6-49e4-a56a-dc4648e78635",
      "roles": [
        "SCHOOL_ADMIN"
      ],
      "status": "active"
    },
    {
      "id": "e1c69932-2912-4ed8-a203-80d96ac1c34e",
      "email": "admin@greenvalley.edu",
      "fullName": "Ayesha Khan",
      "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
      "roles": [
        "SCHOOL_ADMIN"
      ],
      "status": "active"
    },
    {
      "id": "a639918b-e376-4384-9e48-51904d805d2f",
      "email": "superadmin@school-system.local",
      "fullName": "Super Admin",
      "schoolId": null,
      "roles": [
        "SUPER_ADMIN"
      ],
      "status": "active"
    }
  ],
  "total": 3,
  "page": 1,
  "limit": 20
}
```

### 53. Search users by name

`GET /api/v1/users?search=ayesha` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "e1c69932-2912-4ed8-a203-80d96ac1c34e",
      "email": "admin@greenvalley.edu",
      "fullName": "Ayesha Khan",
      "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
      "roles": [
        "SCHOOL_ADMIN"
      ],
      "status": "active"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```

### 54. Filter by schoolId

`GET /api/v1/users?schoolId=05d5638d-44a5-42d4-b878-d9334e1e2e90` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "e1c69932-2912-4ed8-a203-80d96ac1c34e",
      "email": "admin@greenvalley.edu",
      "fullName": "Ayesha Khan",
      "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
      "roles": [
        "SCHOOL_ADMIN"
      ],
      "status": "active"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```

### 55. Filter by role SCHOOL_ADMIN

`GET /api/v1/users?role=SCHOOL_ADMIN` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "a2c254f9-88de-4875-b0aa-be6af3aff213",
      "email": "principal@dps.edu",
      "fullName": "DPS Admin",
      "schoolId": "b3525862-84e6-49e4-a56a-dc4648e78635",
      "roles": [
        "SCHOOL_ADMIN"
      ],
      "status": "active"
    },
    {
      "id": "e1c69932-2912-4ed8-a203-80d96ac1c34e",
      "email": "admin@greenvalley.edu",
      "fullName": "Ayesha Khan",
      "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
      "roles": [
        "SCHOOL_ADMIN"
      ],
      "status": "active"
    }
  ],
  "total": 2,
  "page": 1,
  "limit": 20
}
```

### 56. Filter by role SUPER_ADMIN

`GET /api/v1/users?role=SUPER_ADMIN` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "a639918b-e376-4384-9e48-51904d805d2f",
      "email": "superadmin@school-system.local",
      "fullName": "Super Admin",
      "schoolId": null,
      "roles": [
        "SUPER_ADMIN"
      ],
      "status": "active"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```

### 57. Invalid role

`GET /api/v1/users?role=KING` (Bearer token)

Body: `none`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "role must be one of the following values: SUPER_ADMIN, SCHOOL_ADMIN, PRINCIPAL, HOD, TEACHER, PARENT, STUDENT"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 58. Invalid schoolId

`GET /api/v1/users?schoolId=abc` (Bearer token)

Body: `none`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "schoolId must be a UUID"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 59. List roles

`GET /api/v1/roles` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
[
  {
    "id": "cd33bb39-ef79-4cb4-94df-3e35d0a839ec",
    "name": "HOD",
    "schoolId": "b3525862-84e6-49e4-a56a-dc4648e78635"
  },
  {
    "id": "0814f5a3-6d46-4c90-8e8a-7d17b9b5e0d1",
    "name": "HOD",
    "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90"
  },
  {
    "id": "b188ecbd-ad51-4771-ae18-73a6b2957532",
    "name": "PARENT",
    "schoolId": "b3525862-84e6-49e4-a56a-dc4648e78635"
  },
  "... (10 more)"
]
```

### 60. Deactivate school admin

`PATCH /api/v1/users/e1c69932-2912-4ed8-a203-80d96ac1c34e/status` (Bearer token)

Body: `{"status": "inactive"}`

Response **200** (expected 200) PASS
```json
{
  "id": "e1c69932-2912-4ed8-a203-80d96ac1c34e",
  "email": "admin@greenvalley.edu",
  "fullName": "Ayesha Khan",
  "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
  "roles": [
    "SCHOOL_ADMIN"
  ],
  "status": "inactive"
}
```

### 61. Deactivated user tries to log in

`POST /api/v1/auth/login` (no token)

Body: `{"email": "admin@greenvalley.edu", "password": "School@1234"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Account is inactive",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 62. Deactivated user tries /auth/me with old token

`GET /api/v1/auth/me` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "id": "e1c69932-2912-4ed8-a203-80d96ac1c34e",
  "email": "admin@greenvalley.edu",
  "fullName": "Ayesha Khan",
  "roles": [
    "SCHOOL_ADMIN"
  ],
  "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
  "mustChangePassword": true
}
```
Note: KNOWN GAP: the access token stays valid until it expires (15 min).

### 63. Reactivate user

`PATCH /api/v1/users/e1c69932-2912-4ed8-a203-80d96ac1c34e/status` (Bearer token)

Body: `{"status": "active"}`

Response **200** (expected 200) PASS
```json
{
  "id": "e1c69932-2912-4ed8-a203-80d96ac1c34e",
  "email": "admin@greenvalley.edu",
  "fullName": "Ayesha Khan",
  "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
  "roles": [
    "SCHOOL_ADMIN"
  ],
  "status": "active"
}
```

### 64. Invalid user status

`PATCH /api/v1/users/e1c69932-2912-4ed8-a203-80d96ac1c34e/status` (Bearer token)

Body: `{"status": "banned"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "status must be one of the following values: active, inactive"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 65. Status for unknown user

`PATCH /api/v1/users/00000000-0000-4000-8000-000000000000/status` (Bearer token)

Body: `{"status": "active"}`

Response **404** (expected 404) PASS
```json
{
  "message": "User not found",
  "error": "Not Found",
  "statusCode": 404
}
```

### 66. User id not a UUID

`PATCH /api/v1/users/xyz/status` (Bearer token)

Body: `{"status": "active"}`

Response **400** (expected 400) PASS
```json
{
  "message": "Validation failed (uuid is expected)",
  "error": "Bad Request",
  "statusCode": 400
}
```

## G. Edge cases

### 67. Deactivate school, then its admin logs in

`PATCH /api/v1/schools/05d5638d-44a5-42d4-b878-d9334e1e2e90/status` (Bearer token)

Body: `{"status": "inactive"}`

Response **200** (expected 200) PASS
```json
{
  "id": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
  "code": "GHS001",
  "name": "Green Valley Public School",
  "email": "info@greenvalley.edu",
  "phone": "0194-2345678",
  "address": "Lal Chowk, Srinagar",
  "status": "inactive",
  "createdAt": "2026-12-20T10:22:15.668Z",
  "updatedAt": "2026-12-20T10:25:18.677Z"
}
```

### 68. Admin of inactive school logs in

`POST /api/v1/auth/login` (no token)

Body: `{"email": "admin@greenvalley.edu", "password": "School@1234"}`

Response **200** (expected 200) PASS
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...<jwt>",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...<jwt>",
  "expiresIn": 900,
  "user": {
    "id": "e1c69932-2912-4ed8-a203-80d96ac1c34e",
    "email": "admin@greenvalley.edu",
    "fullName": "Ayesha Khan",
    "roles": [
      "SCHOOL_ADMIN"
    ],
    "schoolId": "05d5638d-44a5-42d4-b878-d9334e1e2e90",
    "mustChangePassword": true
  }
}
```
Note: KNOWN GAP: login does not check school status.

### 69. Super admin deactivates own account

`PATCH /api/v1/users/a639918b-e376-4384-9e48-51904d805d2f/status` (Bearer token)

Body: `{"status": "inactive"}`

Response **200** (expected 200) PASS
```json
{
  "id": "a639918b-e376-4384-9e48-51904d805d2f",
  "email": "superadmin@school-system.local",
  "fullName": "Super Admin",
  "schoolId": null,
  "roles": [
    "SUPER_ADMIN"
  ],
  "status": "inactive"
}
```
Note: KNOWN GAP: nothing stops a super admin from locking themselves out. Re-activated in the database for the rest of the test.

## H. Rate limit (added by Shezan: 20 requests per minute)

### 70. 22 requests in a row to GET /roles

Status codes: `[200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 429, 429]`

The first 20 pass, then **429 Too Many Requests** (expected 429) PASS

---

# Change I made to the code in SCHOOLS-MODULE.md

**`schools/dto/create-school-admin.dto.ts`**: added the same lower-case/trim transform that `LoginDto` has. Without it, an admin created as `Principal@DPS.edu` was saved with capitals, and could never log in (login lower-cases the email before looking it up). It also made the duplicate-email check case sensitive. Tests 40, 44 and 46 cover this.

Everything else from SCHOOLS-MODULE.md ran unchanged. Nothing else was needed to make it compile or start.

# Issues found, not fixed (decide with Shezan)

| # | Issue | Test | Why it matters |
|---|---|---|---|
| 1 | **A deactivated school does not block its users.** The school admin of an inactive school can still log in. | 68 | "Deactivate school" does nothing in practice. Login should check `school.status`. |
| 2 | **A super admin can deactivate their own account.** | 69 | They lock themselves out, and there is no other way back in except the database. Block `id === current user`. |
| 3 | **A deactivated user's access token keeps working** until it expires (15 min). | 62 | Deactivation is not immediate. Check user status in `JwtAuthGuard`, or accept the 15 minutes. |
| 4 | **`PATCH /schools/:id` accepts `code` but ignores it** (returns 200, code unchanged). | 32 | Confusing for the frontend. Either allow changing the code or reject the field (`OmitType(CreateSchoolDto, ['code'])`). |
| 5 | **PATCH cannot clear `email`, `phone` or `address`** (sending `null` fails validation). | - | No way to remove a wrong phone number. |
| 6 | **`GET /users?role=X` only returns role X** in each user's `roles` list, because the filter is on the joined table. A user with 2 roles shows 1. | 55 | Wrong data on the users screen when filtering. |
| 7 | **Status values:** `SchoolStatus` and `UserStatus` only have active/inactive, but the UI spec also lists "pending". | - | Check with Shezan whether "pending" is needed. |
| 8 | **`GET /roles` returns every school's roles** (6 per school, plus the global one). | 59 | The list grows with each school and cannot be filtered by school. |

Rate limit: Shezan's limit of 20 requests per minute works (test 70: request 21 and 22 get 429). It also means any test run over 20 calls needs pauses, as mine did.

How I tested: latest `main` (commit 70fcc77) plus the 17 files from SCHOOLS-MODULE.md, a real PostgreSQL 16 database, the compiled API, and an HTTP call for every case in the table.
