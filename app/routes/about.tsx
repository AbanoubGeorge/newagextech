import Reveal from "~/components/Reveal";
import type { Route } from "./+types/about";

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "About | New A.G.E X Tech" },
    {
      name: "description",
      content:
        "About Abanoub George and New A.G.E X Tech — one developer, the whole pipeline. Full-stack, consultative, healthcare-grade.",
    },
    { tagName: "link", rel: "canonical", href: "https://newagextech.com/about" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Abanoub George",
        jobTitle: "Full-Stack Software Engineer",
        worksFor: {
          "@type": "Organization",
          name: "New A.G.E Xclusive Tech, LLC",
        },
        url: "https://newagextech.com/about",
      },
    },
  ];
}

const STATS = [
  { num: "13", label: "languages & frameworks in the toolbox" },
  { num: "5", label: "client builds live & on the roadmap" },
  { num: "100%", label: "custom code — zero templates" },
  { num: "1", label: "developer, end to end" },
];

const STACK = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React.js", "Angular"] },
  {
    group: "Backend & Data",
    items: ["Node.js", "Python", "Java", "C# / .NET", "C++", "PHP", "SQL"],
  },
  { group: "Tools & Platforms", items: ["GitHub", "Square", "Microsoft Office"] },
  {
    group: "Currently Building With",
    items: ["AWS", "athenaOne API", "OAuth 2.0 / JWK", "HIPAA-Compliant Architecture"],
  },
];

export default function About() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">About</h1>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-10 mt-12 items-start">
        <Reveal>
          <div className="space-y-4 text-gray-400">
            <p>
              <strong className="text-gray-100">One developer, the whole pipeline.</strong>{" "}
              Discovery, strategy, design, code, infrastructure, deployment — no
              handoffs, no lost context. And a consultant's habit: understanding the
              business before touching the keyboard.
            </p>
            <p>
              <strong className="text-gray-100">Fluent across the stack.</strong>{" "}
              React.js and Angular on the front end; Node.js, Python, Java, C#/.NET,
              and PHP behind it; SQL underneath. Comfortable presenting to boards,
              collaborating with teams, and adapting fast when reality shifts the plan.
            </p>
            <p>
              If I can build systems that legally and safely move patient records
              between an EHR and a patient's phone at 2am, your project is very much
              in my comfort zone.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((s) => (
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

      <Reveal delay={0.1}>
        <div className="mt-16">
          <div className="font-mono text-sm text-teal-400 flex items-center gap-3 mb-8">
            Stack
            <span className="h-px flex-1 bg-white/10" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {STACK.map((group) => (
              <div key={group.group}>
                <h3 className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-3">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-teal-400/10 text-teal-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </main>
  );
}