# TaskTrack

Full-stack issue tracking and project management system for teams to manage projects, tickets, comments, and workflow status.

## Features
- JWT authentication (register/login)
- Role-based access control (`ADMIN`, `MEMBER`)
- Project and ticket CRUD APIs
- Comments on tickets
- Server-side pagination and filtering for tickets
- Dashboard analytics (status/priority summary)
- PostgreSQL relational schema via Prisma
- Unit tests for core service logic

## Tech Stack
- **Frontend:** Next.js, React, TypeScript, Tailwind-ready structure
- **Backend:** Next.js Route Handlers (Node.js), REST APIs
- **Database:** PostgreSQL, Prisma ORM
- **Auth:** JWT, bcrypt
- **Testing:** Vitest

## Database Schema
Core entities:
- `User` (roles: ADMIN/MEMBER)
- `Project`
- `ProjectMember`
- `Ticket`
- `Comment`
- `Label` / `TicketLabel`
- `ActivityLog`

See [`prisma/schema.prisma`](prisma/schema.prisma).

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# update DATABASE_URL and JWT_SECRET
```

### 3. Setup database
```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
```

### 4. Run the app
```bash
npm run dev
```
App runs at `http://localhost:3000`.

## API Overview

### Auth
- `POST /api/auth/register` – create user
- `POST /api/auth/login` – login and receive JWT

### Projects
- `GET /api/projects` – list projects (paginated)
- `POST /api/projects` – create project (ADMIN)
- `GET /api/projects/:id` – project details
- `PATCH /api/projects/:id` – update project
- `DELETE /api/projects/:id` – delete project (ADMIN)

### Tickets
- `GET /api/tickets?projectId=&status=&priority=&assigneeId=&page=&limit=` – list/filter tickets
- `POST /api/tickets` – create ticket
- `GET /api/tickets/:id` – ticket details + comments
- `PATCH /api/tickets/:id` – update status/priority/assignee
- `DELETE /api/tickets/:id` – delete ticket

### Comments
- `POST /api/comments` – add comment to ticket
- `GET /api/comments?ticketId=` – list ticket comments

### Health
- `GET /api/health` – service health check

## Testing
```bash
npm test
```

## Project Structure
```text
app/
  api/            # REST API route handlers
  dashboard/      # dashboard UI
components/       # reusable UI components
lib/              # auth, db, validation, services
prisma/           # Prisma schema
tests/            # unit tests
```

## Notes
This project demonstrates SDE fundamentals: REST API design, relational data modeling, auth/RBAC, pagination/filtering, testing, and maintainable project structure.
