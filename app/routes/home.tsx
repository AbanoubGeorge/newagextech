import { Link, useLoaderData } from "react-router";
import { prisma } from "~/lib/db.server";
import type { Route } from "./+types/home";
import ParticleBackground from "~/components/ParticleBackground";
import Reveal from "~/components/Reveal";
import MagneticButton from "~/components/MagneticButton";
import TechMarquee from "~/components/TechMarquee";

export async function loader() {
  const projects = await prisma.project.findMany({
    orderBy: { order: "asc" },
    select: {
      slug: true,
      title: true,
      tagline: true,
      techStack: true,
      status: true,
      isPrivate: true,
    },
    take: 3,
  });
  return { projects };
}

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "New A.G.E X Tech — Boutique Software Engineering" },
    {
      name: "description",
      content:
        "New A.G.E X Tech — full-stack web applications, API integrations, and technical consulting. Built by Abanoub George.",
    },
    { tagName: "link", rel: "canonical", href: "https://newagextech.com/" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "New A.G.E Xclusive Tech, LLC",
        url: "https://newagextech.com",
        description:
          "Boutique software engineering — full-stack web apps, API integrations, and technical consulting.",
        founder: {
          "@type": "Person",
          name: "Abanoub George",
        },
      },
    },
  ];
}

const PROCESS = [
  {
    num: "01 /",
    title: "Discover",
    body: "Consultative intake — workflow analysis, stakeholder conversations, honest scoping. I learn how your operation runs before proposing how it should run online.",
  },
  {
    num: "02 /",
    title: "Plan",
    body: "Strategic planning with milestones, deliverables, and budgets. Organized workstreams, clear delegation when specialists are involved.",
  },
  {
    num: "03 /",
    title: "Build",
    body: "Agile sprints with regular demos. Requirements evolve — I adapt fast and solve constraints creatively instead of stalling.",
  },
  {
    num: "04 /",
    title: "Deliver",
    body: "Launch, training, documentation, and support — including presenting to your team or board so everyone owns the result.",
  },
];

