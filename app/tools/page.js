import Link from "next/link";
import { tools } from "@/lib/tools";
import { ToolCard } from "@/components/Cards";
import { pageMetadata, absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import PersonalTools from "@/components/PersonalTools";

export const metadata = pageMetadata({
  title: "Free GTA 6 Tools & Calculators",
  description:
    "Free browser tools for GTA 6 players: progress tracker, money planner, save planner, budget splitter, download estimator and more. No sign-up, no data sent.",
  path: "/tools",
});

export default function ToolsPage() {
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Free GTA 6 Tools & Calculators",
    description: metadata.description,
    url: absoluteUrl("/tools"),
    inLanguage: "en-GB",
    isPartOf: { "@type": "WebSite", name: site.name, url: absoluteUrl("/") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.name,
        url: absoluteUrl(tool.href),
      })),
    },
  };
  return (
    <div className="container">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
      />
      <section className="section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Tools</span>
        </nav>
        <h1 className="hero-anim" style={{ fontSize: "clamp(1.9rem,5vw,2.8rem)", margin: "10px 0" }}>
          Free <span className="gradient-text">Tools</span>
        </h1>
        <p className="sub hero-anim" style={{ "--d": "100ms" }}>
          All {tools.length} tools make planning easier. None of them connects to the game
          and none sends your data anywhere. The Progress Tracker saves your
          checklist in your own browser. Every tool page explains why and how
          to use it, so no page is just a bare tool.
        </p>
        <PersonalTools heading="Your Tools" idPrefix="tools-yours" />
        <h2 className="visually-hidden">All tools</h2>
        <div className="grid">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
        <div className="notice reveal" style={{ marginTop: 28 }}>
          <p>
            <strong>Note:</strong> These are general planning tools. They
            contain no invented cheat codes, locations or mission details.
            Always confirm real game information in the game itself and
            through official channels.
          </p>
        </div>
      </section>
    </div>
  );
}
