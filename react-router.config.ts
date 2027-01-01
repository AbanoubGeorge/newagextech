import { vercelPreset } from '@vercel/react-router/vite';
import type { Config } from '@react-router/dev/config';
import { config } from "dotenv";
config({ path: ".env.local" });

export default {
  ssr: false,
  routeDiscovery: { mode: "initial" },
  presets: [vercelPreset()],
  async prerender() {
    let slugs: string[] = [];
    try {
      const { prisma } = await import("./app/lib/db.server");
      const projects = await prisma.project.findMany({
        select: { slug: true },
      });
      slugs = projects.map((p) => p.slug);
    } catch {
      // DB not reachable at build time — fall back to no dynamic routes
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