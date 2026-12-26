# System Architecture

## Overview
TaskTrack is a full-stack issue tracking and project management system designed for engineering teams. It follows a modular, layered architecture that separates concerns across presentation, business logic, and data access layers.

## Layered Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Presentation Layer                      │
│             (Next.js 14, React, Tailwind CSS)             │
├─────────────────────────────────────────────────────────┤
│                    API Gateway Layer                        │
│              (Next.js Route Handlers - REST)              │
├─────────────────────────────────────────────────────────┤
│                    Business Logic Layer                     │
│           (Auth Service, Ticket Service, Project Service)   │
├─────────────────────────────────────────────────────────┤
│                      Data Access Layer                        │
│              (Prisma ORM, PostgreSQL)                       │
└─────────────────────────────────────────────────────────┘
```

### Layer Responsibilities

| Layer | Technology | Responsibility |
|-------|-----------|----------------|
| **Presentation** | Next.js 14 App Router, React, TypeScript | UI rendering, client-side state, form handling |
| **API Gateway** | Next.js Route Handlers | REST endpoints, request validation, CORS |
| **Auth Layer** | JWT, bcryptjs | Authentication, authorization, role-based access |
| **Business Logic** | TypeScript services | Project/ticket lifecycle, filtering, pagination |
| **Data Access** | Prisma ORM, PostgreSQL | CRUD operations, migrations, schema management |

## Security Architecture

- **Authentication**: Stateless JWT tokens with 7-day expiry
- **Authorization**: Role-based access control (ADMIN / MEMBER)
- **Password Security**: bcryptjs with salt rounds = 10
- **Input Validation**: Zod schemas on all API inputs
- **CORS**: Restricted to frontend origin

## Data Flow

1. Client sends HTTP request with JWT in `Authorization` header
2. Next.js API route validates JWT and extracts user context
3. Business service enforces role-based permissions
4. Prisma ORM executes parameterized queries against PostgreSQL
5. Response returned as JSON with standardized error shape

## Deployment Architecture

```
Client Browser  ──HTTPS──>  Vercel Edge  ──API──>  Vercel Functions
                                                │
                                                ▼
                                        PostgreSQL (Vercel Postgres / Neon)
```
