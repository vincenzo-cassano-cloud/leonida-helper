import Link from "next/link";
import { guides, categories } from "@/lib/guides";
import { tools } from "@/lib/tools";
import { site, disclaimerShort } from "@/lib/site";
import { ToolCard, GuideCard } from "@/components/Cards";
import CopyChecklist from "@/components/CopyChecklist";
import { HeroArt, CategoryArt } from "@/components/Illustrations";

const FAQS = [
  {
    q: "When is GTA 6 coming to PC?",
    a: "No official PC release date has been announced. Any site offering a PC download or phone APK today is not an official source. Read our PC release warning guide before clicking anything.",
    href: "/guides/pc-release-fake-download-warning",
    linkText: "PC release warning guide",
  },
  {
    q: "Standard or Ultimate edition?",
    a: "Reported prices are $79.99 for Standard and $99.99 for Ultimate; check your platform store for the current price in your region. Most beginners are well served by Standard, and our edition guide explains how to decide.",
    href: "/guides/standard-vs-ultimate-edition",
    linkText: "Edition comparison guide",
  },
  {
    q: "PS5 or Xbox Series X|S?",
    a: "The game launched on both. Compare total cost, controller comfort, where your friends play and warranty instead of relying on unverified performance claims.",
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
  const recommendedGuides = guides.filter((guide) => guide.featured).slice(0, 6);
  const latestGuides = guides.slice(-6).reverse();
  const editorsPicks = guides.filter((guide) => guide.featured).slice(0, 5);
  const realCategories = categories.filter((cat) => cat !== "All");

  return (
    <div className="container">
      <section className="hero hero-with-art">
        <div className="hero-copy">
        <span className="hero-badge">
          Unofficial fan guide · Original content · Updated {site.lastUpdated}
        </span>
        <h1>GTA 6 guides &amp; tools, <span className="hero-accent">written clearly.</span></h1>
        <p className="lead lead-summary">
          Leonida HQ publishes original, dated guides for GTA 6 players,
          alongside free tools that run in your browser. We explain what is
          known, label what is only reported, and do not offer downloads or
          invented cheat codes.
        </p>
        <p className="byline">
          By the {site.name} editors · Last updated {site.lastUpdated}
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
        <p className="muted">Suggested searches</p>
        <div className="chip-row hero-chips" aria-label="Suggested searches">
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
            Explore the Tools
          </Link>
          <Link className="btn btn-ghost" href="/guides">
            Browse All Guides
          </Link>
        </div>
        <ul className="hero-stats" aria-label="Site highlights">
          <li><strong>{guides.length}</strong> original guides</li>
          <li><strong>{tools.length}</strong> free tools</li>
          <li><strong>{realCategories.length}</strong> categories</li>
          <li><strong>0</strong> downloads or fake codes</li>
        </ul>
        </div>
        <div className="hero-visual">
        <figure className="hero-figure">
          <HeroArt />
          <figcaption>
            Original Leonida HQ illustration. This site uses no game artwork
            or screenshots.
          </figcaption>
        </figure>
        <div className="hero-float-card hero-float-guide">
          <span className="float-label">Editor&apos;s Pick</span>
          <Link href={`/guides/${editorsPicks[0].slug}`}>{editorsPicks[0].title}</Link>
          <span className="float-meta">{editorsPicks[0].readingTime} min read</span>
        </div>
        <div className="hero-float-card hero-float-tool">
          <span className="float-label">Free Tool</span>
          <Link href={tools[0].href}>{tools[0].name}</Link>
          <span className="float-meta">Runs in your browser</span>
        </div>
        </div>
        <p className="muted hero-facts">
          GTA VI launched on 19 November 2026 for PS5 and Xbox Series X|S. It
          is set in Leonida, including Vice City, and follows Jason Duval and
          Lucia Caminos. No official PC release date has been announced.
        </p>
      </section>

      <section className="stats-strip" aria-label="What is on this site">
        <div className="stat">
          <strong>{guides.length}</strong>
          <span>Original guides</span>
        </div>
        <div className="stat">
          <strong>{tools.length}</strong>
          <span>Free browser tools</span>
        </div>
        <div className="stat">
          <strong>{realCategories.length}</strong>
          <span>Guide categories</span>
        </div>
      </section>

      <section className="section" aria-labelledby="paths-heading">
        <h2 id="paths-heading">Choose Your Path</h2>
        <p className="sub">
          Three simple routes through the site, depending on how you play.
        </p>
        <div className="grid">
          {PATHS.map((path, i) => (
            <article key={path.title} className="card path-card">
              <span className="path-number" aria-hidden="true">{i + 1}</span>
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

      <section className="section" aria-labelledby="picks-heading">
        <h2 id="picks-heading">Editor&apos;s Picks</h2>
        <p className="sub">Guides our editors recommend starting with.</p>
        <div className="picks-magazine">
          <article className="picks-feature">
            <Link className="picks-feature-art" href={`/guides/${editorsPicks[0].slug}`} tabIndex={-1} aria-hidden="true">
              <CategoryArt category={editorsPicks[0].category} title="" />
            </Link>
            <div className="picks-feature-body">
              <p className="card-kicker">Top pick · {editorsPicks[0].category}</p>
              <h3><Link href={`/guides/${editorsPicks[0].slug}`}>{editorsPicks[0].title}</Link></h3>
              <p>{editorsPicks[0].description}</p>
              <p className="muted">{editorsPicks[0].readingTime} min read · Updated {editorsPicks[0].updated}</p>
            </div>
          </article>
          <ol className="picks-list">
            {editorsPicks.slice(1).map((guide, index) => (
              <li key={guide.slug} className="picks-item">
                <span className="picks-rank" aria-hidden="true">{index + 2}</span>
                <div>
                  <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                  <p className="muted">{guide.category} · {guide.readingTime} min read · Updated {guide.updated}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section tools-band" aria-labelledby="tools-heading">
        <h2 id="tools-heading">Free Browser Tools</h2>
        <p className="sub">
          Practical planners and trackers that run in your browser. Each tool
          page explains what it does and how to use it; nothing you enter is
          sent to us.
        </p>
        <div className="grid">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
        <p style={{ marginTop: 18 }}>
          <Link href="/tools">See all {tools.length} tools</Link>
        </p>
      </section>

      <section className="section categories-band" aria-labelledby="categories-heading">
        <h2 id="categories-heading">Browse by Category</h2>
        <p className="sub">Jump straight to the kind of help you need.</p>
        <div className="grid category-grid">
          {realCategories.map((cat) => {
            const count = guides.filter((g) => g.category === cat).length;
            return (
              <Link
                key={cat}
                className="card category-card"
                href={`/guides?category=${encodeURIComponent(cat)}`}
              >
                <span className="category-thumb" aria-hidden="true">
                  <CategoryArt category={cat} title="" />
                </span>
                <h3>{cat}</h3>
                <p>
                  {count} {count === 1 ? "guide" : "guides"}
                </p>
                <span className="card-link">Browse category</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="guides-heading">
        <h2 id="guides-heading">Recommended Guides</h2>
        <p className="sub">
          A short selection for new players. Every guide shows when it was
          last updated.
        </p>
        <div className="grid">
          {recommendedGuides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
        <p style={{ marginTop: 18 }}>
          <Link href="/guides">Browse all {guides.length} guides</Link>
        </p>
      </section>

      <section className="section" aria-labelledby="latest-heading">
        <h2 id="latest-heading">Latest Guides</h2>
        <p className="sub">
          The most recently added guides. Site last updated {site.lastUpdated}.
        </p>
        <div className="grid">
          {latestGuides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="checklist-heading">
        <h2 id="checklist-heading">Before Your Next Session</h2>
        <p className="sub">
          A short checklist to copy and reuse before you play.
        </p>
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
        <div className="notice editorial-note" style={{ marginTop: 24 }}>
          <p>
            <strong>A note on updates:</strong> this site was last updated on{" "}
            {site.lastUpdated}. After the reported 8 December 2026 patch, older
            money tricks may no longer work, so check dates before following
            any guide. See the{" "}
            <Link href="/guides/patch-notes-hub">Patch Notes Hub</Link> for
            dates and details.
          </p>
          <p>{disclaimerShort}</p>
        </div>
      </section>
    </div>
  );
}
