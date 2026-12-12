import Link from "next/link";
import { guides, categories } from "@/lib/guides";
import { tools } from "@/lib/tools";
import { site, disclaimerShort } from "@/lib/site";
import { ToolCard, GuideCard } from "@/components/Cards";
import CopyChecklist from "@/components/CopyChecklist";

const FAQS = [
  {
    q: "When is GTA 6 coming to PC?",
    a: "No official PC release date has been announced. Any site offering a PC download or phone APK today is fake. Read our PC release warning guide before clicking anything.",
    href: "/guides/pc-release-fake-download-warning",
    linkText: "PC release warning guide",
  },
  {
    q: "Standard or Ultimate edition?",
    a: "Reported prices are $79.99 for Standard and $99.99 for Ultimate. Most beginners are well served by Standard; our edition guide explains how to decide.",
    href: "/guides/standard-vs-ultimate-edition",
    linkText: "Edition comparison guide",
  },
  {
    q: "Is this site official?",
    a: "No. Leonida Helper is an unofficial fan guide with original writing. It is not affiliated with Rockstar Games or Take-Two Interactive.",
    href: "/disclaimer",
    linkText: "Read the disclaimer",
  },
  {
    q: "Do the tools collect my data?",
    a: "No. The tools run in your browser. The Progress Tracker saves your checklist in your own browser storage, and nothing is sent to us.",
    href: "/privacy-policy",
    linkText: "Privacy policy",
  },
];

export default function HomePage() {
  const featuredGuides = guides.filter((guide) => guide.featured).slice(0, 4);
  const latestGuides = guides.slice(-4).reverse();
  const realCategories = categories.filter((cat) => cat !== "All");

  return (
    <div className="container">
      <section className="hero">
        <span className="hero-badge">Unofficial Fan Guide · Original English Content</span>
        <h1>
          GTA 6, Explained Clearly.
          <br />
          <span className="gradient-text">Guides, Trackers and Tools.</span>
        </h1>
        <p className="lead">
          Beginner guides, a 100% progress tracker, a money planner, a save
          checker and more. No fake downloads, no invented cheat codes, just
          clear, dated and original help.
        </p>
        <form action="/search" method="get" role="search" className="hero-search">
          <label htmlFor="hero-search" className="visually-hidden">
            Search guides and tools
          </label>
          <input
            id="hero-search"
            name="q"
            type="search"
            className="search-input"
            placeholder="Search guides and tools: money, save, PC, settings..."
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
        <div className="hero-actions" style={{ marginTop: 18 }}>
          <Link className="btn btn-primary" href="/guides/gta-6-start-here-roadmap">
            Start Here Guide
          </Link>
          <Link className="btn btn-ghost" href="/tools">
            Free Tools
          </Link>
        </div>
        <div className="hero-sun" aria-hidden="true" />
        <p className="muted" style={{ marginTop: 18 }}>
          GTA VI launched on 19 November 2026 for PS5 and Xbox Series X|S, set
          in Leonida and Vice City with Jason Duval and Lucia Caminos. No
          official PC date has been announced.
        </p>
      </section>

      <section className="stats-strip" aria-label="Site statistics">
        <div className="stat">
          <strong>{guides.length}</strong>
          <span>Original guides</span>
        </div>
        <div className="stat">
          <strong>{tools.length}</strong>
          <span>Free working tools</span>
        </div>
        <div className="stat">
          <strong>{realCategories.length}</strong>
          <span>Guide categories</span>
        </div>
        <div className="stat">
          <strong>0</strong>
          <span>Fake downloads or invented codes</span>
        </div>
      </section>

      <section className="section" aria-labelledby="tools-heading">
        <h2 id="tools-heading">Free Tools</h2>
        <p className="sub">
          Every tool comes with clear explanation around it, so you know why
          and how to use it. Tools run in your browser; nothing is sent to us.
        </p>
        <div className="grid">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="categories-heading">
        <h2 id="categories-heading">Browse by Category</h2>
        <p className="sub">Jump straight to the kind of help you need.</p>
        <div className="chip-row">
          {realCategories.map((cat) => (
            <Link
              key={cat}
              className="chip chip-link"
              href={`/guides?category=${encodeURIComponent(cat)}`}
            >
              {cat} ({guides.filter((g) => g.category === cat).length})
            </Link>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="guides-heading">
        <h2 id="guides-heading">Featured Guides</h2>
        <p className="sub">
          The most important guides for a new player. Every guide shows its
          updated date.
        </p>
        <div className="grid">
          {featuredGuides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
        <p style={{ marginTop: 18 }}>
          <Link href="/guides">Browse all {guides.length} guides</Link>
        </p>
      </section>

      <section className="section" aria-labelledby="latest-heading">
        <h2 id="latest-heading">Latest Guides</h2>
        <p className="sub">Recently added help, updated {site.lastUpdated}.</p>
        <div className="grid">
          {latestGuides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="checklist-heading">
        <h2 id="checklist-heading">Before Your Next Session</h2>
        <CopyChecklist />
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Frequently Asked Questions</h2>
        <div className="faq-accordion">
          {FAQS.map((faq) => (
            <details key={faq.q} className="faq-item">
              <summary>{faq.q}</summary>
              <p>
                {faq.a} <Link href={faq.href}>{faq.linkText}</Link>
              </p>
            </details>
          ))}
        </div>
        <div className="notice" style={{ marginTop: 24 }}>
          <p>
            <strong>Latest update:</strong> {site.lastUpdated}. After the
            reported 8 December 2026 patch, do not trust old money tricks.
            See the <Link href="/guides/patch-notes-hub">Patch Notes Hub</Link>{" "}
            for dates and details. {disclaimerShort}
          </p>
        </div>
      </section>
    </div>
  );
}
