import type { Route } from "./+types/services";

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "Services | New A.G.E X Tech" },
    { name: "description", content: "What New A.G.E X Tech builds." },
    { tagName: "link", rel: "canonical", href: "https://newagextech.com/services" },
  ];
}

export default function Services() {
  return <main className="max-w-6xl mx-auto px-6 py-24">Services — coming in batch 3</main>;
}