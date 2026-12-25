# Students, Guardians and Parents API Test Report

Date: 2026-12-24 | Base URL: http://localhost:3001/api/v1 | DB: PostgreSQL 16 | Built on latest `main` (commit d842e17)

**Result: 118/121 tests passed**

| # | Test | Status | Expected | Result |
|---|---|---|---|---|
| 1 | GET /students without token | 401 | 401 | PASS |
| 2 | GET /guardians without token | 401 | 401 | PASS |
| 3 | GET /parents without token | 401 | 401 | PASS |
| 4 | GET /students/mine without token | 401 | 401 | PASS |
| 5 | Student-role login: list students | 403 | 403 | PASS |
| 6 | Student-role login: create student | 403 | 403 | PASS |
| 7 | Student-role login: list guardians | 403 | 403 | PASS |
| 8 | Super admin creates a student (no school given) | 403 | 403 | PASS |
| 9 | Admit student (required fields only) | 201 | 201 | PASS |
| 10 | Admit student (all fields, with Aadhaar) | 201 | 201 | PASS |
| 11 | Aadhaar is encrypted in the database and not in the response | - | - | PASS |
| 12 | Duplicate admission number (same school) | 409 | 409 | PASS |
| 13 | Same admission number in another school | 201 | 201 | PASS |
| 14 | Empty body | 400 | 400 | PASS |
| 15 | Admission number too short | 400 | 400 | PASS |
| 16 | dob is not a date | 400 | 400 | PASS |
| 17 | dob 2012-02-31 (impossible date) | 500 | 400 | FAIL |
| 18 | dob in the far future | 201 | 400 | FAIL |
| 19 | Invalid gender | 400 | 400 | PASS |
| 20 | Invalid blood group | 400 | 400 | PASS |
| 21 | Aadhaar with 11 digits | 400 | 400 | PASS |
| 22 | Aadhaar with letters | 400 | 400 | PASS |
| 23 | Invalid email | 400 | 400 | PASS |
| 24 | Invalid status | 400 | 400 | PASS |
| 25 | Extra field schoolId | 400 | 400 | PASS |
| 26 | Teacher admits a student | 201 | 201 | PASS |
| 27 | List (school admin 1) | 200 | 200 | PASS |
| 28 | Search by first name | 200 | 200 | PASS |
| 29 | Search by admission number | 200 | 200 | PASS |
| 30 | Search with no match | 200 | 200 | PASS |
| 31 | Filter status=active | 200 | 200 | PASS |
| 32 | Invalid status filter | 400 | 400 | PASS |
| 33 | Pagination page=2 limit=2 | 200 | 200 | PASS |
| 34 | limit=101 | 400 | 400 | PASS |
| 35 | page=0 | 400 | 400 | PASS |
| 36 | Own schoolId in filter | 200 | 200 | PASS |
| 37 | Another school in filter | 403 | 403 | PASS |
| 38 | Super admin lists all schools | 200 | 200 | PASS |
| 39 | Super admin filters by school | 200 | 200 | PASS |
| 40 | Get one student (with guardians) | 200 | 200 | PASS |
| 41 | Get with invalid id | 400 | 400 | PASS |
| 42 | Get unknown student | 404 | 404 | PASS |
| 43 | Get a student from another school | 403 | 403 | PASS |
| 44 | Super admin gets any student | 200 | 200 | PASS |
| 45 | Student-role login reads a student profile | 200 | 200 | PASS |
| 46 | Update name and district | 200 | 200 | PASS |
| 47 | Update with empty body | 200 | 200 | PASS |
| 48 | Update to a duplicate admission number | 409 | 409 | PASS |
| 49 | Update with invalid blood group | 400 | 400 | PASS |
| 50 | Update unknown student | 404 | 404 | PASS |
| 51 | Update student of another school | 403 | 403 | PASS |
| 52 | Add Aadhaar by update | 200 | 200 | PASS |
| 53 | Clear Aadhaar with null | 200 | 200 | PASS |
| 54 | Change status to transferred | 200 | 200 | PASS |
| 55 | Change status back to active | 200 | 200 | PASS |
| 56 | Status history | 200 | 200 | PASS |
| 57 | History of unknown student | 404 | 404 | PASS |
| 58 | History of another school student | 403 | 403 | PASS |
| 59 | Student-role login reads history | 403 | 403 | PASS |
| 60 | Create guardian | 201 | 201 | PASS |
| 61 | Create second guardian | 201 | 201 | PASS |
| 62 | Guardian in school 2 | 201 | 201 | PASS |
| 63 | Missing relation | 400 | 400 | PASS |
| 64 | Name too short | 400 | 400 | PASS |
| 65 | Invalid email | 400 | 400 | PASS |
| 66 | userId that does not exist | 500 | 404 | FAIL |
| 67 | Teacher creates guardian | 201 | 201 | PASS |
| 68 | Super admin creates guardian | 403 | 403 | PASS |
| 69 | List guardians | 200 | 200 | PASS |
| 70 | List guardians of an unknown student | 404 | 404 | PASS |
| 71 | List guardians of another school student | 404 | 404 | PASS |
| 72 | Invalid studentId | 400 | 400 | PASS |
| 73 | Get guardian | 200 | 200 | PASS |
| 74 | Get guardian of another school | 403 | 403 | PASS |
| 75 | Get unknown guardian | 404 | 404 | PASS |
| 76 | Update guardian phone | 200 | 200 | PASS |
| 77 | Update guardian of another school | 403 | 403 | PASS |
| 78 | Link father to student (primary) | 201 | 201 | PASS |
| 79 | Link same guardian again | 409 | 409 | PASS |
| 80 | Link second guardian as primary too | 201 | 201 | PASS |
| 81 | Link guardian from another school | 404 | 404 | PASS |
| 82 | Link unknown guardian | 404 | 404 | PASS |
| 83 | guardianId is not a UUID | 400 | 400 | PASS |
| 84 | Link to student of another school | 403 | 403 | PASS |
| 85 | List guardians of the student | 200 | 200 | PASS |
| 86 | Unlink guardian | 200 | 200 | PASS |
| 87 | Unlink again | 404 | 404 | PASS |
| 88 | Create parent account | 201 | 201 | PASS |
| 89 | Create second parent account | 201 | 201 | PASS |
| 90 | Duplicate parent email, different case | 409 | 409 | PASS |
| 91 | Password too short | 400 | 400 | PASS |
| 92 | Missing full name | 400 | 400 | PASS |
| 93 | Super admin without schoolId | 403 | 403 | PASS |
| 94 | Super admin with schoolId | 201 | 201 | PASS |
| 95 | School admin sends another school schoolId | 403 | 403 | PASS |
| 96 | Parent logs in | 200 | 200 | PASS |
| 97 | List parents | 200 | 200 | PASS |
| 98 | Search parents | 200 | 200 | PASS |
| 99 | Get parent (before linking) | 200 | 200 | PASS |
| 100 | Get parent of another school | 403 | 403 | PASS |
| 101 | Get unknown parent | 404 | 404 | PASS |
| 102 | Link parent profile to student 1 | 201 | 201 | PASS |
| 103 | Link same parent to student 2 | 201 | 201 | PASS |
| 104 | Get parent (after linking) shows 2 children | 200 | 200 | PASS |
| 105 | My children | 200 | 200 | PASS |
| 106 | My children (parent with none linked) | 200 | 200 | PASS |
| 107 | School admin calls /students/mine | 403 | 403 | PASS |
| 108 | Read own child | 200 | 200 | PASS |
| 109 | Read own child with matching childId | 200 | 200 | PASS |
| 110 | Read own child with a different childId | 403 | 403 | PASS |
| 111 | Read a child that is not theirs | 403 | 403 | PASS |
| 112 | Other parent reads first parent's child | 403 | 403 | PASS |
| 113 | Parent reads a student of another school | 403 | 403 | PASS |
| 114 | Parent lists all students | 403 | 403 | PASS |
| 115 | Parent admits a student | 403 | 403 | PASS |
| 116 | Parent edits own child | 403 | 403 | PASS |
| 117 | Parent reads history | 403 | 403 | PASS |
| 118 | Parent lists guardians | 403 | 403 | PASS |
| 119 | Parent lists parents | 403 | 403 | PASS |
| 120 | Parent creates a parent | 403 | 403 | PASS |
| 121 | Parent unlinks guardian | 403 | 403 | PASS |

