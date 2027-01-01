import type { Route } from "./+types/decision-log";

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "Decision Log | New A.G.E X Tech" },
    { name: "description", content: "Technical decisions and tradeoffs." },
    { tagName: "link", rel: "canonical", href: "https://newagextech.com/decision-log" },
  ];
}

export default function DecisionLog() {
  return <main className="max-w-6xl mx-auto px-6 py-24">Decision Log — coming in batch 3</main>;
}