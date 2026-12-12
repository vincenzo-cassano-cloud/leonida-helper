import Link from "next/link";
import { guides } from "@/lib/guides";
import { tools } from "@/lib/tools";
import { GuideCard, ToolCard } from "@/components/Cards";

export const metadata = {
  title: "Search Guides and Tools",
  description: "Search every Leonida Helper guide and tool in one place.",
  alternates: { canonical: "/search" },
};

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = (params?.q || "").toString().trim();
  const q = query.toLowerCase();

  const matchedGuides = q
    ? guides.filter(
        (guide) =>
          guide.title.toLowerCase().includes(q) ||
          guide.description.toLowerCase().includes(q) ||
          guide.category.toLowerCase().includes(q)
      )
    : [];
  const matchedTools = q
    ? tools.filter(
        (tool) =>
          tool.name.toLowerCase().includes(q) ||
          tool.description.toLowerCase().includes(q) ||
          tool.tagline.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="container">
      <section className="section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Search</span>
        </nav>
        <h1 style={{ fontSize: "clamp(1.9rem,5vw,2.8rem)", margin: "10px 0" }}>
          Search <span className="gradient-text">Everything</span>
        </h1>
        <form action="/search" method="get" role="search" className="hero-search">
          <label htmlFor="site-search" className="visually-hidden">
            Search guides and tools
          </label>
          <input
            id="site-search"
            name="q"
            type="search"
            className="search-input"
            placeholder="Try: money, save, PC, settings, tracker..."
            defaultValue={query}
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>

        {!q && (
          <div className="notice" style={{ marginTop: 24 }}>
            <p>
              Type a word above to search all {guides.length} guides and{" "}
              {tools.length} tools. Popular searches:{" "}
              <Link href="/search?q=money">money</Link>,{" "}
              <Link href="/search?q=save">save</Link>,{" "}
              <Link href="/search?q=PC">PC</Link>,{" "}
              <Link href="/search?q=settings">settings</Link>,{" "}
              <Link href="/search?q=tracker">tracker</Link>.
            </p>
          </div>
        )}

        {q && matchedGuides.length === 0 && matchedTools.length === 0 && (
          <div className="notice" style={{ marginTop: 24 }} aria-live="polite">
            <p>
              Nothing matched &quot;{query}&quot;. Try a shorter word such as
              money, save, PC or settings, or browse{" "}
              <Link href="/guides">all guides</Link> and{" "}
              <Link href="/tools">all tools</Link>.
            </p>
          </div>
        )}

        {matchedTools.length > 0 && (
          <>
            <h2 style={{ marginTop: 36 }}>Tools</h2>
            <div className="grid">
              {matchedTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </>
        )}

        {matchedGuides.length > 0 && (
          <>
            <h2 style={{ marginTop: 36 }}>Guides</h2>
            <div className="grid">
              {matchedGuides.map((guide) => (
                <GuideCard key={guide.slug} guide={guide} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
