import Link from "next/link";
import { site, disclaimerShort } from "@/lib/site";
import { tools } from "@/lib/tools";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong>{site.name}</strong>
          <p>{site.tagline}</p>
          <p className="muted">Last updated: {site.lastUpdated}</p>
        </div>
        <nav aria-label="Footer navigation">
          <h3>Explore</h3>
          <Link href="/guides">All Guides</Link>
          <Link href="/tools">All Tools</Link>
          <Link href="/search">Search</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Tools navigation">
          <h3>Popular Tools</h3>
          {tools.map((tool) => (
            <Link key={tool.slug} href={tool.href}>
              {tool.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Legal navigation">
          <h3>Legal</h3>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms of Use</Link>
          <Link href="/disclaimer">Disclaimer</Link>
        </nav>
      </div>
      <div className="container footer-note">
        <p>{disclaimerShort}</p>
      </div>
    </footer>
  );
}
