import Link from "next/link";
import { tools } from "@/lib/tools";
import { ToolCard } from "@/components/Cards";

export const metadata = {
  title: "Free GTA 6 Tools",
  description:
    "Progress Tracker, Money Planner, Save Slot Planner, Budget Splitter, Completion Pace, Download Estimator and more free tools, each with clear English explanation.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <div className="container">
      <section className="section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Tools</span>
        </nav>
        <h1 className="hero-anim" style={{ fontSize: "clamp(1.9rem,5vw,2.8rem)", margin: "10px 0" }}>
          Free <span className="gradient-text">Tools</span>
        </h1>
        <p className="sub hero-anim" style={{ "--d": "100ms" }}>
          All {tools.length} tools make planning easier. None of them connects to the game
          and none sends your data anywhere. The Progress Tracker saves your
          checklist in your own browser. Every tool page explains why and how
          to use it, so no page is just a bare tool.
        </p>
        <div className="grid">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
        <div className="notice reveal" style={{ marginTop: 28 }}>
          <p>
            <strong>Note:</strong> These are general planning tools. They
            contain no invented cheat codes, locations or mission details.
            Always confirm real game information in the game itself and
            through official channels.
          </p>
        </div>
      </section>
    </div>
  );
}
