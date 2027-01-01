import type { Config } from "@react-router/dev/config";
import { config } from "dotenv";
config({ path: ".env.local" });

export default {
  ssr: false,
  async prerender() {
    let slugs: string[] = [];
    try {
      const { prisma } = await import("./app/lib/db.server");
      const projects = await prisma.project.findMany({
        where: { isPrivate: false },
        select: { slug: true },
      });
      slugs = projects.map((p) => p.slug);
    } catch {
      // DB not ready — skip dynamic case study routes
    }
    return [
      "/",
      "/work",
      "/services",
      "/about",
      "/decision-log",
      "/contact",
      "/sitemap.xml",
      "/robots.txt",
      "/llms.txt",
      ...slugs.map((s) => `/work/${s}`),
    ];
  },
} satisfies Config;