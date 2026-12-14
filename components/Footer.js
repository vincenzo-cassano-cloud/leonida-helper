import Link from "next/link";
import { site, disclaimerShort } from "@/lib/site";
import { tools } from "@/lib/tools";
import { categoryInfo } from "@/lib/categories";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <span className="footer-brand">
            <Logo size={40} />
            <strong>{site.name}</strong>
          </span>
          <p>{site.tagline}</p>
          <p className="muted">Last updated: {site.lastUpdated}</p>
        </div>
        <nav aria-label="Explore">
          <h3>Explore</h3>
          <Link href="/guides">Guides</Link>
          <Link href="/tools">Tools</Link>
          <Link href="/search">Search</Link>
          <Link href="/saved">Saved Guides</Link>
          <a href="/feed.xml">RSS Feed</a>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Categories">
          <h3>Categories</h3>
          {categoryInfo.map((cat) => (
            <Link key={cat.slug} href={`/categories/${cat.slug}`}>
              {cat.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Tools">
          <h3>Tools</h3>
          {tools.slice(0, 5).map((tool) => (
            <Link key={tool.slug} href={tool.href}>
              {tool.name}
            </Link>
          ))}
          <Link href="/tools">All Tools</Link>
        </nav>
        <nav aria-label="Legal">
          <h3>Legal</h3>
          <Link href="/editorial-policy">Editorial Policy</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
          <Link href="/disclaimer">Disclaimer</Link>
        </nav>
      </div>
      <div className="container footer-note">
        <p>
          <strong>Disclaimer:</strong> {disclaimerShort}
        </p>
      </div>
    </footer>
  );
}
