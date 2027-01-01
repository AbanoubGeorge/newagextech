import type { Route } from "./+types/home";

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "New A.G.E X Tech — Boutique Software Engineering" },
    {
      name: "description",
      content:
        "Full-stack web applications, API integrations, and technical consulting. Built by Abanoub George.",
    },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "New A.G.E Xclusive Tech, LLC",
        url: "https://newagextech.com",
        description:
          "Boutique software engineering — full-stack web apps, API integrations, and technical consulting.",
      },
    },
  ];
}

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-24">
      <h1 className="text-4xl font-bold">New A.G.E X Tech</h1>
      <p className="mt-4 text-gray-400">Home — content coming next batch</p>
    </main>
  );
}