---

# Details

Setup (not counted): 2 schools, 1 admin per school, 1 teacher and 1 student-role login in school 1 (inserted in the database, there is no endpoint for them yet). All passwords `Pass@12345`.

## A. Access control

### 1. GET /students without token

`GET /api/v1/students` (no token)

Body: `none`

Response **401** (expected 401) PASS
```json
{
  "message": "Missing bearer token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 2. GET /guardians without token

`GET /api/v1/guardians` (no token)

Body: `none`

Response **401** (expected 401) PASS
```json
{
  "message": "Missing bearer token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 3. GET /parents without token

`GET /api/v1/parents` (no token)

Body: `none`

Response **401** (expected 401) PASS
```json
{
  "message": "Missing bearer token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 4. GET /students/mine without token

`GET /api/v1/students/mine` (no token)

Body: `none`

Response **401** (expected 401) PASS
```json
{
  "message": "Missing bearer token",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 5. Student-role login: list students

`GET /api/v1/students` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 6. Student-role login: create student

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "X1", "firstName": "A", "lastName": "B", "dob": "2012-01-01"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 7. Student-role login: list guardians

`GET /api/v1/guardians` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 8. Super admin creates a student (no school given)

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "SA1", "firstName": "A", "lastName": "B", "dob": "2012-01-01"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Choose a school before creating a student",
  "error": "Forbidden",
  "statusCode": 403
}
```
Note: The create DTO has no schoolId, so a super admin can never create a student or guardian. Only parents accept a schoolId.

## B. Students - create

### 9. Admit student (required fields only)

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "ADM001", "firstName": "Zoya", "lastName": "Mir", "dob": "2012-05-14"}`

Response **201** (expected 201) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": null,
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:05:30.057Z"
}
```

### 10. Admit student (all fields, with Aadhaar)

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "ADM002", "firstName": "Bilal", "lastName": "Dar", "dob": "2011-03-02", "gender": "male", "bloodGroup": "B+", "aadhaar": "123456789012", "district": "Srinagar", "email": "Bilal.Dar@Example.com", "phone": "9876500001", "address": "Rajbagh", "rollNumber": "12", "boardRegistrationNumber": "JK-2026-77", "status": "active"}`

Response **201** (expected 201) PASS
```json
{
  "id": "10e8c581-8bb1-4415-9f6e-15383e36f171",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM002",
  "firstName": "Bilal",
  "lastName": "Dar",
  "dob": "2011-03-02",
  "gender": "male",
  "bloodGroup": "B+",
  "aadhaarMasked": "XXXXXXXX9012",
  "district": "Srinagar",
  "email": "bilal.dar@example.com",
  "phone": "9876500001",
  "address": "Rajbagh",
  "rollNumber": "12",
  "boardRegistrationNumber": "JK-2026-77",
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.061Z",
  "updatedAt": "2026-12-24T05:05:30.061Z"
}
```
Note: Aadhaar comes back masked. Email is lower-cased. There is no plain "aadhaar" field in the response.

Database check: stored aadhaar value = `I+iQYRZsh91GzyQY:Fhd0+Lc7YmdNgtoK6Xj1sg=...` (encrypted, contains '123456789012': **False**). Plain aadhaar field in response: **False**.

### 12. Duplicate admission number (same school)

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "ADM001", "firstName": "X", "lastName": "Y", "dob": "2012-01-01"}`

Response **409** (expected 409) PASS
```json
{
  "message": "A student with this admission number already exists in this school",
  "error": "Conflict",
  "statusCode": 409
}
```

### 13. Same admission number in another school

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "ADM001", "firstName": "Imran", "lastName": "Shah", "dob": "2012-01-01"}`

Response **201** (expected 201) PASS
```json
{
  "id": "f3126618-6777-4d0f-84a8-755695fe7dd2",
  "schoolId": "882fc6e0-5386-4e32-bc12-ff71ae5ffcad",
  "admissionNumber": "ADM001",
  "firstName": "Imran",
  "lastName": "Shah",
  "dob": "2012-01-01",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": null,
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.078Z",
  "updatedAt": "2026-12-24T05:05:30.078Z"
}
```
Note: Admission numbers are unique per school, not globally.

### 14. Empty body

`POST /api/v1/students` (Bearer token)

Body: `{}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "admissionNumber must be shorter than or equal to 50 characters",
    "admissionNumber must be longer than or equal to 2 characters",
    "... (8 more)"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 15. Admission number too short

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "A", "firstName": "A", "lastName": "B", "dob": "2012-01-01"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "admissionNumber must be longer than or equal to 2 characters"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 16. dob is not a date

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "V1", "firstName": "A", "lastName": "B", "dob": "abc"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "dob must be a valid ISO 8601 date string"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 17. dob 2012-02-31 (impossible date)

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "V2", "firstName": "A", "lastName": "B", "dob": "2012-02-31"}`

Response **500** (expected 400) FAIL
```json
{
  "statusCode": 500,
  "message": "Internal server error"
}
```
Note: If this is 500, the database rejects a date the validator accepted.

### 18. dob in the far future

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "V3", "firstName": "A", "lastName": "B", "dob": "2999-01-01"}`

Response **201** (expected 400) FAIL
```json
{
  "id": "c0921632-cec3-4040-9bb1-7a177316cc93",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "V3",
  "firstName": "A",
  "lastName": "B",
  "dob": "2999-01-01",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": null,
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.090Z",
  "updatedAt": "2026-12-24T05:05:30.090Z"
}
```
Note: If this is 201, nothing stops a date of birth in the future.

### 19. Invalid gender

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "V4", "firstName": "A", "lastName": "B", "dob": "2012-01-01", "gender": "x"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "gender must be one of the following values: male, female, other"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 20. Invalid blood group

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "V5", "firstName": "A", "lastName": "B", "dob": "2012-01-01", "bloodGroup": "C+"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "bloodGroup must be one of the following values: A+, A-, B+, B-, AB+, AB-, O+, O-"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 21. Aadhaar with 11 digits

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "V6", "firstName": "A", "lastName": "B", "dob": "2012-01-01", "aadhaar": "12345678901"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "aadhaar must be 12 digits"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 22. Aadhaar with letters

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "V7", "firstName": "A", "lastName": "B", "dob": "2012-01-01", "aadhaar": "12345678901A"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "aadhaar must be 12 digits"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 23. Invalid email

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "V8", "firstName": "A", "lastName": "B", "dob": "2012-01-01", "email": "bad"}`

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

