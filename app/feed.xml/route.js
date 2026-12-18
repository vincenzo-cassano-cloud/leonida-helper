import { guides } from "@/lib/guides";
import { site, author } from "@/lib/site";
import { absoluteUrl, parseDisplayDate } from "@/lib/seo";

// RSS 2.0 feed of the latest guides, so readers and aggregators
// can follow new articles without visiting the site.
export const dynamic = "force-static";

function escapeXml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const sorted = [...guides].sort(
    (a, b) => parseDisplayDate(b.updated) - parseDisplayDate(a.updated)
  );
  const lastBuild = parseDisplayDate(sorted[0]?.updated) || new Date();
  const items = sorted
    .slice(0, 20)
    .map((guide) => {
      const link = absoluteUrl(`/guides/${guide.slug}`);
      const pubDate = parseDisplayDate(guide.published || guide.updated).toUTCString();
      return `    <item>
      <title>${escapeXml(guide.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(guide.description)}</description>
      <category>${escapeXml(guide.category)}</category>
      <dc:creator>${escapeXml(author)}</dc:creator>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(site.name)} — Latest Guides</title>
    <link>${absoluteUrl("/")}</link>
    <description>${escapeXml(site.description)}</description>
    <language>en-gb</language>
    <copyright>${escapeXml(site.name)}. Unofficial fan guide; not affiliated with Rockstar Games or Take-Two Interactive.</copyright>
    <lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>
    <ttl>1440</ttl>
    <image>
      <url>${absoluteUrl("/icon-192.png")}</url>
      <title>${escapeXml(site.name)}</title>
      <link>${absoluteUrl("/")}</link>
    </image>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
