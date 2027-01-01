import { Link, useLoaderData } from "react-router";
import { prisma } from "~/lib/db.server";
import type { Route } from "./+types/work";
import Reveal from "~/components/Reveal";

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
      order: true,
    },
  });
  return { projects };
}

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "Work | New A.G.E X Tech" },
    {
      name: "description",
      content:
        "Case studies and shipped projects — full-stack web apps, healthcare platforms, and API integrations.",
    },
    { tagName: "link", rel: "canonical", href: "https://newagextech.com/work" },
  ];
}

const statusStyles: Record<string, string> = {
  shipped: "border-green-400/30 text-green-400 bg-green-400/10",
  "in-development": "border-amber-400/30 text-amber-400 bg-amber-400/10",
  "in-design": "border-violet-400/30 text-violet-400 bg-violet-400/10",
};

export default function Work() {
  const { projects } = useLoaderData<typeof loader>();

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">Work</h1>
        <p className="text-gray-400 mt-2 max-w-2xl">
          Case studies and shipped projects. Each one documents the problem,
          the constraints, the architecture, and what I'd do differently.
        </p>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 mt-12">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <Link
              to={`/work/${p.slug}`}
              className="block h-full rounded-2xl border border-white/10 bg-[#0e141b] p-6 transition-colors hover:border-teal-400/40"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <h2 className="text-xl font-semibold">{p.title}</h2>
                <span
                  className={`font-mono text-[10px] px-2 py-1 rounded-full border whitespace-nowrap ${
                    statusStyles[p.status] ??
                    "border-white/10 text-gray-400 bg-white/5"
                  }`}
                >
                  {p.status}
                </span>
              </div>

              <p className="text-sm text-gray-400">{p.tagline}</p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {p.techStack.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-teal-400/10 text-teal-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                {p.isPrivate ? (
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-violet-400/10 text-violet-400">
                    Private engagement
                  </span>
                ) : (
                  <span className="font-mono text-sm text-teal-400">
                    Read case study →
                  </span>
                )}
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      {projects.length === 0 && (
        <p className="text-gray-500 mt-12">No projects published yet.</p>
      )}
    </main>
  );
}