const SERVICES = [
  {
    title: "Websites & Web Apps",
    body: "Marketing sites, portals, dashboards, and full SaaS products — fast, responsive, and maintained like production systems from day one.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "Mobile Apps",
    body: "iOS & Android apps from a single codebase — native feel, app-store ready.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    title: "Healthcare Platforms",
    body: "HIPAA-first patient portals: booking, registration, secure data flows, audit trails. Compliance engineered in, not bolted on.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "API & EHR Integrations",
    body: "Bi-directional bridges to EHRs and business systems — OAuth 2.0, webhooks, queues, idempotent writes, retry-safe by design.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    title: "E-Commerce & Payments",
    body: "Storefronts, checkout, subscriptions, and payment integrations built to convert, scale, and hand off cleanly.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
];

export default function Home() {
  const { projects } = useLoaderData<typeof loader>();

  return (
    <>
      <ParticleBackground />

      {/* ===== HERO ===== */}
      <section className="relative max-w-6xl mx-auto px-6 pt-24 pb-16">
        <Reveal>
          <div className="inline-flex items-center gap-2 font-mono text-xs text-gray-400 border border-white/10 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for new projects
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="font-mono text-sm text-gray-400 mb-4">
            $ whoami → <span className="text-teal-400">New A.G.E X Tech</span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08]">
            Websites. Web apps.
            <br />
            Mobile apps.{" "}
            <span className="bg-gradient-to-r from-teal-400 to-violet-400 bg-clip-text text-transparent">
              Built right.
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="max-w-2xl mt-6 text-lg text-gray-400">
            I'm{" "}
            <strong className="text-gray-100">Abanoub George</strong> — a full-stack
            developer who ships end to end: frontends, backends, mobile, integrations,
            and infrastructure. My edge is{" "}
            <strong className="text-gray-100">consultative</strong> — I analyze how
            your business actually works before writing a line of code. My proving
            ground?{" "}
            <strong className="text-gray-100">
              HIPAA-compliant healthcare platforms
            </strong>{" "}
            and live EHR integrations, where "good enough" isn't an option.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex flex-wrap gap-4 mt-8">
            <MagneticButton
              href="/contact"
              className="font-mono text-sm px-6 py-3 rounded-lg bg-teal-400 text-[#04211c] font-semibold hover:shadow-[0_8px_30px_rgba(45,212,191,0.35)]"
            >
              Start a project →
            </MagneticButton>
            <MagneticButton
              href="https://github.com/AbanoubGeorge"
              className="font-mono text-sm px-6 py-3 rounded-lg border border-white/10 text-gray-100 hover:border-teal-400 hover:text-teal-400"
            >
              GitHub
            </MagneticButton>
          </div>
        </Reveal>
      </section>

      {/* ===== TECH MARQUEE ===== */}
      <TechMarquee />

      {/* ===== FEATURED WORK ===== */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <Reveal>
          <div className="font-mono text-sm text-teal-400 flex items-center gap-3 mb-8">
            01 — selected work
            <span className="h-px flex-1 bg-white/10" />
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <Link
                to={`/work/${p.slug}`}
                className="block h-full rounded-2xl border border-white/10 bg-[#0e141b] p-6 transition-colors hover:border-teal-400/40"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <span className="font-mono text-[10px] px-2 py-1 rounded-full border border-green-400/30 text-green-400 bg-green-400/10 whitespace-nowrap">
                    {p.status}
                  </span>
                </div>
                <p className="text-sm text-gray-400">{p.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {p.techStack.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-teal-400/10 text-teal-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4">
  {p.isPrivate ? (
    <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-violet-400/10 text-violet-400">
      Private engagement
    </span>
  ) : (
    <span className="font-mono text-sm text-teal-400">Read case study →</span>
  )}
</div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-8">
            <Link
              to="/work"
              className="font-mono text-sm text-gray-400 hover:text-teal-400 transition-colors"
            >
              View all work →
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ===== ABOUT SHORT ===== */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <Reveal>
          <div className="font-mono text-sm text-teal-400 flex items-center gap-3 mb-8">
            02 — about
            <span className="h-px flex-1 bg-white/10" />
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <Reveal>
            <div className="space-y-4 text-gray-400">
              <p>
                <strong className="text-gray-100">
                  One developer, the whole pipeline.
                </strong>{" "}
                Discovery, strategy, design, code, infrastructure, deployment — no
                handoffs, no lost context. And a consultant's habit: understanding the
                business before touching the keyboard.
              </p>
              <p>
                <strong className="text-gray-100">Fluent across the stack.</strong>{" "}
                React.js and Angular on the front end; Node.js, Python, Java, C#/.NET,
                and PHP behind it; SQL underneath.
              </p>
              <p>
                If I can build systems that legally and safely move patient records
                between an EHR and a patient's phone at 2am, your project is very much
                in my comfort zone.
              </p>
              <Link
                to="/about"
                className="inline-block font-mono text-sm text-teal-400 hover:underline mt-2"
              >
                More about me →
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "13", label: "languages & frameworks in the toolbox" },
                { num: "5", label: "client builds live & on the roadmap" },
                { num: "100%", label: "custom code — zero templates" },
                { num: "1", label: "developer, end to end" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-[#0e141b] p-6 text-center"
                >
                  <div className="font-mono text-3xl font-medium bg-gradient-to-r from-teal-400 to-violet-400 bg-clip-text text-transparent">
                    {s.num}
                  </div>
                  <div className="text-xs text-gray-500 mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <Reveal>
          <div className="font-mono text-sm text-teal-400 flex items-center gap-3 mb-8">
            03 — how I work
            <span className="h-px flex-1 bg-white/10" />
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 bg-[#0e141b] p-6">
                <div className="font-mono text-xs text-violet-400 mb-4">
                  {step.num}
                </div>
                <h4 className="font-semibold mb-2">{step.title}</h4>
                <p className="text-sm text-gray-400">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== SERVICES COMPACT ===== */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <Reveal>
          <div className="font-mono text-sm text-teal-400 flex items-center gap-3 mb-8">
            04 — what I build
            <span className="h-px flex-1 bg-white/10" />
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-white/10 bg-[#0e141b] p-6 transition-colors hover:border-teal-400/35">
                <div className="text-teal-400 mb-4">{s.icon}</div>
                <h4 className="font-semibold mb-2">{s.title}</h4>
                <p className="text-sm text-gray-400">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-8">
            <Link
              to="/services"
              className="font-mono text-sm text-gray-400 hover:text-teal-400 transition-colors"
            >
              All services →
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ===== CONTACT CTA ===== */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
            A clinic. A startup.
            <br />
            A nonprofit.{" "}
            <span className="bg-gradient-to-r from-teal-400 to-violet-400 bg-clip-text text-transparent">
              An idea.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-gray-400 mt-4 mb-8">
            Tell me what you're building — I'll tell you how I'd ship it.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <MagneticButton
            href="/contact"
            className="font-mono text-base px-8 py-4 rounded-lg bg-gradient-to-r from-teal-400 to-violet-400 text-[#071018] font-semibold"
          >
            Start a conversation →
          </MagneticButton>
        </Reveal>
      </section>
    </>
  );
}