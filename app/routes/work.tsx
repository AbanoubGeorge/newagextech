import { useLoaderData } from "react-router";
import { prisma } from "~/lib/db.server";
import type { Route } from "./+types/work";

export async function loader() {
  const projects = await prisma.project.findMany({
    where: { isPrivate: false },
    orderBy: { order: "asc" },
    select: { slug: true, title: true, tagline: true, techStack: true },
  });
  return { projects };
}

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "Work | New A.G.E X Tech" },
    { name: "description", content: "Case studies and shipped projects." },
    {
      tagName: "link",
      rel: "canonical",
      href: "https://newagextech.com/work",
    },
  ];
}

export default function Work() {
  const { projects } = useLoaderData<typeof loader>();
  return (
    <main className="max-w-6xl mx-auto px-6 py-24">
      <h1 className="text-3xl font-bold">Work</h1>
      <ul className="mt-8 space-y-4">
        {projects.map((p) => (
          <li key={p.slug}>
            <a href={`/work/${p.slug}`} className="text-brand-400 hover:underline">
              {p.title}
            </a>
            <p className="text-sm text-gray-500">{p.tagline}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}