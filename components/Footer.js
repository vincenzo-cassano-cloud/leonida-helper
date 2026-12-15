import Link from "next/link";
import { site, disclaimerShort } from "@/lib/site";
import { tools } from "@/lib/tools";
import { categoryInfo } from "@/lib/categories";
import Logo from "@/components/Logo";
import { isoDate } from "@/lib/seo";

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
          <p className="muted">Last updated: <time dateTime={isoDate(site.lastUpdated)}>{site.lastUpdated}</time></p>
        </div>
        <nav aria-label="Explore">
          <h2 className="footer-heading">Explore</h2>
          <Link prefetch={false} href="/guides">Guides</Link>
          <Link prefetch={false} href="/tools">Tools</Link>
          <Link prefetch={false} href="/guide-finder">Guide Finder</Link>
          <Link prefetch={false} href="/search">Search</Link>
          <Link prefetch={false} href="/saved">Saved Guides</Link>
          <a href="/feed.xml">RSS Feed</a>
          <Link prefetch={false} href="/about">About</Link>
          <Link prefetch={false} href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Categories">
          <h2 className="footer-heading">Categories</h2>
          {categoryInfo.map((cat) => (
            <Link key={cat.slug} href={`/categories/${cat.slug}`}>
              {cat.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Tools">
          <h2 className="footer-heading">Tools</h2>
          {tools.slice(0, 5).map((tool) => (
            <Link key={tool.slug} href={tool.href}>
              {tool.name}
            </Link>
          ))}
          <Link prefetch={false} href="/tools">All Tools</Link>
        </nav>
        <nav aria-label="Legal">
          <h2 className="footer-heading">Legal</h2>
          <Link prefetch={false} href="/editorial-policy">Editorial Policy</Link>
          <Link prefetch={false} href="/privacy-policy">Privacy Policy</Link>
          <Link prefetch={false} href="/terms">Terms of Use</Link>
          <Link prefetch={false} href="/disclaimer">Disclaimer</Link>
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
