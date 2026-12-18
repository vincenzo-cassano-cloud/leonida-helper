import Link from "next/link";
import { getGuide } from "@/lib/guides";
import { guidesForTool } from "@/lib/related";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";
import { absoluteUrl, breadcrumbLd, isoDate, jsonLd, organizationLd } from "@/lib/seo";
import { GuideCard } from "@/components/Cards";

// Structured data (breadcrumb + WebApplication, no invented
// ratings) and genuinely related guides for tool pages, so tools
// and guides link to each other both ways.
export default function ToolExtras({ slug, name }) {
  const tool = tools.find((entry) => entry.slug === slug);
  const breadcrumbSchema = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Tools", path: "/tools" },
    { name, path: `/tools/${slug}` },
  ]);
  const appLd = {
    "@context": "https://schema.org",
    "@graph": [organizationLd(), {
    "@type": "WebApplication",
    name,
    description: tool?.description,
    url: absoluteUrl(`/tools/${slug}`),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript",
    inLanguage: "en-GB",
    isAccessibleForFree: true,
    dateModified: tool ? isoDate(tool.updated) : undefined,
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    publisher: { "@id": `${absoluteUrl("/")}/#organization` },
    }],
  };
  const related = (guidesForTool[slug] || [])
    .map((guideSlug) => getGuide(guideSlug))
    .filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(appLd) }}
      />
      {tool && (
        <p className="muted">
          Last updated <time dateTime={isoDate(tool.updated)}>{tool.updated}</time> ·{" "}
          {site.name} Editorial Team
        </p>
      )}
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
