# New A.G.E X Tech

The business website for **New A.G.E Xclusive Tech, LLC** — a boutique software engineering practice building full-stack web applications, API integrations, and technical consulting.

**Live:** [newagextech.com](https://newagextech.com)

---

## Stack

| Layer | Technology |
|---|---|
| Framework | React Router v7 (framework mode, `ssr: false` + `prerender`) |
| UI | React 19, TypeScript, Tailwind CSS v4 |
| Data | Prisma 7 + Prisma Postgres (Vercel Marketplace) |
| Email | Resend (contact form notifications) |
| Hosting | Vercel (static client + serverless functions) |
| Validation | Zod |

## Architecture

This is a **statically prerendered React Router app with two serverless functions** for the contact form and project data.

```text
Browser
  |
  +-- Static HTML/JS/CSS from Vercel CDN (build/client)
  |     +-- /, /work, /services, /about, /decision-log, /contact
  |     +-- /work/<slug> — case studies, prerendered from Prisma at build time
  |
  +-- POST /api/contact   --> Vercel Function (api/contact.ts)
  |                           +-- Zod validation
  |                           +-- Prisma -> ContactSubmission
  |                           +-- Resend -> email notification
  |
  +-- GET  /api/projects  --> Vercel Function (api/projects.ts)
                              +-- Prisma -> Project list (clientLoader)
Key decisions
ssr: false + prerender instead of full SSR. The site is a content-driven business site with no per-request server rendering needs. Prerendering every public route to static HTML gives the SEO benefits (crawlers see full content, per-route meta(), JSON-LD, dynamic sitemap) without paying for a Node server on every request.

Dynamic prerender() reads slugs from Prisma at build time. Case study routes (/work/:slug) are enumerated from the database during the build, so each project gets its own static HTML and .data file. Private projects are included in the prerender list but badged as "Private engagement" in the UI.

Contact form as a standalone Vercel Function, not a React Router route. With ssr: false, React Router prohibits action exports (no runtime server to execute them). The contact handler lives at api/contact.ts as a Vercel Function, with an explicit builds + routes config in vercel.json to ensure it's deployed alongside the static client.

Prisma Postgres via Vercel Marketplace. Native Vercel integration, env vars auto-injected, billed through Vercel. Separate database from the dashboard project's Neon instance.

vercel.json explicit API route mappings. The React Router framework preset doesn't auto-discover a root-level api/ folder. The explicit builds + routes config forces api/contact.ts and api/projects.ts to deploy as Node functions, while the catch-all excludes api/, work/, and assets/ so prerendered routes and static assets are served from the filesystem.

Project structure
text
app/
├── root.tsx                  # HTML shell, global meta, Header/Footer
├── routes.ts                 # Route tree
├── routes/
│   ├── home.tsx              # Hero, featured work, about, process, services, CTA
│   ├── work.tsx              # Project grid (loader + clientLoader)
│   ├── work.$slug.tsx        # Case study renderer
│   ├── services.tsx          # Service cards
│   ├── about.tsx             # About, stats, stack
│   ├── decision-log.tsx      # Technical decisions from Prisma
│   ├── contact.tsx           # Contact form → POST /api/contact
│   ├── sitemap[.]xml.tsx     # Dynamic sitemap from Prisma
│   ├── robots[.]txt.tsx      # robots.txt
│   └── llms[.]txt.tsx        # llms.txt for AI crawlers
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ParticleBackground.tsx
│   ├── Reveal.tsx
│   ├── MagneticButton.tsx
│   ├── CursorGlow.tsx
│   ├── ScrollProgress.tsx
│   └── TechMarquee.tsx
└── lib/
    ├── db.server.ts          # Prisma client (server-only)
    └── env.server.ts         # dotenv loader for local dev

api/
├── contact.ts                # POST /api/contact — Zod → Prisma → Resend
└── projects.ts               # GET /api/projects — Prisma project list

prisma/
├── schema.prisma             # Project, CaseStudySection, DecisionLogEntry,
│                             # ContactSubmission, Service
└── seed.ts                   # Projects, decision log, services
Local development
bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Fill in DATABASE_URL, DATABASE_URL_POOLED (from Prisma Postgres)
# RESEND_API_KEY, CONTACT_TO, CONTACT_FROM (for contact form email)

# 3. Generate Prisma client and run migrations
npx prisma generate
npx prisma migrate dev --name init

# 4. Seed the database
npx tsx prisma/seed.ts

# 5. Start the dev server
npm run dev
The dev server runs at http://localhost:5173. The contact form's /api/contact endpoint works locally via vercel dev (which runs react-router dev plus the Vercel function emulator) — use vercel dev if you need to test the contact form locally.

Build
bash
npm run build
This runs prisma generate && react-router build, producing:

build/client/ — static HTML, .data files, JS/CSS assets

build/client/sitemap.xml, robots.txt, llms.txt — resource routes

Deployment
Deployed to Vercel. Environment variables required:

Variable	Purpose
DATABASE_URL	Direct Prisma Postgres connection (migrations)
DATABASE_URL_POOLED	Pooled connection (runtime)
RESEND_API_KEY	Resend API key for contact notifications
CONTACT_TO	Destination email for contact submissions
CONTACT_FROM	Verified sender address on newagextech.com
License
Private — © New A.G.E Xclusive Tech, LLC