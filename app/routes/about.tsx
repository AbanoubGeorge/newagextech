import type { Route } from "./+types/about";

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "About | New A.G.E X Tech" },
    { name: "description", content: "About Abanoub George and New A.G.E X Tech." },
    { tagName: "link", rel: "canonical", href: "https://newagextech.com/about" },
  ];
}

export default function About() {
  return <main className="max-w-6xl mx-auto px-6 py-24">About — coming in batch 3</main>;
}