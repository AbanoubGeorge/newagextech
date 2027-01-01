import type { Config } from "@react-router/dev/config";
import { config } from "dotenv";
config({ path: ".env.local" });

export default {
  ssr: false,
  async prerender() {
    const { prisma } = await import("./app/lib/db.server");
    const projects = await prisma.project.findMany({
      where: { isPrivate: false },
      select: { slug: true },
    });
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
      ...projects.map((p) => `/work/${p.slug}`),
    ];
  },
} satisfies Config;