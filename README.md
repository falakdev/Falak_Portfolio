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