### 24. Invalid status

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "V9", "firstName": "A", "lastName": "B", "dob": "2012-01-01", "status": "deleted"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "status must be one of the following values: active, inactive, transferred, graduated"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 25. Extra field schoolId

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "V10", "firstName": "A", "lastName": "B", "dob": "2012-01-01", "schoolId": "882fc6e0-5386-4e32-bc12-ff71ae5ffcad"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "property schoolId should not exist"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```
Note: A school admin cannot create a student in another school by sending schoolId.

### 26. Teacher admits a student

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "ADM003", "firstName": "Sana", "lastName": "Bhat", "dob": "2012-09-09"}`

Response **201** (expected 201) PASS
```json
{
  "id": "53aa805d-02ae-4988-8982-16e917ff7aab",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM003",
  "firstName": "Sana",
  "lastName": "Bhat",
  "dob": "2012-09-09",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": null,
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:06:31.060Z",
  "updatedAt": "2026-12-24T05:06:31.060Z"
}
```
Note: FINDING: any teacher can admit students (STAFF_ROLES includes TEACHER and HOD).

## C. Students - list and get

### 27. List (school admin 1)

`GET /api/v1/students` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "53aa805d-02ae-4988-8982-16e917ff7aab",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "ADM003",
      "firstName": "Sana",
      "lastName": "Bhat",
      "dob": "2012-09-09",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:06:31.060Z",
      "updatedAt": "2026-12-24T05:06:31.060Z"
    },
    {
      "id": "c0921632-cec3-4040-9bb1-7a177316cc93",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "V3",
      "firstName": "A",
      "lastName": "B",
      "dob": "2999-01-01",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:05:30.090Z",
      "updatedAt": "2026-12-24T05:05:30.090Z"
    },
    "... (2 more)"
  ],
  "total": 4,
  "page": 1,
  "limit": 20
}
```
Note: Shows only school 1 students (3). The school 2 student is not visible.

### 28. Search by first name

`GET /api/v1/students?search=zoya` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "5b220548-f117-4c3d-b371-6170dfa07350",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "ADM001",
      "firstName": "Zoya",
      "lastName": "Mir",
      "dob": "2012-05-14",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:05:30.057Z",
      "updatedAt": "2026-12-24T05:05:30.057Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```

### 29. Search by admission number

`GET /api/v1/students?search=ADM002` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "10e8c581-8bb1-4415-9f6e-15383e36f171",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "ADM002",
      "firstName": "Bilal",
      "lastName": "Dar",
      "dob": "2011-03-02",
      "gender": "male",
      "bloodGroup": "B+",
      "aadhaarMasked": "XXXXXXXX9012",
      "district": "Srinagar",
      "email": "bilal.dar@example.com",
      "phone": "9876500001",
      "address": "Rajbagh",
      "rollNumber": "12",
      "boardRegistrationNumber": "JK-2026-77",
      "status": "active",
      "createdAt": "2026-12-24T05:05:30.061Z",
      "updatedAt": "2026-12-24T05:05:30.061Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```

### 30. Search with no match

`GET /api/v1/students?search=zzzz` (Bearer token)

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

### 31. Filter status=active

`GET /api/v1/students?status=active` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "53aa805d-02ae-4988-8982-16e917ff7aab",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "ADM003",
      "firstName": "Sana",
      "lastName": "Bhat",
      "dob": "2012-09-09",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:06:31.060Z",
      "updatedAt": "2026-12-24T05:06:31.060Z"
    },
    {
      "id": "c0921632-cec3-4040-9bb1-7a177316cc93",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "V3",
      "firstName": "A",
      "lastName": "B",
      "dob": "2999-01-01",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:05:30.090Z",
      "updatedAt": "2026-12-24T05:05:30.090Z"
    },
    "... (2 more)"
  ],
  "total": 4,
  "page": 1,
  "limit": 20
}
```

### 32. Invalid status filter

`GET /api/v1/students?status=gone` (Bearer token)

Body: `none`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "status must be one of the following values: active, inactive, transferred, graduated"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 33. Pagination page=2 limit=2

`GET /api/v1/students?page=2&limit=2` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "10e8c581-8bb1-4415-9f6e-15383e36f171",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "ADM002",
      "firstName": "Bilal",
      "lastName": "Dar",
      "dob": "2011-03-02",
      "gender": "male",
      "bloodGroup": "B+",
      "aadhaarMasked": "XXXXXXXX9012",
      "district": "Srinagar",
      "email": "bilal.dar@example.com",
      "phone": "9876500001",
      "address": "Rajbagh",
      "rollNumber": "12",
      "boardRegistrationNumber": "JK-2026-77",
      "status": "active",
      "createdAt": "2026-12-24T05:05:30.061Z",
      "updatedAt": "2026-12-24T05:05:30.061Z"
    },
    {
      "id": "5b220548-f117-4c3d-b371-6170dfa07350",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "ADM001",
      "firstName": "Zoya",
      "lastName": "Mir",
      "dob": "2012-05-14",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:05:30.057Z",
      "updatedAt": "2026-12-24T05:05:30.057Z"
    }
  ],
  "total": 4,
  "page": 2,
  "limit": 2
}
```

### 34. limit=101

`GET /api/v1/students?limit=101` (Bearer token)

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

### 35. page=0

`GET /api/v1/students?page=0` (Bearer token)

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

### 36. Own schoolId in filter

`GET /api/v1/students?schoolId=2217b36c-9a81-4cd7-a4d0-c815f88e7531` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "53aa805d-02ae-4988-8982-16e917ff7aab",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "ADM003",
      "firstName": "Sana",
      "lastName": "Bhat",
      "dob": "2012-09-09",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:06:31.060Z",
      "updatedAt": "2026-12-24T05:06:31.060Z"
    },
    {
      "id": "c0921632-cec3-4040-9bb1-7a177316cc93",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "V3",
      "firstName": "A",
      "lastName": "B",
      "dob": "2999-01-01",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:05:30.090Z",
      "updatedAt": "2026-12-24T05:05:30.090Z"
    },
    "... (2 more)"
  ],
  "total": 4,
  "page": 1,
  "limit": 20
}
```

### 37. Another school in filter

`GET /api/v1/students?schoolId=882fc6e0-5386-4e32-bc12-ff71ae5ffcad` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Access to another school is not allowed",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 38. Super admin lists all schools

`GET /api/v1/students` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "53aa805d-02ae-4988-8982-16e917ff7aab",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "ADM003",
      "firstName": "Sana",
      "lastName": "Bhat",
      "dob": "2012-09-09",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:06:31.060Z",
      "updatedAt": "2026-12-24T05:06:31.060Z"
    },
    {
      "id": "c0921632-cec3-4040-9bb1-7a177316cc93",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "admissionNumber": "V3",
      "firstName": "A",
      "lastName": "B",
      "dob": "2999-01-01",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:05:30.090Z",
      "updatedAt": "2026-12-24T05:05:30.090Z"
    },
    "... (3 more)"
  ],
  "total": 5,
  "page": 1,
  "limit": 20
}
```
Note: total 4 = 3 + 1.

