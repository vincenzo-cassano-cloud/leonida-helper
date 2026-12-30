import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, getGuide, getRelatedGuides } from "@/lib/guides";
import { GuideCard, ToolCard } from "@/components/Cards";
import { CategoryArt } from "@/components/Illustrations";
import { tools } from "@/lib/tools";
import { toolsForCategory } from "@/lib/related";
import { site, author, disclaimerShort } from "@/lib/site";
import { categorySlug } from "@/lib/categories";
import GuideActions from "@/components/GuideActions";
import { pageMetadata, absoluteUrl, isoDate, parseDisplayDate, breadcrumbLd, jsonLd } from "@/lib/seo";

// Inline links in guide copy use [label](/guides/slug) syntax.
function renderInline(text) {
  const parts = text.split(/(\[[^\]]+\]\(\/[a-z0-9\/-]+\))/gi);
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\((\/[a-z0-9\/-]+)\)$/i);
    if (match) {
      return (
        <Link key={index} href={match[2]}>
          {match[1]}
        </Link>
      );
    }
    return part;
  });
}

function headingId(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide Not Found", robots: { index: false, follow: true } };
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    type: "article",
    // Long titles skip the " | Neon Vice HQ" suffix so they are not
    // truncated in search results.
    absoluteTitle: guide.title.length > 46,
    image: `/guides/${guide.slug}/opengraph-image`,
    imageAlt: `${guide.title} — Neon Vice HQ ${guide.category} guide, original sunset skyline illustration`,
    article: {
      publishedTime: parseDisplayDate(guide.published || guide.updated).toISOString(),
      modifiedTime: parseDisplayDate(guide.updated).toISOString(),
      authors: [author],
      section: guide.category,
    },
  });
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  let related = getRelatedGuides(guide);
  if (related.length < 3) {
    const fillers = guides.filter(
      (g) => g.slug !== guide.slug && g.category === guide.category && !related.includes(g)
    );
    related = [...related, ...fillers].slice(0, 3);
  }
  const sameCategory = guides.filter((g) => g.category === guide.category);
  const catIndex = sameCategory.findIndex((g) => g.slug === guide.slug);
  const prevGuide = catIndex > 0 ? sameCategory[catIndex - 1] : null;
  const nextGuide =
    catIndex < sameCategory.length - 1 ? sameCategory[catIndex + 1] : null;
  const readingTime = guide.readingTime;
  
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${absoluteUrl(`/guides/${guide.slug}`)}#article`,
    headline: guide.title,
    description: guide.description,
    inLanguage: "en-GB",
    articleSection: guide.category,
    datePublished: isoDate(guide.published || guide.updated),
    dateModified: isoDate(guide.updated),
    image: {
      "@type": "ImageObject",
      url: absoluteUrl(`/guides/${guide.slug}/opengraph-image`),
      width: 1200,
      height: 630,
    },
    author: { "@type": "Organization", name: author, url: absoluteUrl("/about") },
    publisher: {
      "@type": "Organization",
      "@id": `${absoluteUrl("/")}/#organization`,
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/icon-512.png"),
        width: 512,
        height: 512,
      },
    },
    isPartOf: { "@type": "WebSite", name: site.name, url: absoluteUrl("/") },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/guides/${guide.slug}`),
    },
  };
  const breadcrumbSchema = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.category, path: `/categories/${categorySlug(guide.category)}` },
    { name: guide.title, path: `/guides/${guide.slug}` },
  ]);
  // Cap at four curated tools so related guides are not pushed
  // far down the page (Settings alone maps to 14 tools).
  const relatedTools = (toolsForCategory[guide.category] || [])
    .map((slug) => tools.find((tool) => tool.slug === slug))
    .filter(Boolean)
    .slice(0, 4);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a.replace(/\[([^\]]+)\]\(\/[a-z0-9\/-]+\)/gi, "$1") },
    })),
  };

  return (
    <div className="container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/guides">Guides</Link> <span aria-hidden="true">/</span>{" "}
          <Link href={`/categories/${categorySlug(guide.category)}`}>{guide.category}</Link>{" "}
          <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">{guide.title}</span>
        </nav>
        <p className="card-kicker">{guide.category}</p>
        <h1>{guide.title}</h1>
        <p className="byline">
          By <Link href="/about">{author}</Link> · Published{" "}
          <time dateTime={isoDate(guide.published || guide.updated)}>{guide.published || guide.updated}</time> · Updated{" "}
          <time dateTime={isoDate(guide.updated)}>{guide.updated}</time> · {readingTime} min read
        </p>
        <p className="lead-summary">{guide.description}</p>
        <GuideActions slug={guide.slug} title={guide.title} />
        <figure className="guide-figure hero-anim" style={{ "--d": "290ms" }}>
          <CategoryArt
            category={guide.category}
            title={`Original Neon Vice HQ illustration for this ${guide.category} guide: a sunset over a city skyline with palm trees`}
          />
          <figcaption>
            Original Neon Vice HQ illustration for {guide.category} guides. No
            game artwork or screenshots are used on this site.
          </figcaption>
        </figure>

        <div className="article-layout">
        <nav className="toc-box" aria-label="In this guide">
          <h2>In This Guide</h2>
          <ol>
            {guide.sections.map((section) => (
              <li key={section.heading}>
                <a href={`#${headingId(section.heading)}`}>{section.heading}</a>
              </li>
            ))}
            <li><a href="#quick-checklist">Quick Checklist</a></li>
            <li><a href="#guide-faqs">Frequently Asked Questions</a></li>
          </ol>
        </nav>
        <div className="article-body">
        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2 id={headingId(section.heading)}>{section.heading}</h2>
            {section.body.map((paragraph, index) =>
              paragraph.startsWith("### ") ? (
                <h3 key={index}>{paragraph.slice(4)}</h3>
              ) : (
                <p key={index}>{renderInline(paragraph)}</p>
              )
            )}
          </section>
        ))}

        <div className="tips-box">
          <h2 id="quick-checklist">Quick Checklist</h2>
          <ul>
            {guide.tips.map((tip) => (
              <li key={tip}>{renderInline(tip)}</li>
            ))}
          </ul>
        </div>

        <div className="faq-box">
          <h2 id="guide-faqs">Frequently Asked Questions</h2>
          {guide.faqs.map((faq) => (
            <div key={faq.q}>
              <h3>{faq.q}</h3>
              <p>{renderInline(faq.a)}</p>
            </div>
          ))}
        </div>

        </div>
        </div>
        <div className="editorial-note">
          <p>
            <strong>How this guide was made:</strong> written and checked
            by the {author}. Verified facts, reported information and
            general advice are labelled as such, and details we cannot
            verify are not invented. Read our{" "}
            <Link href="/editorial-policy">Editorial Policy</Link> for the
            full standards, and our{" "}
            <Link href="/disclaimer">Disclaimer</Link> for the site&apos;s
            unofficial status. Spotted an error?{" "}
            <Link href="/contact">Tell us about the error</Link> and we will check it.
          </p>
          {guide.sources?.length > 0 && (
            <p>
              <strong>Sources checked:</strong>{" "}
              {guide.sources.map((source, index) => (
                <span key={source.url}>
                  {index > 0 ? " · " : ""}
                  <a href={source.url} rel="noopener noreferrer" target="_blank">
                    {source.label}
                  </a>
                </span>
              ))}
              . Prices, dates and patch details can change; the official
              store listing for your region always has the final word.
            </p>
          )}
          <p className="muted">{disclaimerShort}</p>
        </div>

        <nav className="prev-next" aria-label="More guides">
          {prevGuide ? (
            <Link className="prev-next-link" href={`/guides/${prevGuide.slug}`}>
              <span className="muted">Previous in {guide.category}</span>
              <strong>{prevGuide.title}</strong>
            </Link>
          ) : <span />}
          {nextGuide ? (
            <Link className="prev-next-link next" href={`/guides/${nextGuide.slug}`}>
              <span className="muted">Next in {guide.category}</span>
              <strong>{nextGuide.title}</strong>
            </Link>
          ) : <span />}
        </nav>

        <p style={{ marginTop: 24 }}>
          <Link href="/guides">Back to all guides</Link> ·{" "}
          <Link href="/tools">Try the free tools</Link>
        </p>
      </article>

      {relatedTools.length > 0 && (
        <section className="section" aria-labelledby="guide-tools-heading">
          <h2 id="guide-tools-heading">Free Tools for This Topic</h2>
          <p className="sub">
            Browser tools that pair with this guide. They run on your device
            and send nothing to us.
          </p>
          <div className="grid">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-heading">
          <h2 id="related-heading">Related Guides</h2>
          <div className="grid">
            {related.map((item) => (
              <GuideCard key={item.slug} guide={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
