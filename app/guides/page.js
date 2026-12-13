import { Suspense } from "react";
import Link from "next/link";
import GuidesClient from "@/components/GuidesClient";
import { guides } from "@/lib/guides";

export const metadata = {
  title: "GTA 6 Guides",
  description:
    "Original GTA 6 beginner, buying, settings, completion and safety guides in clear English, each with an updated date.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div className="container">
      <section className="section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Guides</span>
        </nav>
        <h1 className="hero-anim" style={{ fontSize: "clamp(1.9rem,5vw,2.8rem)", margin: "10px 0" }}>
          GTA 6 <span className="gradient-text">Guides</span>
        </h1>
        <p className="sub hero-anim" style={{ "--d": "100ms" }}>
          All {guides.length} guides are original writing in clear English.
          Search by keyword or filter by category. Every guide shows its
          updated date so you know when the information was last checked.
        </p>
        <Suspense fallback={<p className="muted">Loading guides...</p>}>
          <GuidesClient />
        </Suspense>
      </section>
    </div>
  );
}
