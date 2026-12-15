import Link from "next/link";
import { guides, categories } from "@/lib/guides";
import { tools } from "@/lib/tools";
import { site, disclaimerShort } from "@/lib/site";
import { ToolCard, GuideCard } from "@/components/Cards";
import CopyChecklist from "@/components/CopyChecklist";
import { HeroArt, CategoryArt } from "@/components/Illustrations";
import SavedAndRecent from "@/components/SavedAndRecent";
import { categorySlug } from "@/lib/categories";
import { pageMetadata, absoluteUrl, organizationLd } from "@/lib/seo";

const FAQS = [
  {
    q: "When is GTA 6 coming to PC?",
    a: "There isn't one yet — no official PC date has been announced. So if a site is offering you a PC download or a phone APK today, it isn't an official source, whatever the page claims. Worth a two-minute read before you click anything:",
    href: "/guides/pc-release-fake-download-warning",
    linkText: "PC release warning guide",
  },
  {
    q: "Standard or Ultimate edition?",
    a: "Reported prices are $79.99 for Standard and $99.99 for Ultimate, though your platform store has the final word for your region. For most people starting out, Standard is honestly enough. Our guide walks through the decision:",
    href: "/guides/standard-vs-ultimate-edition",
    linkText: "Edition comparison guide",
  },
  {
    q: "PS5 or Xbox Series X|S?",
    a: "It launched on both, so this is less about the game and more about your setup. What will the whole thing cost you? Which controller feels right in your hands? Where do your friends play? Those answers matter more than unverified performance claims floating around online.",
    href: "/guides/ps5-vs-xbox-series-x-s",
    linkText: "Console comparison guide",
  },
  {
    q: "How do I avoid losing progress?",
    a: "Rotate your manual saves instead of overwriting the same slot every time. Keep one for where you are now, one from just before a big moment, and one older save you know is safe. It takes seconds, and it has saved many playthroughs. Our planner helps you keep the slots straight:",
    href: "/tools/save-rotation",
    linkText: "Save Slot Planner",
  },
  {
    q: "Is this site official?",
    a: "No, and we'd rather be upfront about that. Leonida HQ is an unofficial fan guide with original writing. We're not affiliated with Rockstar Games or Take-Two Interactive.",
    href: "/disclaimer",
    linkText: "Read the disclaimer",
  },
  {
    q: "Do the tools collect my data?",
    a: "No. The tools run right in your browser, and the trackers save to your own browser storage — nothing gets sent to us. Close the tab and it's still there when you come back, on that device at least.",
    href: "/privacy-policy",
    linkText: "Privacy policy",
  },
];

const PATHS = [
  {
    title: "New Player Path",
    text: "New to Leonida? Start here. You'll get your bearings, learn the controls without rushing, and pick up the manual-save habit before you need it — not after.",
    links: [
      { href: "/guides/gta-6-start-here-roadmap", label: "Start Here Roadmap" },
      { href: "/guides/first-week-play-plan", label: "First Week Play Plan" },
      { href: "/guides/beginner-mistakes", label: "Beginner Mistakes" },
    ],
  },
  {
    title: "Completionist Path",
    text: "Going for 100%? Then a bit of planning saves a lot of backtracking. Work category by category, pace yourself against real numbers, and keep notes so nothing slips through.",
    links: [
      { href: "/guides/hundred-percent-planning", label: "100% Planning" },
      { href: "/tools/progress-tracker", label: "Progress Tracker" },
      { href: "/tools/completion-pace", label: "Completion Pace Calculator" },
    ],
  },
  {
    title: "Smart Buyer Path",
    text: "About to spend money — a console, an edition, maybe accessories? Compare the total cost first, steer clear of fakes, and don't hand your account details to anyone promising a shortcut.",
    links: [
      { href: "/guides/standard-vs-ultimate-edition", label: "Edition Guide" },
      { href: "/guides/budget-gaming-setup", label: "Budget Gaming Setup" },
      { href: "/guides/pc-release-fake-download-warning", label: "Fake Download Warning" },
    ],
  },
];

