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

function computedReadingTime(guide) {
  const words = guide.sections
    .flatMap((section) => section.body)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.round(words / 190));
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
  if (!guide) return { title: "Guide Not Found" };
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: "article",
      siteName: site.name,
      url: `${site.url.replace(/\/$/, "")}/guides/${guide.slug}`,
      modifiedTime: new Date(guide.updated).toISOString(),
      section: guide.category,
      authors: [author],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
    },
  };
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
  const readingTime = computedReadingTime(guide);
  const base = site.url.replace(/\/$/, "");

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: new Date(guide.updated).toISOString().slice(0, 10),
    dateModified: new Date(guide.updated).toISOString().slice(0, 10),
    image: `${base}/opengraph-image`,
    author: { "@type": "Organization", name: author, url: `${base}/about` },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: `${base}/favicon.svg` },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${base}/guides/${guide.slug}`,
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${base}/guides` },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title,
        item: `${base}/guides/${guide.slug}`,
      },
    ],
  };
  const relatedTools = (toolsForCategory[guide.category] || [])
    .map((slug) => tools.find((tool) => tool.slug === slug))
    .filter(Boolean);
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/guides">Guides</Link> <span aria-hidden="true">/</span>{" "}
          <Link href={`/categories/${categorySlug(guide.category)}`}>{guide.category}</Link>
        </nav>
        <p className="card-kicker hero-anim">{guide.category}</p>
        <h1 className="hero-anim" style={{ "--d": "70ms" }}>{guide.title}</h1>
        <p className="byline hero-anim" style={{ "--d": "140ms" }}>
          By {author} · Updated {guide.updated} · {readingTime} min read
        </p>
        <p className="lead-summary hero-anim" style={{ "--d": "210ms" }}>{guide.description}</p>
        <GuideActions slug={guide.slug} title={guide.title} />
        <figure className="guide-figure hero-anim" style={{ "--d": "290ms" }}>
          <CategoryArt
            category={guide.category}
            title={`Original Leonida HQ illustration for this ${guide.category} guide: a sunset over a city skyline with palm trees`}
          />
          <figcaption>
            Original Leonida HQ illustration for {guide.category} guides. No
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
            {section.body.map((paragraph, index) => (
              <p key={index}>{renderInline(paragraph)}</p>
            ))}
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
            <Link href="/contact">Tell us</Link> and we will check it.
          </p>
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
