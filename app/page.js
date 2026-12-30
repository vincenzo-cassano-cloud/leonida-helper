import Link from "next/link";
import { guides, categories } from "@/lib/guides";
import { tools } from "@/lib/tools";
import { site, disclaimerShort } from "@/lib/site";
import { ToolCard } from "@/components/Cards";
import CopyChecklist from "@/components/CopyChecklist";
import { HeroArt, CategoryArt } from "@/components/Illustrations";
import SavedAndRecent from "@/components/SavedAndRecent";
import { categoryInfo, categorySlug } from "@/lib/categories";
import { pageMetadata, absoluteUrl, organizationLd, isoDate, jsonLd } from "@/lib/seo";
import { ReadBadge } from "@/components/PersonalBadges";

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
    a: "No, and we'd rather be upfront about that. Neon Vice HQ is an unofficial fan guide with original writing. We're not affiliated with Rockstar Games or Take-Two Interactive.",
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

const QUICK_LINKS = [
  { href: "/guides/money-planning-guide", label: "GTA 6 money planning" },
  { href: "/guides/manual-save-missables-guide", label: "Manual saves & missables" },
  { href: "/guides/pc-release-fake-download-warning", label: "PC release status" },
  { href: "/guides/best-settings-general-guide", label: "Best GTA 6 settings" },
  { href: "/tools/progress-tracker", label: "100% progress tracker" },
];

const PATHS = [
  {
    title: "New to Leonida",
    accent: "gold",
    text: "First evenings, sorted. Get your bearings, learn the controls without rushing, and pick up the manual-save habit before you need it — not after.",
    links: [
      { href: "/guides/gta-6-start-here-roadmap", label: "Start with the beginner roadmap" },
      { href: "/guides/first-week-play-plan", label: "Follow the first-week play plan" },
      { href: "/guides/beginner-mistakes", label: "Skip the common beginner mistakes" },
    ],
  },
  {
    title: "Going for 100%",
    accent: "coral",
    text: "Completion rewards a system, not stamina. Work category by category, pace yourself against real numbers, and keep notes so nothing slips through.",
    links: [
      { href: "/guides/hundred-percent-planning", label: "Plan your 100% completion route" },
      { href: "/tools/progress-tracker", label: "Track progress in your browser" },
      { href: "/tools/completion-pace", label: "Check your completion pace" },
    ],
  },
  {
    title: "Spending smart",
    accent: "cyan",
    text: "Console, edition, accessories — compare the total cost first, steer clear of fakes, and never hand account details to anyone promising a shortcut.",
    links: [
      { href: "/guides/standard-vs-ultimate-edition", label: "Compare Standard and Ultimate editions" },
      { href: "/guides/budget-gaming-setup", label: "Build a budget GTA 6 setup" },
      { href: "/guides/pc-release-fake-download-warning", label: "Spot fake downloads and APKs" },
    ],
  },
];

