# Entity Relationship Diagram

## Database Schema Overview

TaskTrack uses a normalized relational schema with 8 core entities and indexed relationships for efficient querying.

## Entity Definitions

| Entity | Description | Key Attributes |
|--------|-------------|----------------|
| **User** | System users (ADMIN / MEMBER roles) | id, name, email, passwordHash, role, createdAt |
| **Project** | Container for tickets | id, name, key, description, ownerId, createdAt |
| **ProjectMember** | Junction table for project membership | id, projectId, userId, role, createdAt |
| **Ticket** | Issue/task entity | id, projectId, title, description, status, priority, reporterId, assigneeId, dueDate, createdAt |
| **Comment** | Ticket comments | id, ticketId, authorId, body, createdAt |
| **Label** | Categorization labels | id, name, color |
| **TicketLabel** | Junction table for ticket labeling | ticketId, labelId |
| **ActivityLog** | Audit trail of all actions | id, actorId, entity, entityId, action, metadata, createdAt |

## Entity Relationships

```
User 1 ──< ProjectMember >── 1 Project
User 1 ──< Ticket          >── 1 Ticket (reporter)
User 1 ──< Ticket          >── 1 Ticket (assignee, optional)
User 1 ──< Comment         >── 1 Comment (author)
User 1 ──< ActivityLog     >── 1 ActivityLog (actor)

Project 1 ──< ProjectMember >── 1 User
Project 1 ──< Ticket       >── 1 Ticket
Project 1 ──< ActivityLog  >── 1 ActivityLog

Ticket 1 ──< Comment       >── 1 Comment
Ticket 1 ──< TicketLabel   >── 1 Label
Ticket 1 ──< ActivityLog   >── 1 ActivityLog

Label 1 ──< TicketLabel    >── 1 Ticket
```

## Database Indexes

| Table | Index | Purpose |
|-------|-------|---------|
| Project | ownerId | Fast project lookup by owner |
| Ticket | projectId, status | Filter tickets by project + status |
| Ticket | projectId, priority | Filter tickets by project + priority |
| Ticket | assigneeId | Find tickets assigned to user |
| Ticket | createdAt | Sort tickets chronologically |
| Comment | ticketId, createdAt | Load comments for a ticket in order |
| ProjectMember | userId | Find user's project memberships |
| ProjectMember | projectId, userId | Unique membership constraint |
| ActivityLog | entity, entityId | Query audit trail per entity |
| ActivityLog | actorId, createdAt | View user's activity history |

## Sample ER Diagram (Mermaid)

```mermaid
erDiagram
    User ||--o{ ProjectMember : "member of"
    User ||--o{ Ticket : "reports"
    User ||--o{ Ticket : "assigned to"
    User ||--o{ Comment : "writes"
    User ||--o{ ActivityLog : "performs"
    Project ||--o{ ProjectMember : "contains"
    Project ||--o{ Ticket : "has"
    Project ||--o{ ActivityLog : "logs"
    Ticket ||--o{ Comment : "receives"
    Ticket ||--o{ TicketLabel : "labeled with"
    Label ||--o{ TicketLabel : "tags"
    Ticket ||--o{ ActivityLog : "logs"

    User {
        string id PK
        string name
        string email UK
        string passwordHash
        enum role
        datetime createdAt
    }
    Project {
        string id PK
        string name
        string key UK
        string description
        string ownerId FK
        datetime createdAt
    }
    Ticket {
        string id PK
        string projectId FK
        string title
        string description
        enum status
        enum priority
        string reporterId FK
        string assigneeId FK
        datetime dueDate
        datetime createdAt
    }
    Comment {
        string id PK
        string ticketId FK
        string authorId FK
        string body
        datetime createdAt
    }
    Label {
        string id PK
        string name UK
        string color
    }
    ActivityLog {
        string id PK
        string actorId FK
        string entity
        string entityId
        string action
        json metadata
        datetime createdAt
    }
```
