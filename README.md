# Ayesha Midwife Care (Next.js + Prisma + Admin)

Modern, warm, culturally appropriate midwife website for Pakistan with:
- Public pages: Home, About, Services (+ detail pages), Appointments, Contact, Blog (+ dynamic post routes)
- Admin panel: `/admin` (login, dashboard stats, appointments management, blog CRUD, services CRUD, testimonials CRUD, site settings)
- Database: Prisma (SQLite by default; can switch to Postgres)
- Auth: NextAuth Credentials (admin email/password)
- Server actions + Zod validation for forms

## Tech Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS (v4)
- Prisma + SQLite (default)
- NextAuth (Credentials)

## Getting Started

### 1) Install dependencies
```bash
cd ayesha-midwife-care
npm install
```

### 2) Configure environment variables
Copy `.env.example` to `.env` and update values:
```bash
cp .env.example .env
```

Generate a secret (examples):
```bash
# mac/linux
openssl rand -base64 32
```

Set:
- `NEXTAUTH_SECRET`
- `NEXT_PUBLIC_APP_URL` (usually `http://localhost:3000`)

### 3) Create DB + run migrations + seed
```bash
npm run prisma:migrate
npm run db:seed
```

This creates:
- Default admin user (see `.env`: `DEFAULT_ADMIN_EMAIL` / `DEFAULT_ADMIN_PASSWORD`)
- Default services, testimonials, and one published blog post
- `SiteSettings` record used by the navbar/footer/WhatsApp button
- SQLite file at `prisma/dev.db` (because `DATABASE_URL=file:./dev.db` is relative to `prisma/schema.prisma`)

### 4) Run dev server
```bash
npm run dev
```

Open:
- Public site: `http://localhost:3000`
- Appointment form: `http://localhost:3000/appointments`
- Admin login: `http://localhost:3000/admin/login`

## Admin Panel

Routes:
- `/admin` — dashboard stats
- `/admin/appointments` — filter/update/delete appointments
- `/admin/posts` — create/edit/publish/unpublish/delete blog posts
- `/admin/services` — create/edit/delete services
- `/admin/testimonials` — create/edit/delete testimonials
- `/admin/account` — change login email/password
- `/admin/security` — enable/disable Google Authenticator (TOTP)
- `/admin/settings` — edit midwife name, phone/WhatsApp, email, address, working hours, emergency note

## Prisma Models
Defined in `prisma/schema.prisma`:
- `User` (admin credentials)
- `Appointment` (status: `PENDING | CONFIRMED | CANCELLED | COMPLETED`)
- `BlogPost`
- `Service`
- `Testimonial`
- `SiteSettings`

## Notes
- Contact form currently returns a success message (placeholder). In production, connect it to email/WhatsApp notifications or store messages in DB.
- Password reset emails use SMTP env vars; if SMTP is not configured, the reset email contents are logged to the server console.
- For production, change the seeded admin password and consider using Postgres.

## Useful Commands
```bash
npm run prisma:studio
npm run prisma:generate
npm run lint
npm run build
```
