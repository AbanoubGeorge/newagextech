import { Link, useLoaderData } from "react-router";
import { prisma } from "~/lib/db.server";
import type { Route } from "./+types/work.$slug";
import Reveal from "~/components/Reveal";

export async function loader({ params }: Route.LoaderArgs) {
  const project = await prisma.project.findUnique({
    where: { slug: params.slug },
    include: { sections: { orderBy: { order: "asc" } } },
  });
  if (!project) {
    throw new Response("Not Found", { status: 404 });
  }
  return { project };
}

export function meta({ data, matches }: Route.MetaArgs) {
  const project = data?.project;
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    {
      title: project
        ? `${project.title} | New A.G.E X Tech`
        : "Case Study | New A.G.E X Tech",
    },
    {
      name: "description",
      content: project?.tagline ?? "Case study",
    },
    ...(project
      ? [
          {
            tagName: "link" as const,
            rel: "canonical",
            href: `https://newagextech.com/work/${project.slug}`,
          },
          {
            "script:ld+json": {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: project.title,
              description: project.tagline,
              author: { "@type": "Person", name: "Abanoub George" },
              publisher: {
                "@type": "Organization",
                name: "New A.G.E Xclusive Tech, LLC",
              },
            },
          },
        ]
      : []),
  ];
}

const SECTIONS: {
  key:
    | "problem"
    | "constraints"
    | "architecture"
    | "hardestProblem"
    | "results"
    | "whatIdDoDifferently";
  label: string;
  optional?: boolean;
}[] = [
  { key: "problem", label: "The problem" },
  { key: "constraints", label: "Constraints", optional: true },
  { key: "architecture", label: "Architecture", optional: true },
  { key: "hardestProblem", label: "Hardest problem", optional: true },
  { key: "results", label: "Results", optional: true },
  { key: "whatIdDoDifferently", label: "What I'd do differently", optional: true },
];

export default function CaseStudy() {
  const { project } = useLoaderData<typeof loader>();

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <Reveal>
        <Link
          to="/work"
          className="font-mono text-sm text-gray-400 hover:text-teal-400 transition-colors"
        >
          ← All work
        </Link>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-8 flex items-start justify-between gap-4 flex-wrap">
          <h1 className="text-4xl font-bold tracking-tight">{project.title}</h1>
          <span className="font-mono text-[10px] px-2 py-1 rounded-full border border-white/10 text-gray-400 bg-white/5 whitespace-nowrap">
            {project.status}
          </span>
        </div>
        <p className="text-lg text-gray-400 mt-3">{project.tagline}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="flex flex-wrap gap-1.5 mt-6">
          {project.techStack.map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-teal-400/10 text-teal-400"
            >
              {t}
            </span>
          ))}
        </div>
      </Reveal>

      {(project.repoUrl || project.liveUrl) && (
        <Reveal delay={0.15}>
          <div className="flex flex-wrap gap-3 mt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm px-4 py-2 rounded-lg bg-teal-400 text-[#04211c] font-semibold hover:shadow-[0_8px_30px_rgba(45,212,191,0.35)] transition"
              >
                View live →
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm px-4 py-2 rounded-lg border border-white/10 text-gray-100 hover:border-teal-400 hover:text-teal-400 transition"
              >
                Source code
              </a>
            )}
          </div>
        </Reveal>
      )}

      {project.isPrivate && (
        <Reveal delay={0.15}>
          <div className="mt-6 rounded-xl border border-violet-400/20 bg-violet-400/5 p-4 text-sm text-violet-300">
            Private engagement — source code and live environment are not public.
            This case study describes the architecture and decisions at a pattern
            level, with no client data.
          </div>
        </Reveal>
      )}

      <div className="mt-12 space-y-10">
        {SECTIONS.map(({ key, label, optional }) => {
          const value = project[key];
          if (!value) return null;
          if (optional && !value) return null;
          return (
            <Reveal key={key}>
              <section>
                <h2 className="font-mono text-sm text-teal-400 mb-3">{label}</h2>
                <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                  {value}
                </p>
              </section>
            </Reveal>
          );
        })}

        {project.sections.length > 0 && (
          <div className="space-y-10">
            {project.sections.map((s) => (
              <Reveal key={s.id}>
                <section>
                  <h2 className="font-mono text-sm text-teal-400 mb-3">
                    {s.heading}
                  </h2>
                  <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                    {s.body}
                  </p>
                </section>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <Reveal>
        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-gray-400">
            Have something similar in mind?{" "}
            <Link to="/contact" className="text-teal-400 hover:underline">
              Start a conversation →
            </Link>
          </p>
        </div>
      </Reveal>
    </main>
  );
}