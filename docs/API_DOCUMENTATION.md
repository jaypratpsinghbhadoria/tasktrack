# API Documentation

## Base URL
```
https://tasktrack-rouge.vercel.app/api
```

## Authentication
All protected endpoints require:
```
Authorization: Bearer <jwt_token>
```

## Response Format

### Success
```json
{
  "data": { ... },
  "meta": { ... }
}
```

### Error
```json
{
  "error": "Human readable error message"
}
```

### Paginated List
```json
{
  "items": [ ... ],
  "page": 1,
  "limit": 10,
  "total": 100
}
```

---

## 1. Authentication

### POST /auth/register
Create a new user account.

**Body:**
```json
{
  "name": "string (min 2)",
  "email": "string (email)",
  "password": "string (min 8)"
}
```

**Response:** `201 Created` — `{ user, token }`

---

### POST /auth/login
Authenticate and receive a JWT.

**Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:** `200 OK` — `{ user, token }`

---

## 2. Projects

### GET /projects
List all projects (paginated).

**Query:** `page`, `limit`

**Response:** `200 OK` — paginated project list with ticket/member counts

---

### POST /projects
Create a new project (ADMIN only).

**Body:**
```json
{
  "name": "string (min 2)",
  "key": "string (2-10 chars, uppercase)",
  "description": "string (optional)"
}
```

**Response:** `201 Created` — project object

---

### GET /projects/:id
Get project details with members and ticket count.

**Response:** `200 OK` — project object or `404 Not Found`

---

### PATCH /projects/:id
Update project fields (ADMIN only).

**Body:** partial project schema

**Response:** `200 OK` — updated project

---

### DELETE /projects/:id
Delete a project (ADMIN only).

**Response:** `200 OK` — `{ ok: true }`

---

## 3. Tickets

### GET /tickets
List tickets with filtering and pagination.

**Query:** `projectId`, `status`, `priority`, `assigneeId`, `page`, `limit`

**Status values:** `OPEN`, `IN_PROGRESS`, `IN_REVIEW`, `DONE`

**Priority values:** `LOW`, `MEDIUM`, `HIGH`, `URGENT`

**Response:** `200 OK` — paginated ticket list with assignee/reporter details

---

### POST /tickets
Create a new ticket.

**Body:**
```json
{
  "projectId": "string",
  "title": "string (min 2)",
  "description": "string (optional)",
  "priority": "enum (optional)",
  "status": "enum (optional)",
  "assigneeId": "string (optional)",
  "dueDate": "ISO datetime (optional)"
}
```

**Response:** `201 Created` — ticket object

---

### GET /tickets/:id
Get ticket details with comments.

**Response:** `200 OK` — ticket with nested comments

---

### PATCH /tickets/:id
Update ticket (status, priority, assignee, etc.).

**Response:** `200 OK` — updated ticket

---

### DELETE /tickets/:id
Delete a ticket.

**Response:** `200 OK` — `{ ok: true }`

---

## 4. Comments

### GET /comments?ticketId=:id
List comments for a ticket.

**Response:** `200 OK` — `{ items: [...] }` with author details

---

### POST /comments
Add a comment to a ticket.

**Body:**
```json
{
  "ticketId": "string",
  "body": "string (min 1)"
}
```

**Response:** `201 Created` — comment object

---

## 5. Health

### GET /health
Service health check.

**Response:** `200 OK` — `{ ok: true, service: "tasktrack", timestamp: "..." }`

---

## Error Codes

| Code | Meaning |
|------|---------|
| 400 | Invalid request body or parameters |
| 401 | Unauthorized — missing or invalid token |
| 403 | Forbidden — insufficient role permissions |
| 404 | Resource not found |
| 409 | Conflict — duplicate email or key |
| 500 | Internal server error |

---

## Rate Limits

- Auth endpoints: 5 requests per minute per IP
- API endpoints: 100 requests per minute per authenticated user
