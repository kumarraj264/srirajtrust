# Deployment Guide — Sri Raj Trust Hospital

## Architecture Overview
- **Frontend & API:** Next.js 15 (App Router, TypeScript, Tailwind CSS)
- **Database:** Dual-mode storage in `src/lib/submissions.ts`:
  - **Production (PostgreSQL):** When `DATABASE_URL` is set (Neon, Supabase, Vercel Postgres, or any PostgreSQL instance), tables (`appointments`, `enquiries`, `careers`) are created automatically on first request.
  - **Local Development:** When `DATABASE_URL` is unset, submissions are persisted locally in `data/submissions.json`.
- **Email Notifications:** Resend (`RESEND_API_KEY`) sends formatted emails to `HOSPITAL_CONTACT_EMAIL` (`srthospital@gmail.com`) on every appointment, contact, admission, or career submission.
- **Resume Storage:** Career resume uploads are persisted in private **Vercel Blob** (`BLOB_READ_WRITE_TOKEN`) when deployed on Vercel, or in `data/resumes/` in local dev.
- **Health Check:** `GET /api/health` reports `{ ok: true, service, storage, emailConfigured, blobConfigured, adminConfigured, timestamp }`.
- **Admin Dashboard:** `/admin` (protected by `ADMIN_PASSWORD` and an `httpOnly` session cookie; `ADMIN_PASSWORD` is required in production).

---

## Option 1: Deploy to Vercel (Recommended)

1. **Provision a PostgreSQL Database** (e.g., Neon or Supabase from the Vercel Marketplace) and copy the `DATABASE_URL`.
2. **Set Environment Variables** in Vercel Project Settings → Environment Variables:
   - `DATABASE_URL` = your PostgreSQL connection string
   - `ADMIN_PASSWORD` = strong password for `/admin`
   - `RESEND_API_KEY` = your Resend API key
   - `HOSPITAL_CONTACT_EMAIL` = `srthospital@gmail.com`
   - `RESEND_FROM_EMAIL` = verified sender address in Resend
3. **Deploy:**
   ```bash
   vercel --prod
   ```
   *(Configured in `vercel.json` for `bom1` Mumbai region for lowest latency in Patna/India.)*
4. **Connect Domain:** Add `srirajtrusthospital.com` and `www.srirajtrusthospital.com` in Vercel → Domains and update DNS records.

---

## Option 2: Self-Host on VPS / Node.js Server

1. Build the production bundle:
   ```bash
   npm install
   npm run build
   ```
2. Create `.env.local` from `.env.example` with your `DATABASE_URL`, `ADMIN_PASSWORD`, and `RESEND_API_KEY`.
3. Start with PM2 or systemd:
   ```bash
   npm run start
   ```
4. Place Nginx/Caddy in front with HTTPS (`srirajtrusthospital.com`) proxying to `localhost:3000`.
