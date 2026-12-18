import { site } from "@/lib/site";
import { guides } from "@/lib/guides";
import { tools } from "@/lib/tools";
import { categoryInfo } from "@/lib/categories";
import { absoluteUrl, parseDisplayDate } from "@/lib/seo";

// lastmod values are real per-route dates, never one shared
// "site updated" stamp: if every URL claims to change whenever
// anything changes, search engines learn to ignore the field.
function latestDate(dates) {
  const parsed = dates.map(parseDisplayDate).filter(Boolean);
  return parsed.length ? new Date(Math.max(...parsed.map((d) => d.getTime()))) : undefined;
}

export default function sitemap() {
  const contentLatest = latestDate(guides.map((guide) => guide.updated));
  const siteDate = parseDisplayDate(site.legalReviewed);

  // Static pages: indexes change when content lands; trust/legal
  // pages change only when they are actually reviewed.
  const staticPages = [
    { path: "/", lastModified: contentLatest, changeFrequency: "weekly", priority: 1 },
    { path: "/guides", lastModified: contentLatest, changeFrequency: "weekly", priority: 0.9 },
    { path: "/tools", lastModified: latestDate(tools.map((tool) => tool.updated)), changeFrequency: "weekly", priority: 0.9 },
    { path: "/guide-finder", lastModified: siteDate, changeFrequency: "monthly", priority: 0.8 },
    { path: "/about", lastModified: siteDate, changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", lastModified: siteDate, changeFrequency: "monthly", priority: 0.5 },
    { path: "/privacy-policy", lastModified: siteDate, changeFrequency: "yearly", priority: 0.4 },
    { path: "/terms", lastModified: siteDate, changeFrequency: "yearly", priority: 0.4 },
    { path: "/disclaimer", lastModified: siteDate, changeFrequency: "yearly", priority: 0.4 },
    { path: "/editorial-policy", lastModified: siteDate, changeFrequency: "monthly", priority: 0.6 },
  ].map((page) => ({ ...page, url: absoluteUrl(page.path), path: undefined }));

  const categoryPages = categoryInfo.map((cat) => ({
    url: absoluteUrl(`/categories/${cat.slug}`),
    lastModified: latestDate(
      guides.filter((guide) => guide.category === cat.name).map((guide) => guide.updated)
    ),
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const guidePages = guides.map((guide) => ({
    url: absoluteUrl(`/guides/${guide.slug}`),
    lastModified: parseDisplayDate(guide.updated),
    changeFrequency: "monthly",
    priority: guide.featured ? 0.9 : 0.8,
  }));

  const toolPages = tools.map((tool) => ({
    url: absoluteUrl(tool.href),
    lastModified: parseDisplayDate(tool.updated),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // /search and /saved are noindex utility pages and stay out.
  return [...staticPages, ...categoryPages, ...guidePages, ...toolPages].map(
    ({ path, ...entry }) => entry
  );
}
