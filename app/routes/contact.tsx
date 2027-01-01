import type { Route } from "./+types/contact";

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "Contact | New A.G.E X Tech" },
    { name: "description", content: "Start a project with New A.G.E X Tech." },
    { tagName: "link", rel: "canonical", href: "https://newagextech.com/contact" },
  ];
}

export default function Contact() {
  return <main className="max-w-6xl mx-auto px-6 py-24">Contact — coming in batch 3</main>;
}