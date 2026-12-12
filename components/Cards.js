import Link from "next/link";

export function ToolCard({ tool }) {
  return (
    <article className="card tool-card">
      <p className="card-kicker">Free Tool{tool.isNew ? <span className="new-badge">New</span> : null}</p>
      <h3>{tool.name}</h3>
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
    <article className="card guide-card">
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
