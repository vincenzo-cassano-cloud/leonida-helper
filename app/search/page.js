import Link from "next/link";
import SearchClient from "@/components/SearchClient";

export const metadata = {
  title: "Search Guides and Tools",
  description: "Search every Leonida HQ guide and tool in one place.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = (params?.q || "").toString().trim();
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
        <SearchClient initialQuery={query} />
      </section>
    </div>
  );
}
