import Link from "next/link";
import { getGuide } from "@/lib/guides";
import { guidesForTool } from "@/lib/related";
import { site } from "@/lib/site";
import { GuideCard } from "@/components/Cards";

// Breadcrumb structured data + genuinely related guides for tool
// pages, so tools and guides link to each other both ways.
export default function ToolExtras({ slug, name }) {
  const base = site.url.replace(/\/$/, "");
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${base}/tools` },
      {
        "@type": "ListItem",
        position: 3,
        name,
        item: `${base}/tools/${slug}`,
      },
    ],
  };
  const related = (guidesForTool[slug] || [])
    .map((guideSlug) => getGuide(guideSlug))
    .filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {related.length > 0 && (
        <section className="tool-related" aria-labelledby="tool-related-heading">
          <h2 id="tool-related-heading">Guides That Pair Well With This Tool</h2>
          <p>
            Read these alongside the {name} for the full picture, then come
            back and run your own numbers. More in the{" "}
            <Link href="/guides">guides library</Link> and the{" "}
            <Link href="/tools">tools index</Link>.
          </p>
          <div className="grid tool-related-grid">
            {related.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