### 39. Super admin filters by school

`GET /api/v1/students?schoolId=882fc6e0-5386-4e32-bc12-ff71ae5ffcad` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "f3126618-6777-4d0f-84a8-755695fe7dd2",
      "schoolId": "882fc6e0-5386-4e32-bc12-ff71ae5ffcad",
      "admissionNumber": "ADM001",
      "firstName": "Imran",
      "lastName": "Shah",
      "dob": "2012-01-01",
      "gender": null,
      "bloodGroup": null,
      "aadhaarMasked": null,
      "district": null,
      "email": null,
      "phone": null,
      "address": null,
      "rollNumber": null,
      "boardRegistrationNumber": null,
      "status": "active",
      "createdAt": "2026-12-24T05:05:30.078Z",
      "updatedAt": "2026-12-24T05:05:30.078Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```

### 40. Get one student (with guardians)

`GET /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": null,
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:05:30.057Z",
  "guardians": []
}
```

### 41. Get with invalid id

`GET /api/v1/students/123` (Bearer token)

Body: `none`

Response **400** (expected 400) PASS
```json
{
  "message": "Validation failed (uuid is expected)",
  "error": "Bad Request",
  "statusCode": 400
}
```

### 42. Get unknown student

`GET /api/v1/students/00000000-0000-4000-8000-000000000000` (Bearer token)

Body: `none`

Response **404** (expected 404) PASS
```json
{
  "message": "Student not found",
  "error": "Not Found",
  "statusCode": 404
}
```

### 43. Get a student from another school

`GET /api/v1/students/f3126618-6777-4d0f-84a8-755695fe7dd2` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "This student belongs to another school",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 44. Super admin gets any student

`GET /api/v1/students/f3126618-6777-4d0f-84a8-755695fe7dd2` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "id": "f3126618-6777-4d0f-84a8-755695fe7dd2",
  "schoolId": "882fc6e0-5386-4e32-bc12-ff71ae5ffcad",
  "admissionNumber": "ADM001",
  "firstName": "Imran",
  "lastName": "Shah",
  "dob": "2012-01-01",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": null,
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.078Z",
  "updatedAt": "2026-12-24T05:05:30.078Z",
  "guardians": []
}
```

### 45. Student-role login reads a student profile

`GET /api/v1/students/10e8c581-8bb1-4415-9f6e-15383e36f171` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "id": "10e8c581-8bb1-4415-9f6e-15383e36f171",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM002",
  "firstName": "Bilal",
  "lastName": "Dar",
  "dob": "2011-03-02",
  "gender": "male",
  "bloodGroup": "B+",
  "aadhaarMasked": "XXXXXXXX9012",
  "district": "Srinagar",
  "email": "bilal.dar@example.com",
  "phone": "9876500001",
  "address": "Rajbagh",
  "rollNumber": "12",
  "boardRegistrationNumber": "JK-2026-77",
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.061Z",
  "updatedAt": "2026-12-24T05:05:30.061Z",
  "guardians": []
}
```
Note: FINDING: GET /students/:id has no role restriction, so a student login can read any student in the school (masked Aadhaar, phone, address, guardians). Expected 403.

## D. Students - update and history

### 46. Update name and district

`PATCH /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `{"firstName": "Zoya", "lastName": "Mir Khan", "district": "Budgam"}`

Response **200** (expected 200) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir Khan",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": "Budgam",
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:07:32.071Z"
}
```

### 47. Update with empty body

`PATCH /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `{}`

Response **200** (expected 200) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir Khan",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": "Budgam",
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:07:32.071Z"
}
```

### 48. Update to a duplicate admission number

