import Link from "next/link";
import GuidesClient from "@/components/GuidesClient";
import { guides, categories } from "@/lib/guides";
import { site } from "@/lib/site";
import { pageMetadata, absoluteUrl, jsonLd } from "@/lib/seo";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = pageMetadata({
  title: "GTA 6 Guides: Beginner, Money, Settings",
  description:
    "Original GTA 6 guides in clear English: beginner roadmap, buying advice, money and save planning, settings, completion and safety, each dated.",
  path: "/guides",
});

// Static page: the ?category= filter is read client-side by
// GuidesClient, so this index is CDN-served instead of rendered
// per request (it used to await searchParams, which forced
// dynamic rendering on a key landing page).
export default function GuidesPage() {
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "GTA 6 Guides",
    description: metadata.description,
    url: absoluteUrl("/guides"),
    inLanguage: "en-GB",
    isPartOf: { "@type": "WebSite", name: site.name, url: absoluteUrl("/") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: guides.length,
      itemListElement: guides.map((guide, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: guide.title,
        url: absoluteUrl(`/guides/${guide.slug}`),
      })),
    },
  };
  return (
    <div className="container">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(collectionLd) }}
      />
      <section className="section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Guides</span>
        </nav>
        <h1 className="hero-anim" style={{ fontSize: "clamp(1.9rem,5vw,2.8rem)", margin: "10px 0" }}>
          GTA 6 <span className="gradient-text">Guides</span>
        </h1>
        <p className="sub hero-anim" style={{ "--d": "100ms" }}>
          All {guides.length} guides are original writing in clear English.
          Search by keyword or filter by category. Every guide shows its
          updated date so you know when the information was last checked.
        </p>
        <h2 className="visually-hidden">All guides</h2>
        <GuidesClient
          guides={guides.map(({ slug, title, description, category, readingTime, updated, featured }) => ({ slug, title, description, category, readingTime, updated, featured }))}
          categories={categories}
        />
      </section>
    </div>
  );
}
