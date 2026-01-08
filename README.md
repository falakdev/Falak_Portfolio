# Falak Portfolio

Professional portfolio built with Next.js and Tailwind CSS. This repository contains a personal portfolio site with a contact form that sends email via an API route.

**Repository:** https://github.com/falakdev/Falak_Portfolio.git

**Contents**
- `app/` — Next.js App Router pages and API routes
- `components/` — React UI components
- `public/` — static assets (profile image located at `public/professional-developer-portrait-dark-theme.jpg`)

**Features**
- Responsive portfolio layout
- Contact form that POSTs to `app/api/email/route.ts` and sends email via SMTP (or Ethereal fallback for local testing)
- Tailwind CSS UI with component library

**Prerequisites**
- Node.js 18+ (recommended)
- npm (or pnpm/yarn)

**Local Setup**

1. Install dependencies

```bash
npm install
```

2. Create environment variables (optional: for sending real emails)

Create a `.env.local` in the project root with the following variables if you want real SMTP delivery:

```
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-smtp-username
SMTP_PASS=your-smtp-password
EMAIL_TO=you@yourdomain.com
```

If SMTP is not provided, the API route falls back to using an Ethereal test account (no real email delivery; preview URL logged back in the API response).

3. Run the dev server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

**Profile Image**
- The site references `public/professional-developer-portrait-dark-theme.jpg`. To replace it, copy your photo to that path and restart the dev server (or clear `.next`).

**Contact Form / Email API**
- POST endpoint: `POST /api/email`
- Request body JSON: `{ "name": "", "email": "", "subject": "", "message": "" }`
- Example curl (local test):

```bash
curl -X POST http://localhost:3000/api/email \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test","email":"test@example.com","subject":"Hello","message":"Hi!"}'
```

If using no SMTP config, the response will include an Ethereal preview URL.

**Replacing 'Vercel' mentions**
- This fork replaces platform-specific mentions with generic terms (e.g., "cloud platforms"), and removed the `@vercel/analytics` usage from `app/layout.tsx`.

**How to push this repo to GitHub**

If you want me to push the README and other changes to your GitHub repo, I can prepare the commit locally — you will need to run the push with your credentials, or give me permission to push from this environment.

Commands you can run locally to push:

```bash
git add README.md
git commit -m "chore: add README and email API"
git remote add origin https://github.com/falakdev/Falak_Portfolio.git
git branch -M main
git push -u origin main
```

If the remote already exists, skip `git remote add origin` and instead `git push` to your remote branch. Pushing from this environment requires your Git credentials or a configured deploy key.

**Troubleshooting**
- If the profile image doesn't appear, verify the file exists at `public/professional-developer-portrait-dark-theme.jpg` and restart the dev server. You can fetch it directly: `http://localhost:3000/professional-developer-portrait-dark-theme.jpg`.
- If port 3000 is unreachable, check firewall settings and ensure no other process is blocking the port (`netstat -ano | findstr 3000`).

**Next steps I can take for you**
- Attempt to push these changes to `https://github.com/falakdev/Falak_Portfolio.git` from this environment (requires your permission and credentials).
- Replace the profile image with a different filename or update component references.
- Wire a real SMTP provider and test sending a real email.

If you want me to push the changes, reply "push" and tell me whether you prefer I attempt to push now (I will prompt for any required credentials or describe the exact error if it fails).

---
Generated on 2026-01-08
<<<<<<< HEAD
# Falak Portfolio

This is a personal portfolio built with Next.js (App Router), React 19, Tailwind CSS and a small set of UI components.

## Features

- Landing / hero section
- Skills, experience, education, projects sections
- Contact form that POSTs to `/api/email` (server route using Nodemailer)
- Toast notifications for success/error
- Uses a local profile image at `public/professional-developer-portrait-dark-theme.jpg`

## Quick start (local)

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Environment variables

Create a `.env.local` in the project root to configure SMTP (optional). If no SMTP is provided the contact route will fall back to an ephemeral Ethereal account used for local testing.

Required/optional variables:

- `SMTP_HOST` (optional) — SMTP server host
- `SMTP_PORT` (optional) — SMTP port (e.g. 587)
- `SMTP_USER` (optional) — SMTP username
- `SMTP_PASS` (optional) — SMTP password
- `EMAIL_TO` (optional) — Destination email for contact form; if omitted, `SMTP_USER` will be used

Example `.env.local`:

```
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=user@example.com
SMTP_PASS=supersecret
EMAIL_TO=me@example.com
```

## Contact form

The contact form in the site POSTs to `POST /api/email`. Locally, if you don't configure SMTP, the server uses a test Ethereal account and the API will return a `previewUrl` you can open to view the message.

## Notes

- I removed explicit references to Vercel from the site copy and removed `@vercel/analytics` usage in `app/layout.tsx`.
- The profile image is `public/professional-developer-portrait-dark-theme.jpg`; replace it with your preferred image to update the homepage.

## Deploy

Push to GitHub and deploy using your preferred provider. If you want me to push the current repository to `https://github.com/falakdev/Falak_Portfolio.git` I will attempt to do that next (you may need to provide credentials or a PAT if required).

---

If you want I can:
- Push these changes to the repo URL you provided
- Create a `.env.example` file
- Add a short deployment guide for Vercel/GitHub Actions

Tell me which you'd like next.

