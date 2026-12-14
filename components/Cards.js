import Link from "next/link";
import { CategoryArt, ToolIcon } from "@/components/Illustrations";
import { categorySlug } from "@/lib/categories";

export function ToolCard({ tool }) {
  return (
    <article className="card tool-card reveal">
      <span className="tool-icon-wrap">
        <ToolIcon slug={tool.slug} />
      </span>
      <p className="card-kicker">Browser Tool{tool.isNew ? <span className="new-badge">New</span> : null}</p>
      <h3>
        <Link href={tool.href}>{tool.name}</Link>
      </h3>
      <p className="card-tagline">{tool.tagline}</p>
      <p>{tool.description}</p>
      <Link className="card-link" href={tool.href} aria-label={`Open ${tool.name}`}>
        Open tool <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export function GuideCard({ guide }) {
  return (
    <article className="card guide-card reveal">
      <span className="card-thumb" aria-hidden="true">
        <CategoryArt category={guide.category} title="" />
      </span>
      <p className="card-kicker"><Link href={`/categories/${categorySlug(guide.category)}`}>{guide.category}</Link></p>
      <h3>
        <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
      </h3>
      <p>{guide.description}</p>
      <p className="muted">
        {guide.readingTime} min read · Updated {guide.updated}
      </p>
    </article>
  );
}
