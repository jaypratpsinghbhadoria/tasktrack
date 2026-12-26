# Deployment Guide

## Production Deployment (Vercel)

### Prerequisites
- GitHub account with push access to `jaypratpsinghbhadoria/tasktrack`
- Vercel account
- PostgreSQL database (Vercel Postgres / Neon / Supabase)

### Step 1: Connect Repository

1. Go to https://vercel.com/new
2. Import repository: `github.com/jaypratpsinghbhadoria/tasktrack`
3. Framework preset: **Next.js**
4. Build Command: `npm run build`
5. Install Command: `npm install`
6. Click **Deploy**

### Step 2: Configure Environment Variables

In Vercel Dashboard → Project Settings → Environment Variables, add:

| Variable | Value | Required |
|----------|-------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `JWT_SECRET` | Random secret string | Yes |

**Generate JWT_SECRET:**
```bash
openssl rand -base64 32
```

**Get DATABASE_URL:**
- Create a database in Vercel **Storage** tab (auto-adds `DATABASE_URL`)
- Or use Neon: https://neon.tech → copy connection string

### Step 3: Database Migrations

Run migrations to initialize the schema:

```bash
# Locally (after setting DATABASE_URL in .env)
npx prisma migrate deploy
```

Or via Vercel CLI:
```bash
vercel env pull .env
npx prisma migrate deploy
```

### Step 4: Verify Deployment

1. Visit `https://<your-project>.vercel.app/api/health`
2. Expected: `{"ok":true,"service":"tasktrack","timestamp":"..."}`

---

## Local Development

```bash
# Clone
git clone https://github.com/jaypratpsinghbhadoria/tasktrack.git
cd tasktrack

# Install
npm install

# Environment
cp .env.example .env
# Edit DATABASE_URL and JWT_SECRET in .env

# Database
npx prisma generate
npx prisma migrate dev --name init

# Run
npm run dev

# Open http://localhost:3000
```

---

## Build Output

- `.next/` — Next.js production build
- `prisma/` — Schema and migrations
- Build succeeds when `prisma generate` runs before `next build`
