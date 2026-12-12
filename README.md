# FixThePhoto CRM

A modern CRM foundation for FixThePhoto's photo-editing operations.

## Product direction

- Modern SaaS interface
- Admin and team access
- Client, order, free-trial, lead, invoice, team and reporting modules
- Secure-by-default architecture planned around Next.js, TypeScript and Supabase

## Current status

This repository starts with a front-end dashboard prototype. All dashboard records and metrics are illustrative demo data; there is no production customer data, authentication, database connection, file upload or payment processing yet.

## Getting started

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

Copy `.env.example` to `.env.local` when backend integration begins. Never commit real credentials.

## Planned implementation phases

1. Foundation: app shell, design system, authentication and database schema.
2. Clients and orders: client records, editing instructions, deadlines and status history.
3. Free trials: submission intake, assignment, QA, delivery and conversion tracking.
4. Leads and sales: pipeline, sources and follow-up activities.
5. Invoices and reports: billing records, payment tracking and operational analytics.
6. Security and launch: role-based access, row-level security, testing, backups and deployment.

## Security notes

- Do not add real client images, personal information, credentials or API keys to this repository.
- Use private storage buckets and signed URLs for customer files.
- Enforce permissions in the backend and database, not only in the UI.
- Use synthetic data for development and demos.
