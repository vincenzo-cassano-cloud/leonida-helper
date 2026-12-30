import Link from "next/link";
import SearchClient from "@/components/SearchClient";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Search Guides and Tools",
  description:
    "Search every Neon Vice HQ GTA 6 guide and free browser tool in one place: money, saves, settings, downloads, completion and safety topics.",
  path: "/search",
  noindex: true,
});

// Static page: SearchClient reads ?q= from the URL in the
// browser, so /search itself is CDN-served (and noindex).
export default function SearchPage() {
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
        <SearchClient />
      </section>
    </div>
  );
}
