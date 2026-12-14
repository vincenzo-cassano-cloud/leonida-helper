import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/lib/guides";
import { tools } from "@/lib/tools";
import { toolsForCategory } from "@/lib/related";
import { categoryInfo, categoryBySlug } from "@/lib/categories";
import { GuideCard, ToolCard } from "@/components/Cards";
import { CategoryArt } from "@/components/Illustrations";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryInfo.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (!cat) return { title: "Category Not Found" };
  const count = guides.filter((guide) => guide.category === cat.name).length;
  const description = `${count} original GTA 6 ${cat.name.toLowerCase()} guides on Leonida HQ. ${cat.tagline}.`;
  return {
    title: `${cat.name} Guides`,
    description,
    alternates: { canonical: `/categories/${cat.slug}` },
    openGraph: {
      title: `${cat.name} Guides | ${site.name}`,
      description,
      type: "website",
      siteName: site.name,
      url: `${site.url.replace(/\/$/, "")}/categories/${cat.slug}`,
    },
    twitter: { card: "summary_large_image", title: `${cat.name} Guides | ${site.name}`, description },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (!cat) notFound();
  const catGuides = guides.filter((guide) => guide.category === cat.name);
  const featured = catGuides.filter((guide) => guide.featured);
  const rest = catGuides.filter((guide) => !guide.featured);
  const relatedTools = (toolsForCategory[cat.name] || [])
    .map((toolSlug) => tools.find((tool) => tool.slug === toolSlug))
    .filter(Boolean);
  const otherCategories = categoryInfo.filter((item) => item.slug !== cat.slug);
  const base = site.url.replace(/\/$/, "");

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${base}/guides` },
      { "@type": "ListItem", position: 3, name: cat.name, item: `${base}/categories/${cat.slug}` },
    ],
  };
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${cat.name} Guides`,
    description: cat.intro,
    url: `${base}/categories/${cat.slug}`,
    isPartOf: { "@type": "WebSite", name: site.name, url: base },
  };

  return (
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
      <section className="category-hero hero-anim">
        <div>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
            <Link href="/guides">Guides</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">{cat.name}</span>
          </nav>
          <p className="card-kicker">Category · {catGuides.length} guides</p>
          <h1>{cat.name} Guides</h1>
          <p className="lead-summary">{cat.tagline}.</p>
          <p>{cat.intro}</p>
        </div>
        <div className="category-hero-art" aria-hidden="true">
          <CategoryArt category={cat.name} title="" />
        </div>
      </section>

      {featured.length > 0 && (
        <section className="section" aria-labelledby="cat-featured">
          <h2 className="reveal" id="cat-featured">Start With These</h2>
          <div className="grid">
            {featured.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="cat-all">
        <h2 className="reveal" id="cat-all">
          {featured.length > 0 ? "More in This Category" : "All Guides in This Category"}
        </h2>
        <div className="grid">
          {(featured.length > 0 ? rest : catGuides).map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>

      {relatedTools.length > 0 && (
        <section className="section tools-band" aria-labelledby="cat-tools">
          <h2 className="reveal" id="cat-tools">Tools That Pair With These Guides</h2>
          <div className="grid">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="cat-other">
        <h2 className="reveal" id="cat-other">Other Categories</h2>
        <div className="chip-row">
          {otherCategories.map((item) => (
            <Link key={item.slug} className="chip chip-link" href={`/categories/${item.slug}`}>
              {item.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
