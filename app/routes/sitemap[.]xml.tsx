import { prisma } from "~/lib/db.server";

const BASE_URL = "https://newagextech.com";

export async function loader() {
  const projects = await prisma.project.findMany({
    where: { isPrivate: false },
    select: { slug: true, updatedAt: true },
  });

  const staticRoutes = ["/", "/work", "/services", "/about", "/decision-log", "/contact"];

  const urls = [
    ...staticRoutes.map((path) => ({
      loc: `${BASE_URL}${path}`,
      lastmod: new Date().toISOString().split("T")[0],
    })),
    ...projects.map((p) => ({
      loc: `${BASE_URL}/work/${p.slug}`,
      lastmod: p.updatedAt.toISOString().split("T")[0],
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}