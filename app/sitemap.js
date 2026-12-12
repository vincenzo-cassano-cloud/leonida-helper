import { site } from "@/lib/site";
import { guides } from "@/lib/guides";
import { tools } from "@/lib/tools";

export default function sitemap() {
  const base = site.url.replace(/\/$/, "");
  const staticPages = [
    "",
    "/guides",
    "/tools",
    "/search",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/editorial-policy",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date("2026-12-12"),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const guidePages = guides.map((guide) => ({
    url: `${base}/guides/${guide.slug}`,
    lastModified: new Date("2026-12-12"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const toolPages = tools.map((tool) => ({
    url: `${base}${tool.href}`,
    lastModified: new Date("2026-12-12"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...guidePages, ...toolPages];
}