export const metadata = pageMetadata({
  title: "Leonida HQ — Unofficial GTA 6 Guides & Tools",
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const recommendedGuides = guides.filter((guide) => guide.featured).slice(0, 6);
  const latestGuides = [...guides].sort((a, b) => new Date(b.updated) - new Date(a.updated)).slice(0, 6);
  const editorsPicks = guides.filter((guide) => guide.featured).slice(0, 5);
  const realCategories = categories.filter((cat) => cat !== "All");

  const siteLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}/#website`,
        name: site.name,
        url: absoluteUrl("/"),
        description: site.description,
        inLanguage: "en-GB",
        publisher: { "@id": `${absoluteUrl("/")}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${absoluteUrl("/search")}?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      organizationLd(),
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <section className="hero hero-with-art">
        <div className="hero-copy">
        <span className="hero-badge hero-anim">
          Unofficial fan guide · Original content · Updated {site.lastUpdated}
        </span>
        <h1 className="hero-anim">GTA 6 guides &amp; tools, <span className="hero-accent">written clearly.</span></h1>
        <p className="lead lead-summary hero-anim" style={{ "--d": "160ms" }}>
          Welcome to Leonida HQ. We write original, dated GTA 6 guides and
          build free tools that run in your browser. If something&apos;s
          confirmed, we say so. If it&apos;s only reported, we label it that
          way. And no, we don&apos;t offer downloads or made-up cheat codes.
        </p>
        <p className="byline hero-anim" style={{ "--d": "220ms" }}>
          By the {site.name} editors · Last updated {site.lastUpdated}
        </p>
        <form action="/search" method="get" role="search" className="hero-search hero-anim" style={{ "--d": "280ms" }}>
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
        <p className="muted hero-anim" style={{ "--d": "340ms" }}>Suggested searches</p>
        <div className="chip-row hero-chips hero-anim" style={{ "--d": "380ms" }} role="group" aria-label="Suggested searches">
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
        <div className="hero-actions hero-anim" style={{ "--d": "440ms" }}>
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
          <li className="hero-anim" style={{ "--d": "520ms" }}><strong>{guides.length}</strong> original guides</li>
          <li className="hero-anim" style={{ "--d": "580ms" }}><strong>{tools.length}</strong> free tools</li>
          <li className="hero-anim" style={{ "--d": "640ms" }}><strong>{realCategories.length}</strong> categories</li>
          <li className="hero-anim" style={{ "--d": "700ms" }}><strong>0</strong> downloads or fake codes</li>
        </ul>
        </div>
        <div className="hero-visual hero-anim" style={{ "--d": "200ms" }}>
        <figure className="hero-figure">
          <HeroArt />
          <figcaption>
            Our own illustration, drawn for Leonida HQ. You won&apos;t find
            game artwork or screenshots anywhere on this site.
          </figcaption>
        </figure>
        <div className="hero-float-card hero-float-guide hero-anim" style={{ "--d": "560ms" }}>
          <span className="float-label">Editor&apos;s Pick</span>
          <Link href={`/guides/${editorsPicks[0].slug}`}>{editorsPicks[0].title}</Link>
          <span className="float-meta">{editorsPicks[0].readingTime} min read</span>
        </div>
        <div className="hero-float-card hero-float-tool hero-anim" style={{ "--d": "660ms" }}>
          <span className="float-label">Free Tool</span>
          <Link href={tools[0].href}>{tools[0].name}</Link>
          <span className="float-meta">Runs in your browser</span>
        </div>
        </div>
        <p className="muted hero-facts hero-anim" style={{ "--d": "760ms" }}>
          A quick refresher: GTA VI launched on 19 November 2026 for PS5 and
          Xbox Series X|S. It&apos;s set in Leonida — Vice City included —
          and follows Jason Duval and Lucia Caminos. A PC release date still
          hasn&apos;t been announced.
        </p>
      </section>

      <section className="trust-strip reveal" aria-label="How this site works">
        <div><strong>Original writing</strong><span>Every guide written for this site, human-edited before publishing.</span></div>
        <div><strong>Honest labels</strong><span>Verified facts and reported information are never blurred together.</span></div>
        <div><strong>No downloads</strong><span>No fake codes, no APKs, no copied artwork or screenshots.</span></div>
        <div><strong>Private tools</strong><span>Calculators run in your browser. Nothing you type is sent to us.</span></div>
      </section>

      <SavedAndRecent />

      <section className="section finder-cta reveal" aria-labelledby="finder-heading">
        <div>
          <h2 id="finder-heading">Not sure where to start?</h2>
          <p className="sub">
            Answer five quick questions in the Guide Finder and get three
            guides plus one free tool picked for your experience, goal and
            platform. Takes under a minute, nothing is sent to us.
          </p>
        </div>
        <Link className="btn btn-primary" href="/guide-finder">
          Try the Guide Finder
        </Link>
      </section>


      <section className="section" aria-labelledby="paths-heading">
        <h2 className="reveal" id="paths-heading">Choose Your Path</h2>
        <p className="sub reveal">
          Not sure where to begin? Pick the route that sounds like you.
        </p>
        <div className="grid">
          {PATHS.map((path, i) => (
            <article key={path.title} className="card path-card reveal">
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
        <h2 className="reveal" id="picks-heading">Editor&apos;s Picks</h2>
        <p className="sub reveal">The guides we&apos;d hand a friend first.</p>
        <div className="picks-magazine">
          <article className="picks-feature reveal">
            <span className="picks-feature-art" aria-hidden="true">
              <CategoryArt category={editorsPicks[0].category} title="" />
            </span>
            <div className="picks-feature-body">
              <p className="card-kicker">Top pick · {editorsPicks[0].category}</p>
              <h3><Link href={`/guides/${editorsPicks[0].slug}`}>{editorsPicks[0].title}</Link></h3>
              <p>{editorsPicks[0].description}</p>
              <p className="muted">{editorsPicks[0].readingTime} min read · Updated {editorsPicks[0].updated}</p>
            </div>
          </article>
          <ol className="picks-list">
            {editorsPicks.slice(1).map((guide, index) => (
              <li key={guide.slug} className="picks-item reveal">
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
        <h2 className="reveal" id="tools-heading">Free Browser Tools</h2>
        <p className="sub reveal">
          Small planners and trackers that do one job each, right in your
          browser. Every tool page explains itself as you go, and nothing you
          type in is sent to us.
        </p>
        <div className="grid">
          {tools.slice(0, 6).map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
        <p style={{ marginTop: 18 }}>
          <Link href="/tools">See all {tools.length} tools</Link>
        </p>
      </section>

      <section className="section categories-band" aria-labelledby="categories-heading">
        <h2 className="reveal" id="categories-heading">Browse by Category</h2>
        <p className="sub reveal">Know what you&apos;re looking for? Jump straight to it.</p>
        <div className="grid category-grid">
          {realCategories.map((cat) => {
            const count = guides.filter((g) => g.category === cat).length;
            return (
              <article key={cat} className="card category-card reveal">
                <span className="category-thumb" aria-hidden="true">
                  <CategoryArt category={cat} title="" />
                </span>
                <h3>
                  <Link href={`/categories/${categorySlug(cat)}`}>{cat} guides</Link>
                </h3>
                <p>
                  {count} {count === 1 ? "guide" : "guides"}
                </p>
                <span className="card-link" aria-hidden="true">Browse category</span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="guides-heading">
        <h2 className="reveal" id="guides-heading">Recommended Guides</h2>
        <p className="sub reveal">
          A short list for newer players. Each guide shows when it was last
          updated, so you can judge how fresh the advice is.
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
        <h2 className="reveal" id="latest-heading">Latest Guides</h2>
        <p className="sub reveal">
          Fresh off the desk, newest first. The site was last updated{" "}
          {site.lastUpdated}.
        </p>
        <div className="grid">
          {latestGuides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="checklist-heading">
        <h2 className="reveal" id="checklist-heading">Before Your Next Session</h2>
        <p className="sub reveal">
          Thirty seconds before you press play. Copy it, reuse it, thank
          yourself later.
        </p>
        <div className="reveal"><CopyChecklist /></div>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <h2 className="reveal" id="faq-heading">Frequently Asked Questions</h2>
        <div className="faq-accordion">
          {FAQS.map((faq) => (
            <details key={faq.q} className="faq-item reveal">
              <summary>{faq.q}</summary>
              <p>
                {faq.a} <Link href={faq.href}>{faq.linkText}</Link>
              </p>
            </details>
          ))}
        </div>
        <div className="notice editorial-note reveal" style={{ marginTop: 24 }}>
          <p>
            <strong>One word of caution:</strong> this site was last updated
            on {site.lastUpdated}. After the reported 8 December 2026 patch,
            some older money tricks may simply have stopped working — so
            glance at the date on a guide before you follow it. The{" "}
            <Link href="/guides/patch-notes-hub">Patch Notes Hub</Link> keeps
            the dates and details in one place.
          </p>
          <p>{disclaimerShort}</p>
        </div>
      </section>
    </div>
  );
}
