# Manasvi Bhargava — Developer, AI & Data Science Portfolio

Production-ready personal portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Dark Editorial Architecture**: Deep charcoal palette (`#07080d`) with violet/blue accents, `Geist Sans` + `Geist Mono` typography, restrained motion, and responsive mobile drawer.
- **Verified Project Showcase (`src/data/projects.ts`)**: Interactive category filtering (`All`, `Full-Stack & AI`, `AI & Voice / RAG`, `Data & BI`), modal detail views, and dedicated SEO case-study routes (`/projects/[slug]`).
- **Live Server-Side GitHub Sync (`src/lib/github.ts`)**: Fetches repository metadata and language distribution for `github.com/Manasvi2529` on the server (with optional `GITHUB_TOKEN` and graceful fallback).
- **Working Contact Route (`src/app/api/contact/route.ts`)**: Validated JSON API supporting Resend or Web3Forms email delivery, anti-spam honeypot protection, and an honest `mailto:` fallback when server email credentials are not set.
- **SEO & Accessibility**: Open Graph & Twitter metadata, `Person` JSON-LD schema, `sitemap.xml`, `robots.txt`, custom SVG favicon, and `next/image` optimization.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
npm test
```

## Environment Variables (`.env.local` / Vercel)

| Variable | Required | Purpose |
| --- | --- | --- |
| `GITHUB_TOKEN` | Optional | Server-only GitHub PAT to raise API rate limits (60 → 5,000 req/hr). Never prefix with `NEXT_PUBLIC_`. |
| `RESEND_API_KEY` | Recommended | Enables server-side email delivery via Resend in `/api/contact`. |
| `CONTACT_TO_EMAIL` | Optional | Recipient inbox (defaults to `bhargavamanasvii@gmail.com`). |
| `CONTACT_FROM_EMAIL` | Optional | Verified Resend sender identity (defaults to `onboarding@resend.dev` for testing). |
| `WEB3FORMS_ACCESS_KEY` | Alternative | Alternative zero-domain contact form delivery if not using Resend. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL used for Open Graph, `sitemap.xml`, and `robots.txt`. |

## Deploying to Vercel

1. **Initialize Git & Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/Manasvi2529/portfolio.git
   git push -u origin main
   ```
2. **Import into Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new) and import the `Manasvi2529/portfolio` repository.
   - Framework Preset is auto-detected as **Next.js**.
3. **Configure Environment Variables**:
   - In Vercel Project Settings → **Environment Variables**, add `RESEND_API_KEY` (or `WEB3FORMS_ACCESS_KEY`), `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`, and optionally `GITHUB_TOKEN`.
4. **Deploy & Connect Custom Domain**:
   - Click **Deploy**.
   - To attach a custom domain later, go to **Settings → Domains**, add your domain, configure the `A` / `CNAME` DNS records shown by Vercel, and update `NEXT_PUBLIC_SITE_URL`.

## Maintaining Content

- Profile, headline, and contact links: `src/data/profile.ts`
- Skill categories: `src/data/skills.ts`
- Projects, descriptions, and deployment links: `src/data/projects.ts`
- Timeline & certifications: `src/data/experience.ts`
- Resume PDF & photo: `public/resume.pdf` and `public/images/profile.jpg`
