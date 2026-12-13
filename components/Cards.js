import Link from "next/link";
import { CategoryArt, ToolIcon } from "@/components/Illustrations";

export function ToolCard({ tool }) {
  return (
    <article className="card tool-card reveal">
      <span className="tool-icon-wrap">
        <ToolIcon slug={tool.slug} />
      </span>
      <p className="card-kicker">Browser Tool</p>
      <h3>
        <Link href={tool.href}>{tool.name}</Link>
      </h3>
      <p className="card-tagline">{tool.tagline}</p>
      <p>{tool.description}</p>
      <Link className="card-link" href={tool.href}>
        Open tool <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export function GuideCard({ guide }) {
  return (
    <article className="card guide-card reveal">
      <Link
        className="card-thumb"
        href={`/guides/${guide.slug}`}
        tabIndex={-1}
        aria-hidden="true"
      >
        <CategoryArt category={guide.category} title="" />
      </Link>
      <p className="card-kicker">{guide.category}</p>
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
