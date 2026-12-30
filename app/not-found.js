import Link from "next/link";
export const metadata = {
  title: "Page Not Found",
  description:
    "The page you were looking for does not exist on Neon Vice HQ. Search the guides and tools, or head back to the homepage.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="container">
      <section className="hero">
        <span className="hero-badge">Error 404</span>
        <h1>
          Wrong Turn in <span className="gradient-text">Leonida</span>
        </h1>
        <p className="lead">
          The page you were looking for does not exist, or it may have moved.
          Try a search, or head back to the guides and tools.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="/search">
            Search the Site
          </Link>
          <Link className="btn btn-ghost" href="/">
            Back to Home
          </Link>
          <Link className="btn btn-ghost" href="/guides">
            All Guides
          </Link>
        </div>
      </section>
    </div>
  );
}
