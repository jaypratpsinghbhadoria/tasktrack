# Testing Strategy

## Testing Pyramid

```
        /\
       /  \   E2E (Cypress/Playwright) - Critical paths
      /____\
     /      \   Integration - API contracts
    /________\
   /          \   Unit - Business logic, validation, utils
  /____________\
```

## Test Coverage Targets

| Layer | Target Coverage | Tools |
|-------|----------------|-------|
| Unit | 80%+ | Vitest |
| Integration | 100% of API routes | Vitest + Supertest (planned) |
| E2E | Critical user flows | Playwright (planned) |

## Unit Tests (Implemented)

**File:** `tests/ticket-service.test.ts`

### Ticket Service Tests

- `buildTicketWhere` — constructs Prisma where clauses from filters
  - Returns only provided filter keys
  - Returns empty object when no filters provided
- `getPagination` — pagination logic
  - Computes skip/take from page/limit
  - Caps limit at 100
  - Normalizes invalid page to 1

## Validation Tests (Planned)

- Zod schema validation for all input DTOs
- Edge cases: empty strings, invalid emails, missing required fields

## Integration Test Checklist (Planned)

| Test | Endpoint | Expected |
|------|----------|----------|
| Register valid user | POST /auth/register | 201 + token |
| Register duplicate email | POST /auth/register | 409 |
| Login valid credentials | POST /auth/login | 200 + token |
| Login invalid credentials | POST /auth/login | 401 |
| Create project (ADMIN) | POST /projects | 201 |
| Create project (MEMBER) | POST /projects | 403 |
| Create ticket | POST /tickets | 201 |
| List tickets with filters | GET /tickets | 200 + items |
| Add comment | POST /comments | 201 |
| Health check | GET /health | 200 |

## Manual Testing Checklist

### Authentication
- [ ] Registration with valid/invalid data
- [ ] Login with correct/incorrect password
- [ ] Token expiry after 7 days
- [ ] Protected routes reject missing token

### Projects
- [ ] Create project with valid key format
- [ ] Project key uniqueness enforced
- [ ] ADMIN-only restrictions enforced

### Tickets
- [ ] Create ticket with all fields
- [ ] Filter by status, priority, assignee
- [ ] Pagination returns correct page/limit/total
- [ ] Ticket deletion cascades comments

### Comments
- [ ] Add comment to existing ticket
- [ ] Comments ordered by creation time
- [ ] Comment author info included

## CI/CD Integration

Tests run on every push via:
```bash
npm test
```

Build fails if tests do not pass.
