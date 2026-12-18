import Link from "next/link";
import GuideFinderClient from "@/components/GuideFinderClient";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { GuideCard } from "@/components/Cards";
import { guides } from "@/lib/guides";
import { pageMetadata, absoluteUrl, jsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "GTA 6 Guide Finder Quiz",
  description:
    "Answer five quick questions and get three GTA 6 guides plus one free tool picked for your experience, goal, session length and platform. No sign-up.",
  path: "/guide-finder",
  image: "/guide-finder/opengraph-image",
  imageAlt:
    "GTA 6 Guide Finder Quiz — five questions, three guides picked for you, original sunset skyline illustration",
});

export default function GuideFinderPage() {
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "GTA 6 Guide Finder Quiz",
    description: metadata.description,
    url: absoluteUrl("/guide-finder"),
    inLanguage: "en-GB",
    isPartOf: { "@type": "WebSite", name: site.name, url: absoluteUrl("/") },
    publisher: {
      "@type": "Organization",
      "@id": `${absoluteUrl("/")}/#organization`,
      name: site.name,
    },
  };
  const popular = guides.filter((guide) => guide.featured).slice(0, 3);

  return (
    <div className="container">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Guide Finder", path: "/guide-finder" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(webPageLd) }}
      />
      <section className="section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Guide Finder</span>
        </nav>
        <h1 className="hero-anim" style={{ fontSize: "clamp(1.9rem,5vw,2.8rem)", margin: "10px 0" }}>
          GTA 6 <span className="gradient-text">Guide Finder</span>
        </h1>
        <p className="sub hero-anim" style={{ "--d": "100ms" }}>
          {guides.length} guides is a lot to choose from. Answer five quick questions —
          your experience, your goal, how long you play, what worries you and
          your platform — and we&apos;ll point you at the three guides and
          one free tool that fit you best. Your answers stay in your browser;
          nothing is sent to us, and there&apos;s no sign-up.
        </p>

        <GuideFinderClient />

        <h2 className="mini-heading">How the recommendations work</h2>
        <p>
          Each answer scores the guides and tools it genuinely relates to —
          a money goal pushes the money guides up, short sessions push the
          short-session guide up, and so on. The three highest-scoring
          guides and the top tool win. It&apos;s a reading shortcut, not a
          test: every recommendation is a real, original guide from this
          site, and you can restart or ignore it and{" "}
          <Link href="/guides">browse the full library</Link> instead.
        </p>

        <h2 className="mini-heading">Popular starting points</h2>
        <p className="sub">
          Rather skip the questions? These are the guides we hand a friend
          first.
        </p>
        <div className="grid">
          {popular.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>
    </div>
  );
}
