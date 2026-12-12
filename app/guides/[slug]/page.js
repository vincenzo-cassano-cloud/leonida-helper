import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, getGuide, getRelatedGuides } from "@/lib/guides";
import { GuideCard } from "@/components/Cards";
import { site, disclaimerShort } from "@/lib/site";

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
      url: `${site.url.replace(/\/$/, "")}/guides/${guide.slug}`,
    },
    twitter: {
      card: "summary",
      title: guide.title,
      description: guide.description,
    },
  };
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const related = getRelatedGuides(guide);
  const base = site.url.replace(/\/$/, "");

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    dateModified: "2026-12-12",
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${base}/guides/${guide.slug}`,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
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
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/guides">Guides</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">{guide.category}</span>
        </nav>
        <p className="card-kicker">{guide.category}</p>
        <h1>{guide.title}</h1>
        <p className="meta">
          Updated {guide.updated} · {guide.readingTime} min read · Leonida
          Helper (unofficial fan guide)
        </p>
        <p>
          <strong>{guide.description}</strong>
        </p>

        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </section>
        ))}

        <div className="tips-box">
          <h2>Quick Checklist</h2>
          <ul>
            {guide.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="faq-box">
          <h2>Frequently Asked Questions</h2>
          {guide.faqs.map((faq) => (
            <div key={faq.q}>
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="notice">
          <p>{disclaimerShort}</p>
        </div>

        <p style={{ marginTop: 24 }}>
          <Link href="/guides">Back to all guides</Link> ·{" "}
          <Link href="/tools">Try the free tools</Link>
        </p>
      </article>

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