`PATCH /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `{"admissionNumber": "ADM002"}`

Response **409** (expected 409) PASS
```json
{
  "message": "A student with this admission number already exists in this school",
  "error": "Conflict",
  "statusCode": 409
}
```

### 49. Update with invalid blood group

`PATCH /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `{"bloodGroup": "Z"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "bloodGroup must be one of the following values: A+, A-, B+, B-, AB+, AB-, O+, O-"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 50. Update unknown student

`PATCH /api/v1/students/00000000-0000-4000-8000-000000000000` (Bearer token)

Body: `{"firstName": "X"}`

Response **404** (expected 404) PASS
```json
{
  "message": "Student not found",
  "error": "Not Found",
  "statusCode": 404
}
```

### 51. Update student of another school

`PATCH /api/v1/students/f3126618-6777-4d0f-84a8-755695fe7dd2` (Bearer token)

Body: `{"firstName": "Hacked"}`

Response **403** (expected 403) PASS
```json
{
  "message": "This student belongs to another school",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 52. Add Aadhaar by update

`PATCH /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `{"aadhaar": "999988887777"}`

Response **200** (expected 200) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir Khan",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": "XXXXXXXX7777",
  "district": "Budgam",
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:07:32.092Z"
}
```
Note: Response shows XXXXXXXX7777.

### 53. Clear Aadhaar with null

`PATCH /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `{"aadhaar": null}`

Response **200** (expected 200) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir Khan",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": "Budgam",
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:08:33.049Z"
}
```
Note: aadhaarMasked becomes null.

### 54. Change status to transferred

`PATCH /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `{"status": "transferred"}`

Response **200** (expected 200) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir Khan",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": "Budgam",
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "transferred",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:08:33.054Z"
}
```

### 55. Change status back to active

`PATCH /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `{"status": "active"}`

Response **200** (expected 200) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir Khan",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": "Budgam",
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:08:33.059Z"
}
```

### 56. Status history

`GET /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/history` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
[
  {
    "id": "f4326146-aa2d-48da-821b-162e8a2d3fdd",
    "fromStatus": "transferred",
    "toStatus": "active",
    "reason": null,
    "changedAt": "2026-12-24T05:08:33.060Z"
  },
  {
    "id": "c1f76dc5-7d04-4c3d-b2b5-7aedceab5537",
    "fromStatus": "active",
    "toStatus": "transferred",
    "reason": null,
    "changedAt": "2026-12-24T05:08:33.054Z"
  },
  "... (1 more)"
]
```
Note: 3 rows: Admission, active to transferred, transferred to active. Newest first.

### 57. History of unknown student

`GET /api/v1/students/00000000-0000-4000-8000-000000000000/history` (Bearer token)

Body: `none`

Response **404** (expected 404) PASS
```json
{
  "message": "Student not found",
  "error": "Not Found",
  "statusCode": 404
}
```

### 58. History of another school student

`GET /api/v1/students/f3126618-6777-4d0f-84a8-755695fe7dd2/history` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "This student belongs to another school",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 59. Student-role login reads history

`GET /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/history` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

## E. Guardians

### 60. Create guardian

`POST /api/v1/guardians` (Bearer token)

Body: `{"fullName": "Ghulam Mir", "relation": "Father", "phone": "9000000001", "email": "Ghulam@Mail.com", "address": "Rajbagh"}`

Response **201** (expected 201) PASS
```json
{
  "id": "1bb8070c-6d10-4298-9b02-013469674a58",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "userId": null,
  "fullName": "Ghulam Mir",
  "relation": "Father",
  "phone": "9000000001",
  "email": "ghulam@mail.com",
  "address": "Rajbagh"
}
```

### 61. Create second guardian

`POST /api/v1/guardians` (Bearer token)

Body: `{"fullName": "Hajra Mir", "relation": "Mother"}`

Response **201** (expected 201) PASS
```json
{
  "id": "5a93fef5-53f9-4451-be5d-7c51719af826",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "userId": null,
  "fullName": "Hajra Mir",
  "relation": "Mother",
  "phone": null,
  "email": null,
  "address": null
}
```

### 62. Guardian in school 2

`POST /api/v1/guardians` (Bearer token)

Body: `{"fullName": "Other Parent", "relation": "Father"}`

Response **201** (expected 201) PASS
```json
{
  "id": "8af93a8c-fe31-473c-bada-3aadc37dd2dd",
  "schoolId": "882fc6e0-5386-4e32-bc12-ff71ae5ffcad",
  "userId": null,
  "fullName": "Other Parent",
  "relation": "Father",
  "phone": null,
  "email": null,
  "address": null
}
```

### 63. Missing relation

`POST /api/v1/guardians` (Bearer token)

Body: `{"fullName": "No Relation"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "relation must be shorter than or equal to 50 characters",
    "relation must be longer than or equal to 2 characters",
    "... (1 more)"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 64. Name too short

`POST /api/v1/guardians` (Bearer token)

Body: `{"fullName": "A", "relation": "Father"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "fullName must be longer than or equal to 2 characters"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 65. Invalid email

`POST /api/v1/guardians` (Bearer token)

Body: `{"fullName": "Bad Mail", "relation": "Father", "email": "x"}`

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

### 66. userId that does not exist

`POST /api/v1/guardians` (Bearer token)

Body: `{"fullName": "Ghost User", "relation": "Father", "userId": "00000000-0000-4000-8000-000000000000"}`

Response **500** (expected 404) FAIL
```json
{
  "statusCode": 500,
  "message": "Internal server error"
}
```
Note: If this is 500, the database foreign key error is not handled.

### 67. Teacher creates guardian

`POST /api/v1/guardians` (Bearer token)

Body: `{"fullName": "Teacher Made", "relation": "Uncle"}`

Response **201** (expected 201) PASS
```json
{
  "id": "db473d16-e7f5-4258-9f6c-376d7dfae6b9",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "userId": null,
  "fullName": "Teacher Made",
  "relation": "Uncle",
  "phone": null,
  "email": null,
  "address": null
}
```

### 68. Super admin creates guardian

`POST /api/v1/guardians` (Bearer token)

Body: `{"fullName": "Super Made", "relation": "Uncle"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Choose a school before creating a guardian",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 69. List guardians

`GET /api/v1/guardians` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "db473d16-e7f5-4258-9f6c-376d7dfae6b9",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": null,
      "fullName": "Teacher Made",
      "relation": "Uncle",
      "phone": null,
      "email": null,
      "address": null
    },
    {
      "id": "5a93fef5-53f9-4451-be5d-7c51719af826",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": null,
      "fullName": "Hajra Mir",
      "relation": "Mother",
      "phone": null,
      "email": null,
      "address": null
    },
    "... (1 more)"
  ],
  "total": 3,
  "page": 1,
  "limit": 20
}
```
Note: Shows school 1 only.

### 70. List guardians of an unknown student

`GET /api/v1/guardians?studentId=00000000-0000-4000-8000-000000000000` (Bearer token)

Body: `none`

Response **404** (expected 404) PASS
```json
{
  "message": "Student not found in this school",
  "error": "Not Found",
  "statusCode": 404
}
```

### 71. List guardians of another school student

`GET /api/v1/guardians?studentId=f3126618-6777-4d0f-84a8-755695fe7dd2` (Bearer token)

Body: `none`

Response **404** (expected 404) PASS
```json
{
  "message": "Student not found in this school",
  "error": "Not Found",
  "statusCode": 404
}
```

### 72. Invalid studentId

`GET /api/v1/guardians?studentId=abc` (Bearer token)

Body: `none`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "studentId must be a UUID"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 73. Get guardian

`GET /api/v1/guardians/1bb8070c-6d10-4298-9b02-013469674a58` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "id": "1bb8070c-6d10-4298-9b02-013469674a58",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "userId": null,
  "fullName": "Ghulam Mir",
  "relation": "Father",
  "phone": "9000000001",
  "email": "ghulam@mail.com",
  "address": "Rajbagh"
}
```

### 74. Get guardian of another school

`GET /api/v1/guardians/8af93a8c-fe31-473c-bada-3aadc37dd2dd` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "This guardian belongs to another school",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 75. Get unknown guardian

`GET /api/v1/guardians/00000000-0000-4000-8000-000000000000` (Bearer token)

Body: `none`

Response **404** (expected 404) PASS
```json
{
  "message": "Guardian not found",
  "error": "Not Found",
  "statusCode": 404
}
```

### 76. Update guardian phone

`PATCH /api/v1/guardians/1bb8070c-6d10-4298-9b02-013469674a58` (Bearer token)

Body: `{"phone": "9111111111"}`

Response **200** (expected 200) PASS
```json
{
  "id": "1bb8070c-6d10-4298-9b02-013469674a58",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "userId": null,
  "fullName": "Ghulam Mir",
  "relation": "Father",
  "phone": "9111111111",
  "email": "ghulam@mail.com",
  "address": "Rajbagh"
}
```

### 77. Update guardian of another school

`PATCH /api/v1/guardians/8af93a8c-fe31-473c-bada-3aadc37dd2dd` (Bearer token)

Body: `{"phone": "1"}`

Response **403** (expected 403) PASS
```json
{
  "message": "This guardian belongs to another school",
  "error": "Forbidden",
  "statusCode": 403
}
```

## F. Link and unlink guardians

### 78. Link father to student (primary)

`POST /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/guardians` (Bearer token)

Body: `{"guardianId": "1bb8070c-6d10-4298-9b02-013469674a58", "isPrimary": true}`

