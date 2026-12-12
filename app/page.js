import Link from "next/link";
import { guides, categories } from "@/lib/guides";
import { tools } from "@/lib/tools";
import { site, disclaimerShort } from "@/lib/site";
import { ToolCard, GuideCard } from "@/components/Cards";
import CopyChecklist from "@/components/CopyChecklist";
import Logo from "@/components/Logo";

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
    q: "PS5 or Xbox Series X|S?",
    a: "The game launched on both. Compare total cost, controller comfort, where your friends play and warranty instead of invented performance claims.",
    href: "/guides/ps5-vs-xbox-series-x-s",
    linkText: "Console comparison guide",
  },
  {
    q: "How do I avoid losing progress?",
    a: "Use rotating manual saves: current progress, a backup before big moments, and an older safe point. Our Save Slot Planner helps you label every slot.",
    href: "/tools/save-rotation",
    linkText: "Save Slot Planner",
  },
  {
    q: "Is this site official?",
    a: "No. Leonida HQ is an unofficial fan guide with original writing. It is not affiliated with Rockstar Games or Take-Two Interactive.",
    href: "/disclaimer",
    linkText: "Read the disclaimer",
  },
  {
    q: "Do the tools collect my data?",
    a: "No. The tools run in your browser. Trackers save only in your own browser storage, and nothing is sent to us.",
    href: "/privacy-policy",
    linkText: "Privacy policy",
  },
];

const PATHS = [
  {
    title: "New Player Path",
    text: "Just starting in Leonida? Follow the roadmap, learn the controls calmly and build the manual-save habit from day one.",
    links: [
      { href: "/guides/gta-6-start-here-roadmap", label: "Start Here Roadmap" },
      { href: "/guides/first-week-play-plan", label: "First Week Play Plan" },
      { href: "/guides/beginner-mistakes", label: "Beginner Mistakes" },
    ],
  },
  {
    title: "Completionist Path",
    text: "Aiming for 100%? Plan categories, pace yourself with real numbers and keep a journal so nothing gets lost.",
    links: [
      { href: "/guides/hundred-percent-planning", label: "100% Planning" },
      { href: "/tools/progress-tracker", label: "Progress Tracker" },
      { href: "/tools/completion-pace", label: "Completion Pace Calculator" },
    ],
  },
  {
    title: "Smart Buyer Path",
    text: "Buying a console, edition or accessories? Compare total cost, avoid fakes and keep your account and money safe.",
    links: [
      { href: "/guides/standard-vs-ultimate-edition", label: "Edition Guide" },
      { href: "/guides/budget-gaming-setup", label: "Budget Gaming Setup" },
      { href: "/guides/pc-release-fake-download-warning", label: "Fake Download Warning" },
    ],
  },
];

export default function HomePage() {
  const featuredGuides = guides.filter((guide) => guide.featured).slice(0, 6);
  const latestGuides = guides.slice(-6).reverse();
  const trending = guides.filter((guide) => guide.featured).slice(0, 5);
  const realCategories = categories.filter((cat) => cat !== "All");
  const totalReading = guides.reduce((sum, g) => sum + (g.readingTime || 0), 0);

  return (
    <div className="container">
      <section className="hero hero-ultimate">
        <div className="hero-logo-wrap" aria-hidden="true">
          <Logo size={118} className="hero-logo" />
        </div>
        <span className="hero-badge">
          Unofficial Fan Guide · Original English Content · Updated {site.lastUpdated}
        </span>
        <h1>
          GTA 6, Explained Clearly.
          <br />
          <span className="gradient-text">Guides, Trackers and Tools.</span>
        </h1>
        <p className="lead">
          {guides.length} original guides and {tools.length} free working
          tools: progress tracking, money planning, save planning, settings
          help and more. No fake downloads, no invented cheat codes, just
          clear, dated and honest help.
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
        <div className="chip-row hero-chips" aria-label="Popular searches">
          {["money", "save", "PC", "settings", "tracker", "download"].map(
            (word) => (
              <Link
                key={word}
                className="chip chip-link"
                href={`/search?q=${encodeURIComponent(word)}`}
              >
                {word}
              </Link>
            )
          )}
        </div>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="/guides/gta-6-start-here-roadmap">
            Start Here Guide
          </Link>
          <Link className="btn btn-ghost" href="/tools">
            Explore {tools.length} Free Tools
          </Link>
          <Link className="btn btn-ghost" href="/guides">
            Browse All Guides
          </Link>
        </div>
        <div className="hero-sun" aria-hidden="true" />
        <p className="muted hero-facts">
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
          <strong>{totalReading} min</strong>
          <span>Total reading time</span>
        </div>
        <div className="stat">
          <strong>0</strong>
          <span>Fake downloads or invented codes</span>
        </div>
      </section>

      <section className="section" aria-labelledby="paths-heading">
        <h2 id="paths-heading">Choose Your Path</h2>
        <p className="sub">
          Three simple routes through the site, depending on how you play.
        </p>
        <div className="grid">
          {PATHS.map((path) => (
            <article key={path.title} className="card path-card">
              <h3>{path.title}</h3>
              <p>{path.text}</p>
              <ul className="path-links">
                {path.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="trending-heading">
        <h2 id="trending-heading">Trending Right Now</h2>
        <p className="sub">The guides new players open first.</p>
        <ol className="trending-list">
          {trending.map((guide, index) => (
            <li key={guide.slug} className="trending-item">
              <span className="trending-rank" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                <p className="muted">
                  {guide.category} · {guide.readingTime} min read · Updated{" "}
                  {guide.updated}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="tools-heading">
        <h2 id="tools-heading">Free Tools Showcase</h2>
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
        <div className="grid category-grid">
          {realCategories.map((cat) => (
            <Link
              key={cat}
              className="card category-card"
              href={`/guides?category=${encodeURIComponent(cat)}`}
            >
              <h3>{cat}</h3>
              <p>
                {guides.filter((g) => g.category === cat).length}{" "}
                {guides.filter((g) => g.category === cat).length === 1
                  ? "guide"
                  : "guides"}
              </p>
              <span className="card-link">Browse category</span>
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
