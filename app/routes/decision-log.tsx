import { useLoaderData } from "react-router";
import { prisma } from "~/lib/db.server";
import Reveal from "~/components/Reveal";
import type { Route } from "./+types/decision-log";

export async function loader() {
  const entries = await prisma.decisionLogEntry.findMany({
    orderBy: { order: "asc" },
  });
  return { entries };
}

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "Decision Log | New A.G.E X Tech" },
    {
      name: "description",
      content:
        "Technical decisions and tradeoffs from the projects — what was considered, what was chosen, and what was given up.",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://newagextech.com/decision-log",
    },
  ];
}

export default function DecisionLog() {
  const { entries } = useLoaderData<typeof loader>();

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">Decision Log</h1>
        <p className="text-gray-400 mt-2">
          Technical decisions and tradeoffs — the options considered, the choice
          made, and what was given up in exchange.
        </p>
      </Reveal>

      <div className="mt-12 space-y-6">
        {entries.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.05}>
            <article className="rounded-2xl border border-white/10 bg-[#0e141b] p-6">
              <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                <h2 className="text-lg font-semibold">{e.title}</h2>
                {e.project && (
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-teal-400/10 text-teal-400 whitespace-nowrap">
                    {e.project}
                  </span>
                )}
              </div>

              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-mono text-xs text-violet-400 uppercase tracking-wider mb-1">
                    Context
                  </dt>
                  <dd className="text-gray-400">{e.context}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-violet-400 uppercase tracking-wider mb-1">
                    Options
                  </dt>
                  <dd className="text-gray-400">{e.options}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-violet-400 uppercase tracking-wider mb-1">
                    Choice
                  </dt>
                  <dd className="text-gray-200">{e.choice}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-violet-400 uppercase tracking-wider mb-1">
                    Tradeoff
                  </dt>
                  <dd className="text-gray-400">{e.tradeoff}</dd>
                </div>
                {e.outcome && (
                  <div>
                    <dt className="font-mono text-xs text-violet-400 uppercase tracking-wider mb-1">
                      Outcome
                    </dt>
                    <dd className="text-gray-400">{e.outcome}</dd>
                  </div>
                )}
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </main>
  );
}