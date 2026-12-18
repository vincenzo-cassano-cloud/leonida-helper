import { memo } from "react";
import Link from "next/link";
import { CategoryArt, ToolIcon } from "@/components/Illustrations";
import { categorySlug } from "@/lib/categories";
import { isoDate, parseDisplayDate } from "@/lib/seo";
import { tools as allTools } from "@/lib/tools";
import { ReadBadge, FavouriteToolButton } from "@/components/PersonalBadges";

const LATEST_TOOL_DATE = Math.max(...allTools.map((t) => parseDisplayDate(t.updated)?.getTime() || 0));
function isRecentTool(tool) {
  const t = parseDisplayDate(tool.updated)?.getTime() || 0;
  return LATEST_TOOL_DATE - t <= 3 * 24 * 60 * 60 * 1000;
}

export const ToolCard = memo(function ToolCard({ tool }) {
  return (
    <article className="card tool-card reveal">
      <span className="tool-icon-wrap">
        <ToolIcon slug={tool.slug} />
      </span>
      <p className="card-kicker">Browser Tool{isRecentTool(tool) ? <span className="new-badge">New</span> : null}</p>
      <FavouriteToolButton slug={tool.slug} name={tool.name} compact />
      <h3>
        <Link href={tool.href} prefetch={false}>{tool.name}</Link>
      </h3>
      <p className="card-tagline">{tool.tagline}</p>
      <p>{tool.description}</p>
      <span className="card-link" aria-hidden="true">
        Open tool →
      </span>
    </article>
  );
});

export const GuideCard = memo(function GuideCard({ guide }) {
  return (
    <article className="card guide-card reveal">
      <span className="card-thumb" aria-hidden="true">
        <CategoryArt category={guide.category} title="" />
      </span>
      <p className="card-kicker"><Link href={`/categories/${categorySlug(guide.category)}`}>{guide.category}</Link><ReadBadge slug={guide.slug} /></p>
      <h3>
        <Link href={`/guides/${guide.slug}`} prefetch={false}>{guide.title}</Link>
      </h3>
      <p>{guide.description}</p>
      <p className="muted">
        {guide.readingTime} min read · Updated{" "}
        <time dateTime={isoDate(guide.updated)}>{guide.updated}</time>
      </p>
    </article>
  );
});
