# TaskTrack

**Full-Stack Issue Tracking & Project Management System** — Final Year Capstone Project

[![Live Demo](https://img.shields.io/badge/Live-Demo-blue?style=for-the-badge)](https://tasktrack-rouge.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge)](https://github.com/jaypratpsinghbhadoria/tasktrack)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue?style=flat-square&logo=postgresql)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

---

## 📋 Project Overview

TaskTrack is a comprehensive issue tracking and project management platform built as a final-year capstone project. It enables engineering teams to manage projects, track tickets, collaborate via comments, and monitor progress through role-based access control.

Unlike a basic to-do app, TaskTrack implements **enterprise-grade concepts**: normalized relational schema, JWT authentication, RBAC, audit logging, paginated REST APIs, input validation, and comprehensive documentation.

---

## 🚀 Live Demo

**URL:** https://tasktrack-rouge.vercel.app/

Test accounts can be created directly on the live site (registration is open).

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, React 18, TypeScript |
| **Backend** | Next.js Route Handlers (REST API) |
| **Database** | PostgreSQL + Prisma ORM |
| **Authentication** | JWT + bcryptjs |
| **Validation** | Zod |
| **Testing** | Vitest |
| **Styling** | Custom CSS |
| **Deployment** | Vercel |

---

## 📁 Unique Project Sections

This project includes complete academic-grade documentation:

| Document | Path | Description |
|----------|------|-------------|
| **System Architecture** | `docs/ARCHITECTURE.md` | Layered architecture, security model, data flow |
| **ER Diagram** | `docs/ER_DIAGRAM.md` | 8-entity relational schema with Mermaid diagram |
| **API Documentation** | `docs/API_DOCUMENTATION.md` | Complete REST API reference with examples |
| **Testing Strategy** | `docs/TESTING_STRATEGY.md` | Unit/integration/E2E test plan |
| **Deployment Guide** | `docs/DEPLOYMENT.md` | Vercel deployment and environment setup |
| **Unique Features** | `docs/UNIQUE_FEATURES.md` | Capstone differentiators and roadmap |

---

## 🎯 Key Features

### Core Features
- **User Authentication** — Register, login, JWT-based stateless sessions
- **Role-Based Access Control** — ADMIN / MEMBER roles with route-level enforcement
- **Project Management** — Create projects with unique keys, track members
- **Ticket Lifecycle** — Create, assign, prioritize, status-track, delete tickets
- **Comments** — Threaded comments on tickets with author attribution
- **Audit Trail** — ActivityLog records every system action with actor and timestamp

### Advanced Features
- **Smart Filtering** — Filter tickets by project, status, priority, assignee
- **Server-Side Pagination** — Configurable page size with total count metadata
- **Normalized Schema** — 8 entities with foreign keys and cascading deletes
- **Input Validation** — Zod schemas on all API inputs
- **Standardized Errors** — Consistent JSON error responses across endpoints

---

## 📊 Database Schema (8 Entities)

```
User → ProjectMember → Project → Ticket → Comment
                    ↑              ↓
              TicketLabel ← Label  ← ActivityLog
```

**Entities:** User, Project, ProjectMember, Ticket, Comment, Label, TicketLabel, ActivityLog

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Create account | No |
| POST | `/api/auth/login` | Login & get JWT | No |

### Projects
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/projects` | List projects (paginated) | Yes |
| POST | `/api/projects` | Create project | Yes (ADMIN) |
| GET | `/api/projects/:id` | Project details | Yes |
| PATCH | `/api/projects/:id` | Update project | Yes (ADMIN) |
| DELETE | `/api/projects/:id` | Delete project | Yes (ADMIN) |

### Tickets
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/tickets` | List/filter tickets | Yes |
| POST | `/api/tickets` | Create ticket | Yes |
| GET | `/api/tickets/:id` | Ticket + comments | Yes |
| PATCH | `/api/tickets/:id` | Update ticket | Yes |
| DELETE | `/api/tickets/:id` | Delete ticket | Yes |

### Comments
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/comments?ticketId=` | List ticket comments | Yes |
| POST | `/api/comments` | Add comment | Yes |

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Service health check |

---

## 🏁 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/jaypratpsinghbhadoria/tasktrack.git
cd tasktrack

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your DATABASE_URL and JWT_SECRET

# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate -- --name init

# Start development server
npm run dev
```

Open http://localhost:3000

---

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run Prisma Studio (database GUI)
npm run prisma:studio
```

### Unit Test Coverage
- `buildTicketWhere()` — filter construction logic
- `getPagination()` — pagination skip/take computation

---

## 📦 Deployment (Vercel)

1. Connect GitHub repo at https://vercel.com/new
2. Import `jaypratpsinghbhadoria/tasktrack`
3. Add environment variables:
   - `DATABASE_URL` — PostgreSQL connection string
   - `JWT_SECRET` — random secret (use `openssl rand -base64 32`)
4. Deploy and visit `/api/health` to verify

Full guide: `docs/DEPLOYMENT.md`

---

## 📄 License

MIT License — see `LICENSE` file (add if needed).

---

## 👨‍💻 Author

**Jay Pratap Singh Bhadoria**  
Final Year Student — Information Technology  
GitHub: https://github.com/jaypratpsinghbhadoria  
LinkedIn: https://linkedin.com/in/jay-pratap-singh-bhadoria
