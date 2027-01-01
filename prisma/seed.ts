import { config } from "dotenv";
config({ path: ".env.local" });

if (process.env.NODE_ENV === "production" || process.env.VERCEL_ENV === "production") {
  console.error("Refusing to seed production database.");
  process.exit(1);
}

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Clear existing data (idempotent seed)
  await prisma.caseStudySection.deleteMany();
  await prisma.project.deleteMany();
  await prisma.decisionLogEntry.deleteMany();
  await prisma.service.deleteMany();

  // ---- Projects ----
  const projects = [
    {
      slug: "life-os",
      title: "Life OS",
      tagline: "A personal operating system for habits, tasks, goals, and daily reflection.",
      status: "shipped",
      isPrivate: false,
      repoUrl: "https://github.com/AbanoubGeorge/my-task-website",
      liveUrl: "https://my-task-website.onrender.com/",
      techStack: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "Socket.IO", "NextAuth"],
      problem:
        "Personal productivity tools are fragmented — habits in one app, tasks in another, journaling in a third. The goal was a single system that unifies them and syncs in real time across devices.",
      constraints:
        "One developer, no budget for paid infrastructure, must run on free hosting, must handle real-time sync without a managed WebSocket service.",
      architecture:
        "Next.js 16 custom server wrapping Socket.IO, Prisma 7 with the pg driver adapter, PostgreSQL, NextAuth with JWT strategy. The socket layer authenticates via a short-lived JWT minted from the NextAuth session and verified in the Socket.IO handshake middleware — the client never sends a userId.",
      hardestProblem:
        "The real-time layer initially bypassed the auth model: the client sent a userId in the join-room event and the server trusted it. Fixing it meant minting a short-lived JWT from the NextAuth session, verifying it in the Socket.IO handshake middleware, and deriving the userId server-side for both room assignment and event payloads.",
      results:
        "Shipped and deployed. Real-time task sync across tabs and devices, per-user data isolation enforced at the socket layer, and a migration history baselined so schema changes no longer trigger drift-reset prompts.",
      whatIdDoDifferently:
        "I would define the widget/widget-event contract earlier — adding the third widget type forced a refactor of the layout engine. I would also add the socket auth from day one instead of retrofitting it.",
      order: 1,
    },
    {
      slug: "urgent-care-ehr",
      title: "Urgent Care Patient Platform",
      tagline: "A HIPAA-first patient platform with a bi-directional EHR bridge.",
      status: "in-development",
      isPrivate: true,
      repoUrl: null,
      liveUrl: null,
      techStack: ["React.js", "Node.js", "PostgreSQL", "AWS", "athenaOne API", "OAuth 2.0 / JWK", "HIPAA"],
      problem:
        "A clinic needed patient-facing appointment booking, pre-visit registration, and a bi-directional API bridge to its EHR — without manual re-entry of patient data.",
      constraints:
        "HIPAA compliance, PHI handling, signed BAAs, immutable audit logs, encryption at rest and in transit, private networking, and an EHR developer program with key-based authentication.",
      architecture:
        "A patient-facing web app, an integration service that speaks OAuth 2.0/JWK to the EHR API, a PostgreSQL data store, and an audit store. The integration layer is idempotent and retry-safe — webhooks and queues handle bi-directional sync.",
      hardestProblem:
        "Reconciling conflicting updates between two systems of record under retries — idempotent writes and a clear conflict-resolution policy were required before any sync could be trusted.",
      results:
        "Compliance groundwork complete (BAAs, risk assessment, EHR developer registration). Cloud infrastructure and the EHR bridge are in progress.",
      whatIdDoDifferently:
        "I would formalize the audit-log schema and the idempotency key strategy before writing the first sync handler — retrofitting them after the first integration pass was more expensive than designing them up front.",
      order: 2,
    },
    {
      slug: "radiology-platform",
      title: "Multi-Site Radiology Platform",
      tagline: "Three patient-facing properties for an ultrasound-focused radiology practice, sharing one integration backbone.",
      status: "in-design",
      isPrivate: true,
      repoUrl: null,
      liveUrl: null,
      techStack: ["React.js", "Node.js", "SQL", "Square API", "Bi-Directional EHR", "Multi-Site Architecture", "Subscriptions"],
      problem:
        "One radiology practice needed three distinct patient-facing web properties — scheduling and payments, a boutique presence, and a results/records portal — each with its own job but sharing one integration backbone.",
      constraints:
        "Multi-site architecture, payment processing via Square, subscription/membership track, bi-directional EHR integration, and patient access to reports and chart data.",
      architecture:
        "Three frontends sharing a common API layer and integration service. The scheduling site handles bookings and Square-powered checkout; the boutique site is content-led with inquiry flows; the records portal exposes bi-directional EHR data and patient reports.",
      hardestProblem:
        "Designing a multi-site architecture where three properties share an integration backbone without coupling their release cycles — the shared service boundary had to be defined before any of the three sites could be built independently.",
      results:
        "In design phase. The architecture and service boundaries are defined; implementation has not started.",
      whatIdDoDifferently:
        "I would define the shared service contract (API schema, auth model) before starting any of the three frontends — the contract is the dependency, not the UI.",
      order: 3,
    },
    {
      slug: "nonprofit-platform",
      title: "Nonprofit Community Platform",
      tagline: "A complete digital home for a nonprofit — dynamic theming, newsletter engine, messaging, and live calendar sync.",
      status: "shipped",
      isPrivate: false,
      repoUrl: null,
      liveUrl: null,
      techStack: ["Full-Stack Build", "Dynamic Theming", "Newsletter Engine", "Messaging System", "Live Calendar Sync", "Linked Events"],
      problem:
        "A nonprofit needed a platform, not a brochure site — dynamic theming that shifts with campaigns, a newsletter system, internal messaging, linked events, and a calendar synced with stakeholders' connected calendars.",
      constraints:
        "Custom background theming driven by campaigns, newsletter delivery, messaging, and live calendar synchronization with external calendars.",
      architecture:
        "A full-stack web application with a theming layer, a newsletter engine, a messaging system, and a calendar service that syncs with external calendar providers.",
      hardestProblem:
        "Keeping the calendar in live sync with stakeholders' connected calendars without polling — event linkage and sync state had to be modeled carefully to avoid duplicate events.",
      results:
        "Delivered. The platform is live with dynamic theming, newsletter, messaging, and live calendar sync.",
      whatIdDoDifferently:
        "I would model the calendar sync state (last-synced token, event mapping) before the first sync pass — the initial version duplicated a few events on re-sync.",
      order: 4,
    },
    {
      slug: "newagextech",
      title: "New A.G.E X Tech",
      tagline: "This site — a full-stack business site built with React Router framework mode, Prisma, and Vercel.",
      status: "shipped",
      isPrivate: false,
      repoUrl: "https://github.com/AbanoubGeorge/newagextech",
      liveUrl: "https://newagextech.com",
      techStack: ["React Router v7", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "Vercel", "Tailwind CSS v4"],
      problem:
        "The business needed a site that is both a portfolio and a demonstration of full-stack capability — SEO-friendly, fast, and built to grow into a client portal.",
      constraints:
        "Must be statically prerendered for SEO, must run on Vercel's free tier, must keep the database layer separate from the dashboard project's Neon instance.",
      architecture:
        "React Router v7 framework mode with ssr:false and a dynamic prerender() that reads project slugs from Prisma at build time. Per-route meta() exports, JSON-LD structured data, dynamic sitemap.xml, robots.txt, and llms.txt as resource routes. Prisma Postgres via Vercel Marketplace.",
      hardestProblem:
        "Making prerendering work with a database-backed dynamic route under ssr:false — the loader on /work/:slug requires a matching prerender path, and the prerender path comes from the database, which must be reachable at build time.",
      results:
        "Shipped. Static HTML for every public route, dynamic sitemap generated from the database, per-route meta and JSON-LD, and a build pipeline that runs prisma generate before react-router build.",
      whatIdDoDifferently:
        "I would add the debug logging for the prerender() query from the start — the try/catch hid the real error for several deploy cycles.",
      order: 5,
    },
  ];

  for (const project of projects) {
    await prisma.project.create({ data: project });
  }

  // ---- Decision log entries ----
  await prisma.decisionLogEntry.createMany({
    data: [
      {
        title: "Custom Node server for Socket.IO instead of serverless functions",
        context: "The live OS app needed real-time task sync across tabs and devices.",
        options: "Use Next.js route handlers with polling; use a managed WebSocket service; run a custom Node server wrapping Next.js + Socket.IO.",
        choice: "Custom Node server (socket-server.js) wrapping Next.js + Socket.IO, deployed to Render.",
        tradeoff: "Vercel serverless functions cannot host a persistent WebSocket server, so the app runs on Render's free tier (sleeps after 15 minutes idle) instead of Vercel.",
        outcome: "Real-time sync works across tabs and devices; the free-tier sleep is acceptable for a demo.",
        project: "life-os",
        order: 1,
      },
      {
        title: "JWT handshake verification for the Socket.IO layer",
        context: "The socket server initially trusted a client-supplied userId in the join-room event.",
        options: "Trust the client userId; use NextAuth session cookies on the socket handshake; mint a short-lived JWT from the session and verify it in middleware.",
        choice: "Mint a short-lived JWT from the NextAuth session via /api/socket-token, verify it in the Socket.IO handshake middleware, and derive userId server-side.",
        tradeoff: "Extra route and a token fetch before connecting; in exchange, the real-time layer respects the auth model and clients cannot impersonate a userId.",
        outcome: "Unauthenticated and forged-token connections are rejected at the handshake; room assignment is server-derived.",
        project: "life-os",
        order: 2,
      },
      {
        title: "Baseline the Prisma migration history instead of resetting the database",
        context: "Prisma 7's migrate dev reported drift because the database had tables that were not in the migration history.",
        options: "Run prisma migrate reset (data loss); baseline the history with an init migration and migrate deploy.",
        choice: "Baseline with 0_init, then apply the DailyOverview index fix via migrate deploy.",
        tradeoff: "Manual migration authoring instead of migrate dev's generated migrations; in exchange, no data loss and a clean history going forward.",
        outcome: "No data loss, migrations applied, and the index fix (userId, date compound unique) is in both schema and database.",
        project: "life-os",
        order: 3,
      },
      {
        title: "React Router framework mode with ssr:false + dynamic prerender for the business site",
        context: "The business site needs SEO-friendly static HTML for every public route, including database-backed case studies.",
        options: "Vite SPA with BrowserRouter (empty HTML to crawlers); Next.js (heavier, different stack); React Router framework mode with ssr:false and prerender.",
        choice: "React Router v7 framework mode, ssr:false, dynamic prerender() that reads project slugs from Prisma at build time.",
        tradeoff: "Routes with loaders must be matched by a prerender path; actions/headers are prohibited under ssr:false. In exchange, every public route ships static HTML and per-route meta/JSON-LD.",
        outcome: "Static HTML for all public routes, dynamic sitemap from the database, per-route meta and canonical URLs.",
        project: "newagextech",
        order: 4,
      },
      {
        title: "Prisma Postgres via Vercel Marketplace instead of reusing Neon",
        context: "The business site needed a database, and the dashboard project already used Neon.",
        options: "Reuse the Neon instance (one fewer service); provision Prisma Postgres via Vercel Marketplace (billed through Vercel, native integration).",
        choice: "Prisma Postgres via Vercel Marketplace, with a separate database from the dashboard's Neon instance.",
        tradeoff: "A second database service to manage; in exchange, clean separation between the portfolio and the dashboard, and native Vercel integration for env vars.",
        outcome: "Database provisioned and connected; env vars set for Production, Preview, and Development.",
        project: "newagextech",
        order: 5,
      },
    ],
  });

  // ---- Services ----
  await prisma.service.createMany({
    data: [
      {
        name: "Websites & Web Apps",
        description: "Marketing sites, portals, dashboards, and full SaaS products — fast, responsive, and maintained like production systems from day one.",
        bullets: ["Marketing sites", "Portals & dashboards", "Full SaaS products", "Performance & accessibility"],
        order: 1,
      },
      {
        name: "Mobile Apps",
        description: "iOS & Android apps from a single codebase — native feel, app-store ready.",
        bullets: ["Cross-platform", "App-store ready", "Offline-first", "Push notifications"],
        order: 2,
      },
      {
        name: "Healthcare Platforms",
        description: "HIPAA-first patient portals: booking, registration, secure data flows, audit trails. Compliance engineered in, not bolted on.",
        bullets: ["HIPAA-first architecture", "Patient portals", "Audit trails", "Secure data flows"],
        order: 3,
      },
      {
        name: "API & EHR Integrations",
        description: "Bi-directional bridges to EHRs and business systems — OAuth 2.0, webhooks, queues, idempotent writes, retry-safe by design.",
        bullets: ["Bi-directional sync", "OAuth 2.0 / JWK", "Webhooks & queues", "Idempotent writes"],
        order: 4,
      },
      {
        name: "E-Commerce & Payments",
        description: "Storefronts, checkout, subscriptions, and payment integrations built to convert, scale, and hand off cleanly.",
        bullets: ["Storefronts & checkout", "Subscriptions", "Payment integrations", "Conversion optimization"],
        order: 5,
      },
    ],
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });