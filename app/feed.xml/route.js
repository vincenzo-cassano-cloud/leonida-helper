import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

// RSS 2.0 feed of the latest guides, so readers and aggregators
// can follow new articles without visiting the site.
export const dynamic = "force-static";

function escapeXml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const base = site.url.replace(/\/$/, "");
  const items = [...guides]
    .sort((a, b) => new Date(b.updated) - new Date(a.updated))
    .slice(0, 20)
    .map((guide) => {
      const link = `${base}/guides/${guide.slug}`;
      const pubDate = new Date(guide.updated).toUTCString();
      return `    <item>
      <title>${escapeXml(guide.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(guide.description)}</description>
      <category>${escapeXml(guide.category)}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)} — Latest Guides</title>
    <link>${base}</link>
    <description>${escapeXml(site.description)}</description>
    <language>en</language>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
