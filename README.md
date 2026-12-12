# FixThePhoto CRM

Modern SaaS CRM foundation for FixThePhoto's photo-editing operations.

## Current implementation

The `feat/crm-foundation` branch contains the first Next.js application scaffold and a responsive dashboard UI. The dashboard uses illustrative demo records only. It is not connected to production customers, authentication, a database, file storage, email or payments.

## Product modules

- Overview dashboard
- Clients
- Editing orders
- Free sample trials
- Leads and follow-ups
- Invoices and payment tracking
- Team and permissions
- Reports and activity history

## Technology

- Next.js App Router and React
- TypeScript
- CSS-based responsive Modern SaaS design
- Lucide icons
- Supabase is planned for authentication, PostgreSQL and private file storage in a later phase

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Environment

Copy `.env.example` to `.env.local` when backend integration begins. Do not commit real credentials. Supabase variables are intentionally not configured yet.

## Security and privacy

- This repository is currently public. Change it to **Private** before adding non-public implementation details or any business-sensitive information.
- Never commit real customer names, contact details, images, order files, invoices, passwords, API keys or database credentials.
- Use synthetic data for demos and development.
- Store customer assets in private storage buckets and use short-lived signed URLs.
- Enforce authorization in server-side code and database policies, not only in the UI.
- Keep development, staging and production environments separate.

## Next milestones

1. Review the dashboard UI and establish the design system.
2. Define the data model and Supabase migrations.
3. Add authentication and Admin, Manager, Editor and Sales roles.
4. Implement client and order management.
5. Integrate the existing website free-trial submission without removing or rewriting its current form or language.
6. Add leads, invoicing, reporting, audit history and notifications.
7. Add tests, backups, deployment configuration and security review.

## Demo data notice

All names, counts, amounts and activity entries shown in the initial dashboard are fictional placeholders. Replace them with real database queries only after access controls and privacy protections are implemented.