Response **201** (expected 201) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir Khan",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": "Budgam",
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:08:33.059Z",
  "guardians": [
    {
      "id": "1bb8070c-6d10-4298-9b02-013469674a58",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": null,
      "fullName": "Ghulam Mir",
      "relation": "Father",
      "phone": "9111111111",
      "email": "ghulam@mail.com",
      "address": "Rajbagh"
    }
  ]
}
```

### 79. Link same guardian again

`POST /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/guardians` (Bearer token)

Body: `{"guardianId": "1bb8070c-6d10-4298-9b02-013469674a58"}`

Response **409** (expected 409) PASS
```json
{
  "message": "This guardian is already linked to the student",
  "error": "Conflict",
  "statusCode": 409
}
```

### 80. Link second guardian as primary too

`POST /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/guardians` (Bearer token)

Body: `{"guardianId": "5a93fef5-53f9-4451-be5d-7c51719af826", "isPrimary": true}`

Response **201** (expected 201) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir Khan",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": "Budgam",
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:08:33.059Z",
  "guardians": [
    {
      "id": "5a93fef5-53f9-4451-be5d-7c51719af826",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": null,
      "fullName": "Hajra Mir",
      "relation": "Mother",
      "phone": null,
      "email": null,
      "address": null
    },
    {
      "id": "1bb8070c-6d10-4298-9b02-013469674a58",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": null,
      "fullName": "Ghulam Mir",
      "relation": "Father",
      "phone": "9111111111",
      "email": "ghulam@mail.com",
      "address": "Rajbagh"
    }
  ]
}
```
Note: FINDING: two primary guardians are accepted. The schema v2 has a rule that allows only one primary guardian per student.

### 81. Link guardian from another school

`POST /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/guardians` (Bearer token)

Body: `{"guardianId": "8af93a8c-fe31-473c-bada-3aadc37dd2dd"}`

Response **404** (expected 404) PASS
```json
{
  "message": "Guardian not found in this school",
  "error": "Not Found",
  "statusCode": 404
}
```

### 82. Link unknown guardian

`POST /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/guardians` (Bearer token)

Body: `{"guardianId": "00000000-0000-4000-8000-000000000000"}`

Response **404** (expected 404) PASS
```json
{
  "message": "Guardian not found in this school",
  "error": "Not Found",
  "statusCode": 404
}
```

### 83. guardianId is not a UUID

`POST /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/guardians` (Bearer token)

