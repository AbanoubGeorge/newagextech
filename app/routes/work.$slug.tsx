import { useLoaderData } from "react-router";
import { prisma } from "~/lib/db.server";
import type { Route } from "./+types/work.$slug";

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
    { title: project ? `${project.title} | New A.G.E X Tech` : "Case Study" },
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
            },
          },
        ]
      : []),
  ];
}

export default function CaseStudy() {
  const { project } = useLoaderData<typeof loader>();
  return (
    <main className="max-w-6xl mx-auto px-6 py-24">
      <h1 className="text-4xl font-bold">{project.title}</h1>
      <p className="mt-2 text-gray-400">{project.tagline}</p>
    </main>
  );
}