export const metadata = pageMetadata({
  title: "Neon Vice HQ — Unofficial GTA 6 Guides & Tools",
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

function SectionHead({ eyebrow, title, sub, href, linkText, id, tone }) {
  return (
    <div className={`hp-head reveal hp-tone-${tone}`}>
      <div>
        <p className="hp-eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
        {sub ? <p className="hp-sub">{sub}</p> : null}
      </div>
      {href ? (
        <Link className="hp-view-all" href={href}>
          {linkText} <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  // Curated pillar picks (one per major intent), not array order.
  const PICK_SLUGS = [
    "gta-6-start-here-roadmap",
    "best-settings-general-guide",
    "manual-save-missables-guide",
    "hundred-percent-planning",
    "after-a-patch-checklist",
  ];
  const editorsPicks = PICK_SLUGS.map((slug) => guides.find((g) => g.slug === slug)).filter(Boolean);
  const pickSlugs = new Set(editorsPicks.map((guide) => guide.slug));
  const latestGuides = [...guides]
    .sort((a, b) => new Date(b.updated) - new Date(a.updated))
    .filter((guide) => !pickSlugs.has(guide.slug))
    .slice(0, 6);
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
      acceptedAnswer: { "@type": "Answer", text: faq.a.replace(/:$/, ".") },
    })),
  };

  return (
    <div className="container hp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd) }} />

      {/* ---------- Cover hero ---------- */}
      <section className="hp-hero" aria-labelledby="hp-title">
        <div className="hp-hero-copy">
          <p className="hp-badge">
            <span className="hp-badge-dot" aria-hidden="true" />
            Unofficial fan guide · Original content · Updated {site.lastUpdated}
          </p>
          <h1 id="hp-title">
            GTA 6 guides &amp; tools, <span className="hero-accent">written clearly.</span>
          </h1>
          <p className="hp-lead">
            Welcome to Neon Vice HQ — your neon-lit corner of Leonida and Vice City.
            Original, dated guides for beginners, money, saves, settings and
            the long road to 100%, plus free tools that run in your browser.
            Confirmed facts are labelled confirmed. Reported stuff is labelled
            reported. No downloads, no made-up cheat codes.
          </p>
          <form action="/search" method="get" role="search" className="hero-search hp-search">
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
          <nav className="hp-quick" aria-label="Popular starting points">
            {QUICK_LINKS.map((link) => (
              <Link key={link.href} className="hp-quick-link" href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hp-hero-actions">
            <Link className="btn btn-primary hp-cta" href="/guide-finder">
              Find my guides <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn btn-ghost hp-cta" href="/guides/gta-6-start-here-roadmap">
              Start with the beginner roadmap
            </Link>
          </div>
          <ul className="hp-stats" aria-label="Site highlights">
            <li><strong>{guides.length}</strong> original guides</li>
            <li><strong>{tools.length}</strong> free tools</li>
            <li><strong>{realCategories.length}</strong> categories</li>
            <li><strong>0</strong> downloads or fake codes</li>
          </ul>
        </div>
        <div className="hp-hero-visual">
          <figure className="hp-hero-figure">
            <HeroArt />
          </figure>
          <div className="hp-float">
            <span className="float-label">Free tool</span>
            <Link href={tools[0].href}>{tools[0].name}</Link>
            <span className="float-meta">Tick things off, watch the percentage climb</span>
          </div>
          <p className="hp-hero-facts">
            GTA VI launched 19 November 2026 for PS5 and Xbox Series X|S, set
            in Leonida — Vice City included — following Jason Duval and Lucia
            Caminos. No PC release date has been announced.
          </p>
        </div>
      </section>

      {/* ---------- Category ticker ---------- */}
      <nav className="hp-ticker reveal" aria-label="Browse guide categories">
        <span className="hp-ticker-label">Jump to</span>
        {realCategories.map((cat) => (
          <Link key={cat} href={`/categories/${categorySlug(cat)}`}>
            {cat}
          </Link>
        ))}
        <Link href="/guides">All {guides.length} guides</Link>
      </nav>

      {/* ---------- Editor's picks magazine ---------- */}
      <section className="hp-section" aria-labelledby="picks-heading">
        <SectionHead
          eyebrow="Editor's Picks"
          title="Essential GTA 6 guides to read first"
          sub="The five we'd hand a friend before their first session — no spoilers, no filler."
          href="/guides"
          linkText={`Browse all ${guides.length} GTA 6 guides`}
          id="picks-heading"
          tone="coral"
        />
        <div className="hp-picks">
          <article className="hp-pick-feature reveal">
            <span className="hp-pick-art" aria-hidden="true">
              <CategoryArt category={editorsPicks[0].category} title="" />
            </span>
            <div className="hp-pick-body">
              <p className="card-kicker">Top pick · {editorsPicks[0].category}<ReadBadge slug={editorsPicks[0].slug} /></p>
              <h3><Link href={`/guides/${editorsPicks[0].slug}`}>{editorsPicks[0].title}</Link></h3>
              <p>{editorsPicks[0].description}</p>
              <p className="muted">
                {editorsPicks[0].readingTime} min read · Updated{" "}
                <time dateTime={isoDate(editorsPicks[0].updated)}>{editorsPicks[0].updated}</time>
              </p>
            </div>
          </article>
          <ol className="hp-pick-list">
            {editorsPicks.slice(1).map((guide, index) => (
              <li key={guide.slug} className="hp-pick-item reveal">
                <span className="hp-rank" aria-hidden="true">{index + 2}</span>
                <div>
                  <h3><Link href={`/guides/${guide.slug}`}>{guide.title}</Link><ReadBadge slug={guide.slug} /></h3>
                  <p className="muted">
                    {guide.category} · {guide.readingTime} min read · Updated{" "}
                    <time dateTime={isoDate(guide.updated)}>{guide.updated}</time>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Paths ---------- */}
      <section className="hp-section" aria-labelledby="paths-heading">
        <SectionHead
          eyebrow="Choose your path"
          title="Start with what you need"
          sub="Three routes through the library, depending on where you are right now."
          id="paths-heading"
          tone="gold"
        />
        <div className="hp-paths">
          {PATHS.map((path, i) => (
            <article key={path.title} className={`hp-path hp-path-${path.accent} reveal`}>
              <span className="hp-path-num" aria-hidden="true">{i + 1}</span>
              <h3>{path.title}</h3>
              <p>{path.text}</p>
              <ul>
                {path.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label} <span aria-hidden="true">→</span></Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="hp-finder reveal">
          <div>
            <h3>Still not sure which guide you need?</h3>
            <p>
              Answer five quick questions and the Guide Finder picks three
              guides plus one free tool for your experience, goal and platform.
              Under a minute, nothing sent to us.
            </p>
          </div>
          <Link className="btn btn-primary" href="/guide-finder">
            Find guides for your goal and platform
          </Link>
        </div>
      </section>

      {/* ---------- Tools band ---------- */}
      <section className="hp-section hp-tools" aria-labelledby="tools-heading">
        <SectionHead
          eyebrow="Free browser tools"
          title="Planners & trackers that do one job well"
          sub="Each tool explains itself as you go, and nothing you type is sent to us — it all stays in your browser."
          href="/tools"
          linkText={`See all ${tools.length} free GTA 6 tools`}
          id="tools-heading"
          tone="cyan"
        />
        <div className="hp-tool-rail">
          {tools.slice(0, 6).map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* ---------- Categories ---------- */}
      <section className="hp-section" aria-labelledby="categories-heading">
        <SectionHead
          eyebrow="Browse by category"
          title="Every corner of Leonida, organised"
          sub="Know what you're looking for? Jump straight to the shelf it lives on."
          id="categories-heading"
          tone="gold"
        />
        <div className="hp-cats">
          {categoryInfo.map((cat, i) => {
            const count = guides.filter((g) => g.category === cat.name).length;
            return (
              <article key={cat.slug} className={`hp-cat hp-cat-${(i % 4) + 1} reveal`}>
                <p className="hp-cat-count" aria-hidden="true">{count}</p>
                <h3>
                  <Link href={`/categories/${cat.slug}`}>
                    {cat.name === "Buying Guide" ? "GTA 6 buying guides" : `${cat.name} guides`}
                  </Link>
                </h3>
                <p className="hp-cat-tag">{cat.tagline}</p>
                <p className="hp-cat-meta">
                  {count} {count === 1 ? "guide" : "guides"} <span aria-hidden="true">→</span>
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------- Latest + checklist ---------- */}
      <section className="hp-section" aria-labelledby="latest-heading">
        <SectionHead
          eyebrow="Fresh off the desk"
          title="Recently updated guides"
          sub={`Newest first, with honest dates. The site was last updated ${site.lastUpdated}.`}
          href="/guides"
          linkText="Browse the full guide library"
          id="latest-heading"
          tone="violet"
        />
        <div className="hp-latest-wrap">
          <ol className="hp-latest">
            {latestGuides.map((guide) => (
              <li key={guide.slug} className="hp-latest-item reveal">
                <time dateTime={isoDate(guide.updated)}>{guide.updated}</time>
                <div>
                  <h3><Link href={`/guides/${guide.slug}`}>{guide.title}</Link><ReadBadge slug={guide.slug} /></h3>
                  <p className="muted">{guide.category} · {guide.readingTime} min read</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="hp-checklist reveal" aria-labelledby="checklist-heading">
            <p className="hp-eyebrow hp-tone-coral">Thirty seconds</p>
            <h3 id="checklist-heading">Before your next GTA 6 session</h3>
            <p className="hp-sub">Copy it, reuse it, thank yourself later.</p>
            <CopyChecklist />
          </aside>
        </div>
      </section>

      {/* ---------- Trust + personal ---------- */}
      <section className="hp-trust reveal" aria-labelledby="trust-heading">
        <h2 id="trust-heading" className="visually-hidden">How Neon Vice HQ works</h2>
        <div><strong>Original writing</strong><span>Every guide written for this site, human-edited before publishing.</span></div>
        <div><strong>Honest labels</strong><span>Verified facts and reported information are never blurred together.</span></div>
        <div><strong>No downloads</strong><span>No fake codes, no APKs, no copied artwork or screenshots.</span></div>
        <div><strong>Private tools</strong><span>Calculators run in your browser. Nothing you type is sent to us.</span></div>
      </section>

      <SavedAndRecent />

      {/* ---------- FAQ ---------- */}
      <section className="hp-section" aria-labelledby="faq-heading">
        <SectionHead
          eyebrow="Questions"
          title="GTA 6 questions, answered honestly"
          id="faq-heading"
          tone="cyan"
        />
        <div className="hp-faq">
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