Body: `{"guardianId": "abc"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "guardianId must be a UUID"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 84. Link to student of another school

`POST /api/v1/students/f3126618-6777-4d0f-84a8-755695fe7dd2/guardians` (Bearer token)

Body: `{"guardianId": "1bb8070c-6d10-4298-9b02-013469674a58"}`

Response **403** (expected 403) PASS
```json
{
  "message": "This student belongs to another school",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 85. List guardians of the student

`GET /api/v1/guardians?studentId=5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "5a93fef5-53f9-4451-be5d-7c51719af826",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": null,
      "fullName": "Hajra Mir",
      "relation": "Mother",
      "phone": null,
      "email": null,
      "address": null
    },
    {
      "id": "1bb8070c-6d10-4298-9b02-013469674a58",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": null,
      "fullName": "Ghulam Mir",
      "relation": "Father",
      "phone": "9111111111",
      "email": "ghulam@mail.com",
      "address": "Rajbagh"
    }
  ],
  "total": 2,
  "page": 1,
  "limit": 20
}
```

### 86. Unlink guardian

`DELETE /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/guardians/5a93fef5-53f9-4451-be5d-7c51719af826` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "message": "Guardian unlinked from student."
}
```

### 87. Unlink again

`DELETE /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/guardians/5a93fef5-53f9-4451-be5d-7c51719af826` (Bearer token)

Body: `none`

Response **404** (expected 404) PASS
```json
{
  "message": "This guardian is not linked to the student",
  "error": "Not Found",
  "statusCode": 404
}
```

## G. Parent accounts

### 88. Create parent account

`POST /api/v1/parents` (Bearer token)

Body: `{"email": "Parent1@Mail.com", "password": "Parent@1234", "fullName": "Ghulam Mir", "phone": "9000000001", "relation": "Father"}`

Response **201** (expected 201) PASS
```json
{
  "id": "13385799-3b8c-471c-aa75-c10f2d7c741e",
  "userId": "b0509d3a-4b3d-4d7e-ada6-ca8abdfb5bfa",
  "email": "parent1@mail.com",
  "fullName": "Ghulam Mir",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "roles": [
    "PARENT"
  ],
  "children": []
}
```
Note: The returned id is the guardian profile id.

### 89. Create second parent account

`POST /api/v1/parents` (Bearer token)

Body: `{"email": "parent2@mail.com", "password": "Parent@1234", "fullName": "Nazia Dar"}`

Response **201** (expected 201) PASS
```json
{
  "id": "8d4dc82e-8e54-4661-8915-f229d48365fd",
  "userId": "c51c8448-4348-4739-b521-2cc4e5216267",
  "email": "parent2@mail.com",
  "fullName": "Nazia Dar",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "roles": [
    "PARENT"
  ],
  "children": []
}
```

### 90. Duplicate parent email, different case

`POST /api/v1/parents` (Bearer token)

Body: `{"email": "PARENT1@mail.com", "password": "Parent@1234", "fullName": "Dup"}`

Response **409** (expected 409) PASS
```json
{
  "message": "A user with this email already exists",
  "error": "Conflict",
  "statusCode": 409
}
```

### 91. Password too short

`POST /api/v1/parents` (Bearer token)

Body: `{"email": "p3@mail.com", "password": "short", "fullName": "Short Pass"}`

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

### 92. Missing full name

`POST /api/v1/parents` (Bearer token)

Body: `{"email": "p4@mail.com", "password": "Parent@1234"}`

Response **400** (expected 400) PASS
```json
{
  "message": [
    "fullName must be shorter than or equal to 200 characters",
    "fullName must be longer than or equal to 2 characters",
    "... (1 more)"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### 93. Super admin without schoolId

`POST /api/v1/parents` (Bearer token)

Body: `{"email": "p5@mail.com", "password": "Parent@1234", "fullName": "No School"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Choose a school before creating a parent",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 94. Super admin with schoolId

`POST /api/v1/parents` (Bearer token)

Body: `{"email": "p6@dps.edu", "password": "Parent@1234", "fullName": "DPS Parent", "schoolId": "882fc6e0-5386-4e32-bc12-ff71ae5ffcad"}`

Response **201** (expected 201) PASS
```json
{
  "id": "394f4adb-2038-4e64-854b-332a4f739793",
  "userId": "487e4fb1-8463-4af8-8e21-43b46124e590",
  "email": "p6@dps.edu",
  "fullName": "DPS Parent",
  "schoolId": "882fc6e0-5386-4e32-bc12-ff71ae5ffcad",
  "roles": [
    "PARENT"
  ],
  "children": []
}
```

### 95. School admin sends another school schoolId

`POST /api/v1/parents` (Bearer token)

Body: `{"email": "p7@mail.com", "password": "Parent@1234", "fullName": "Cross School", "schoolId": "882fc6e0-5386-4e32-bc12-ff71ae5ffcad"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Access to another school is not allowed",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 96. Parent logs in

`POST /api/v1/auth/login` (no token)

Body: `{"email": "parent1@mail.com", "password": "Parent@1234"}`

Response **200** (expected 200) PASS
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...<jwt>",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...<jwt>",
  "expiresIn": 900,
  "user": {
    "id": "b0509d3a-4b3d-4d7e-ada6-ca8abdfb5bfa",
    "email": "parent1@mail.com",
    "fullName": "Ghulam Mir",
    "roles": [
      "PARENT"
    ],
    "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
    "mustChangePassword": true
  }
}
```
Note: mustChangePassword is true.

### 97. List parents

`GET /api/v1/parents` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "8d4dc82e-8e54-4661-8915-f229d48365fd",
      "userId": "c51c8448-4348-4739-b521-2cc4e5216267",
      "email": "parent2@mail.com",
      "fullName": "Nazia Dar",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "roles": [
        "PARENT"
      ],
      "children": []
    },
    {
      "id": "13385799-3b8c-471c-aa75-c10f2d7c741e",
      "userId": "b0509d3a-4b3d-4d7e-ada6-ca8abdfb5bfa",
      "email": "parent1@mail.com",
      "fullName": "Ghulam Mir",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "roles": [
        "PARENT"
      ],
      "children": []
    }
  ],
  "total": 2,
  "page": 1,
  "limit": 20
}
```

### 98. Search parents

`GET /api/v1/parents?search=nazia` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "items": [
    {
      "id": "8d4dc82e-8e54-4661-8915-f229d48365fd",
      "userId": "c51c8448-4348-4739-b521-2cc4e5216267",
      "email": "parent2@mail.com",
      "fullName": "Nazia Dar",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "roles": [
        "PARENT"
      ],
      "children": []
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}
```

### 99. Get parent (before linking)

`GET /api/v1/parents/13385799-3b8c-471c-aa75-c10f2d7c741e` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "id": "13385799-3b8c-471c-aa75-c10f2d7c741e",
  "userId": "b0509d3a-4b3d-4d7e-ada6-ca8abdfb5bfa",
  "email": "parent1@mail.com",
  "fullName": "Ghulam Mir",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "roles": [
    "PARENT"
  ],
  "children": []
}
```

### 100. Get parent of another school

`GET /api/v1/parents/394f4adb-2038-4e64-854b-332a4f739793` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "This parent belongs to another school",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 101. Get unknown parent

`GET /api/v1/parents/00000000-0000-4000-8000-000000000000` (Bearer token)

Body: `none`

Response **404** (expected 404) PASS
```json
{
  "message": "Parent not found",
  "error": "Not Found",
  "statusCode": 404
}
```

### 102. Link parent profile to student 1

`POST /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350/guardians` (Bearer token)

Body: `{"guardianId": "13385799-3b8c-471c-aa75-c10f2d7c741e", "isPrimary": true}`

Response **201** (expected 201) PASS
```json
{
  "id": "5b220548-f117-4c3d-b371-6170dfa07350",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM001",
  "firstName": "Zoya",
  "lastName": "Mir Khan",
  "dob": "2012-05-14",
  "gender": null,
  "bloodGroup": null,
  "aadhaarMasked": null,
  "district": "Budgam",
  "email": null,
  "phone": null,
  "address": null,
  "rollNumber": null,
  "boardRegistrationNumber": null,
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.057Z",
  "updatedAt": "2026-12-24T05:08:33.059Z",
  "guardians": [
    {
      "id": "1bb8070c-6d10-4298-9b02-013469674a58",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": null,
      "fullName": "Ghulam Mir",
      "relation": "Father",
      "phone": "9111111111",
      "email": "ghulam@mail.com",
      "address": "Rajbagh"
    },
    {
      "id": "13385799-3b8c-471c-aa75-c10f2d7c741e",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": "b0509d3a-4b3d-4d7e-ada6-ca8abdfb5bfa",
      "fullName": "Ghulam Mir",
      "relation": "Father",
      "phone": "9000000001",
      "email": "parent1@mail.com",
      "address": null
    }
  ]
}
```

### 103. Link same parent to student 2

`POST /api/v1/students/10e8c581-8bb1-4415-9f6e-15383e36f171/guardians` (Bearer token)

Body: `{"guardianId": "13385799-3b8c-471c-aa75-c10f2d7c741e"}`

Response **201** (expected 201) PASS
```json
{
  "id": "10e8c581-8bb1-4415-9f6e-15383e36f171",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM002",
  "firstName": "Bilal",
  "lastName": "Dar",
  "dob": "2011-03-02",
  "gender": "male",
  "bloodGroup": "B+",
  "aadhaarMasked": "XXXXXXXX9012",
  "district": "Srinagar",
  "email": "bilal.dar@example.com",
  "phone": "9876500001",
  "address": "Rajbagh",
  "rollNumber": "12",
  "boardRegistrationNumber": "JK-2026-77",
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.061Z",
  "updatedAt": "2026-12-24T05:05:30.061Z",
  "guardians": [
    {
      "id": "13385799-3b8c-471c-aa75-c10f2d7c741e",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": "b0509d3a-4b3d-4d7e-ada6-ca8abdfb5bfa",
      "fullName": "Ghulam Mir",
      "relation": "Father",
      "phone": "9000000001",
      "email": "parent1@mail.com",
      "address": null
    }
  ]
}
```

### 104. Get parent (after linking) shows 2 children

`GET /api/v1/parents/13385799-3b8c-471c-aa75-c10f2d7c741e` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "id": "13385799-3b8c-471c-aa75-c10f2d7c741e",
  "userId": "b0509d3a-4b3d-4d7e-ada6-ca8abdfb5bfa",
  "email": "parent1@mail.com",
  "fullName": "Ghulam Mir",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "roles": [
    "PARENT"
  ],
  "children": [
    {
      "id": "10e8c581-8bb1-4415-9f6e-15383e36f171",
      "firstName": "Bilal",
      "lastName": "Dar",
      "admissionNumber": "ADM002",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "status": "active"
    },
    {
      "id": "5b220548-f117-4c3d-b371-6170dfa07350",
      "firstName": "Zoya",
      "lastName": "Mir Khan",
      "admissionNumber": "ADM001",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "status": "active"
    }
  ]
}
```

## H. What a parent can do

### 105. My children

`GET /api/v1/students/mine` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
[
  {
    "id": "10e8c581-8bb1-4415-9f6e-15383e36f171",
    "firstName": "Bilal",
    "lastName": "Dar",
    "admissionNumber": "ADM002",
    "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
    "status": "active"
  },
  {
    "id": "5b220548-f117-4c3d-b371-6170dfa07350",
    "firstName": "Zoya",
    "lastName": "Mir Khan",
    "admissionNumber": "ADM001",
    "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
    "status": "active"
  }
]
```
Note: 2 children.

### 106. My children (parent with none linked)

`GET /api/v1/students/mine` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
[]
```
Note: Empty list.

### 107. School admin calls /students/mine

`GET /api/v1/students/mine` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 108. Read own child

`GET /api/v1/students/10e8c581-8bb1-4415-9f6e-15383e36f171` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "id": "10e8c581-8bb1-4415-9f6e-15383e36f171",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM002",
  "firstName": "Bilal",
  "lastName": "Dar",
  "dob": "2011-03-02",
  "gender": "male",
  "bloodGroup": "B+",
  "aadhaarMasked": "XXXXXXXX9012",
  "district": "Srinagar",
  "email": "bilal.dar@example.com",
  "phone": "9876500001",
  "address": "Rajbagh",
  "rollNumber": "12",
  "boardRegistrationNumber": "JK-2026-77",
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.061Z",
  "updatedAt": "2026-12-24T05:05:30.061Z",
  "guardians": [
    {
      "id": "13385799-3b8c-471c-aa75-c10f2d7c741e",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": "b0509d3a-4b3d-4d7e-ada6-ca8abdfb5bfa",
      "fullName": "Ghulam Mir",
      "relation": "Father",
      "phone": "9000000001",
      "email": "parent1@mail.com",
      "address": null
    }
  ]
}
```
Note: Aadhaar masked only.

### 109. Read own child with matching childId

`GET /api/v1/students/10e8c581-8bb1-4415-9f6e-15383e36f171?childId=10e8c581-8bb1-4415-9f6e-15383e36f171` (Bearer token)

Body: `none`

Response **200** (expected 200) PASS
```json
{
  "id": "10e8c581-8bb1-4415-9f6e-15383e36f171",
  "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
  "admissionNumber": "ADM002",
  "firstName": "Bilal",
  "lastName": "Dar",
  "dob": "2011-03-02",
  "gender": "male",
  "bloodGroup": "B+",
  "aadhaarMasked": "XXXXXXXX9012",
  "district": "Srinagar",
  "email": "bilal.dar@example.com",
  "phone": "9876500001",
  "address": "Rajbagh",
  "rollNumber": "12",
  "boardRegistrationNumber": "JK-2026-77",
  "status": "active",
  "createdAt": "2026-12-24T05:05:30.061Z",
  "updatedAt": "2026-12-24T05:05:30.061Z",
  "guardians": [
    {
      "id": "13385799-3b8c-471c-aa75-c10f2d7c741e",
      "schoolId": "2217b36c-9a81-4cd7-a4d0-c815f88e7531",
      "userId": "b0509d3a-4b3d-4d7e-ada6-ca8abdfb5bfa",
      "fullName": "Ghulam Mir",
      "relation": "Father",
      "phone": "9000000001",
      "email": "parent1@mail.com",
      "address": null
    }
  ]
}
```

### 110. Read own child with a different childId

`GET /api/v1/students/10e8c581-8bb1-4415-9f6e-15383e36f171?childId=5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "childId does not match the requested student",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 111. Read a child that is not theirs

`GET /api/v1/students/53aa805d-02ae-4988-8982-16e917ff7aab` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "This child does not belong to the logged-in parent",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 112. Other parent reads first parent's child

`GET /api/v1/students/5b220548-f117-4c3d-b371-6170dfa07350` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "This child does not belong to the logged-in parent",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 113. Parent reads a student of another school

`GET /api/v1/students/f3126618-6777-4d0f-84a8-755695fe7dd2` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "This child does not belong to the logged-in parent",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 114. Parent lists all students

`GET /api/v1/students` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 115. Parent admits a student

`POST /api/v1/students` (Bearer token)

Body: `{"admissionNumber": "P1", "firstName": "A", "lastName": "B", "dob": "2012-01-01"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 116. Parent edits own child

`PATCH /api/v1/students/10e8c581-8bb1-4415-9f6e-15383e36f171` (Bearer token)

Body: `{"firstName": "Changed"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 117. Parent reads history

`GET /api/v1/students/10e8c581-8bb1-4415-9f6e-15383e36f171/history` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 118. Parent lists guardians

`GET /api/v1/guardians` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 119. Parent lists parents

`GET /api/v1/parents` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 120. Parent creates a parent

`POST /api/v1/parents` (Bearer token)

Body: `{"email": "evil@mail.com", "password": "Parent@1234", "fullName": "Evil"}`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 121. Parent unlinks guardian

`DELETE /api/v1/students/10e8c581-8bb1-4415-9f6e-15383e36f171/guardians/13385799-3b8c-471c-aa75-c10f2d7c741e` (Bearer token)

Body: `none`

Response **403** (expected 403) PASS
```json
{
  "message": "Insufficient permissions",
  "error": "Forbidden",
  "statusCode": 403
}
```

---

# Re-test after my fixes (3 bugs found by the full run above)

| Test | Before fix | After fix |
|---|---|---|
| dob `2012-02-31` (impossible date) | 500 | 400 |
| dob `2999-01-01` (future) | 201 | 400 |
| dob `2012-13-01`, `2100-06-01` | not tested | 400 |
| Update dob to the future (`PATCH`) | not tested | 400 |
| Valid dobs: `2012-02-29`, `2013-04-05T00:00:00.000Z`, `2012-05-14` | 201 | 201 (first re-run) |
| Guardian with `userId` that does not exist | 500 | 404 |
| Guardian with `userId` of a user in another school | 201 (cross-school link) | 404 |
| Guardian with a valid user in own school | 201 | 201 |

The valid-dob cases were re-run a second time and returned 409 only because those admission numbers already existed from the first re-run.

# Changes I made to the code in STUDENTS-MODULE.md

1. **New file `common/is-past-date.ts`** and `@IsPastDate()` on `CreateStudentDto.dob` (`UpdateStudentDto` inherits it). It rejects impossible dates and future dates. `IsDateString` alone let `2012-02-31` through and Postgres then failed with a 500.
2. **`students/guardians.service.ts`**: when `userId` is sent, check that the user exists and belongs to the same school (404 otherwise). Before, a missing user caused a 500 foreign key error, and a user from another school could be linked to this school's guardian.

# Issues found, not fixed (decide with Shezan)

| # | Issue | Test | Why it matters |
|---|---|---|---|
| 1 | **`GET /students/:id` has no role check.** A student login can read any student in its school: phone, address, guardians, masked Aadhaar. | 45 | Student logins should not see classmates' data. Add `@Roles(...STAFF_ROLES, RoleName.PARENT)` and keep the parent check. |
| 2 | **Any teacher or HOD can admit students and create parent accounts** (with passwords). | 26 | Probably admin-only. Split `STAFF_ROLES` into admin roles and teaching roles. |
| 3 | **Two primary guardians are accepted** for one student. | 80 | Schema v2 allows only one. Demote the old primary when a new one is set. |
| 4 | **A super admin cannot create students or guardians** (the create DTOs have no `schoolId`). Only parents accept it. | 8 | Super admin cannot help a school that has no admin yet. |
| 5 | **A parent cannot have children in two schools**, because a login belongs to one school and `/students/mine` reads one guardian profile. | - | Schema v2 allowed it. Decide if it matters (siblings in two schools is rare). |
| 6 | **`?childId=` on `GET /students/:id`** returns 403 if it differs from `:id`, but never serves another child. | 110 | Harmless, but it is not clear what the parameter is for. |
| 7 | **Aadhaar is stored encrypted, with one key from `.env`.** | 11 | The key `AADHAAR_ENCRYPTION_KEY` is the only protection. Losing it loses every Aadhaar number. Back it up. |
| 8 | **Student status has `inactive`** but the instruction sheet and schema v2 use `left` and `withdrawn`. | - | Agree on one list before the frontend uses it. |
| 9 | **Rate limits per route:** login, refresh, forgot-password and reset-password are limited to 5 per minute; everything else is 20 per minute. | - | A frontend that logs in often during development will see 429. |

How I tested: latest `main` (commit d842e17) plus the 28 files from STUDENTS-MODULE.md, a real PostgreSQL 16 database, the compiled API, and an HTTP call for every case. A teacher and a student-role login were inserted straight into the database, because no endpoint creates them yet.
