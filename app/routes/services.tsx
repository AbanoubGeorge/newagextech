import Reveal from "~/components/Reveal";
import type { Route } from "./+types/services";

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "Services | New A.G.E X Tech" },
    {
      name: "description",
      content:
        "What New A.G.E X Tech builds — web apps, mobile apps, healthcare platforms, API and EHR integrations, and e-commerce.",
    },
    { tagName: "link", rel: "canonical", href: "https://newagextech.com/services" },
  ];
}

const SERVICES = [
  {
    title: "Websites & Web Apps",
    body: "Marketing sites, portals, dashboards, and full SaaS products — fast, responsive, and maintained like production systems from day one.",
    bullets: [
      "Marketing sites",
      "Portals & dashboards",
      "Full SaaS products",
      "Performance & accessibility",
    ],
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
    bullets: ["Cross-platform", "App-store ready", "Offline-first", "Push notifications"],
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
    bullets: [
      "HIPAA-first architecture",
      "Patient portals",
      "Audit trails",
      "Secure data flows",
    ],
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
    bullets: [
      "Bi-directional sync",
      "OAuth 2.0 / JWK",
      "Webhooks & queues",
      "Idempotent writes",
    ],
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
    bullets: [
      "Storefronts & checkout",
      "Subscriptions",
      "Payment integrations",
      "Conversion optimization",
    ],
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">Services</h1>
        <p className="text-gray-400 mt-2 max-w-2xl">
          What New A.G.E X Tech builds — from marketing sites to HIPAA-first
          healthcare platforms and bi-directional EHR integrations.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 mt-12">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <div className="h-full rounded-2xl border border-white/10 bg-[#0e141b] p-6 transition-colors hover:border-teal-400/35">
              <div className="text-teal-400 mb-4">{s.icon}</div>
              <h2 className="text-xl font-semibold mb-2">{s.title}</h2>
              <p className="text-sm text-gray-400 mb-4">{s.body}</p>
              <ul className="space-y-1.5">
                {s.bullets.map((b) => (
                  <li key={b} className="text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-teal-400 mt-0.5">▸</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-16 rounded-2xl border border-white/10 bg-[#0e141b] p-8 text-center">
          <h2 className="text-2xl font-semibold mb-2">
            Not sure which service fits?
          </h2>
          <p className="text-gray-400 mb-6">
            Tell me what you're trying to build — I'll tell you how I'd approach it.
          </p>
          <a
            href="/contact"
            className="inline-block font-mono text-sm px-6 py-3 rounded-lg bg-teal-400 text-[#04211c] font-semibold hover:shadow-[0_8px_30px_rgba(45,212,191,0.35)] transition"
          >
            Start a conversation →
          </a>
        </div>
      </Reveal>
    </main>
  );
}