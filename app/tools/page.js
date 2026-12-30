import Link from "next/link";
import { tools } from "@/lib/tools";
import { ToolCard } from "@/components/Cards";
import { pageMetadata, absoluteUrl, jsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import PersonalTools from "@/components/PersonalTools";


// Grouped so 44 tools stay findable without client-side filtering.
const TOOL_GROUPS = [
  { id: "trackers", title: "Trackers & Planners", blurb: "Checklists and plans that save in your browser.", slugs: ["progress-tracker","missable-checker","session-planner","save-rotation","completion-pace","cheat-practice","backlog-planner"] },
  { id: "money", title: "Money & Buying Calculators", blurb: "Targets, budgets and honest cost comparisons.", slugs: ["money-planner","budget-splitter","cost-per-hour-calculator","electricity-cost-calculator","subscription-cost-comparator","storage-price-per-gb-comparator","warranty-expiry-planner","trade-in-value-estimator","sale-discount-calculator","currency-price-converter"] },
  { id: "downloads", title: "Downloads & Storage", blurb: "Sizes, speeds, caps and drive space.", slugs: ["download-estimator","storage-planner","data-cap-planner","capture-storage-estimator"] },
  { id: "display", title: "Display, Settings & Comfort", blurb: "Screens, sensitivity, sound and desk setup.", slugs: ["settings-wizard","viewing-distance-calculator","sensitivity-converter","fps-frame-time-calculator","monitor-height-calculator","screen-size-comparison-calculator","aspect-ratio-calculator","resolution-ppi-calculator","streaming-bitrate-calculator","safe-listening-calculator","hdmi-bandwidth-checker","input-lag-budget-calculator","field-of-view-calculator","chair-desk-ergonomics-calculator","cable-length-slack-calculator","controller-charge-time-calculator","ups-runtime-calculator","desk-space-planner","speaker-placement-calculator","monitor-arm-load-checker","controller-battery-life-estimator","projector-throw-distance-calculator","bias-light-length-calculator","acoustic-panel-coverage-calculator","room-mode-calculator","screenshot-print-size-calculator"] },
];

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
        dangerouslySetInnerHTML={{ __html: jsonLd(collectionLd) }}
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
        <div className="personal-tools-slot">
          <PersonalTools heading="Your Tools" idPrefix="tools-yours" />
        </div>
        {TOOL_GROUPS.map((group) => {
          const groupTools = group.slugs
            .map((slug) => tools.find((tool) => tool.slug === slug))
            .filter(Boolean);
          if (!groupTools.length) return null;
          return (
            <section key={group.title} aria-labelledby={`tools-${group.id}`}>
              <h2 id={`tools-${group.id}`} style={{ marginTop: 36 }}>{group.title}</h2>
              <p className="sub">{group.blurb}</p>
              <div className="grid">
                {groupTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          );
        })}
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
