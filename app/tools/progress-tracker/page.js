import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ProgressTracker from "@/components/tools/ProgressTracker";

export const metadata = {
  title: "100% Progress Tracker - GTA 6 Checklist",
  description:
    "Tick off story, side activities, collectibles and trophies and watch your percentage grow. Progress is saved in your browser.",
  alternates: { canonical: "/tools/progress-tracker" },
    openGraph: {
      title: "100% Progress Tracker - GTA 6 Checklist",
      description: "Tick off story, side activities, collectibles and trophies and watch your percentage grow. Progress is saved in your browser.",
      type: "website",
      siteName: "Leonida HQ",
      url: "/tools/progress-tracker",
    },
    twitter: { card: "summary_large_image", title: "100% Progress Tracker - GTA 6 Checklist", description: "Tick off story, side activities, collectibles and trophies and watch your percentage grow. Progress is saved in your browser." },
};

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Progress Tracker</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>100% Progress Tracker</h1>
        <p>
          Completing everything is a long road, and the hardest part is
          remembering what is done and what remains. This tracker lets you
          tick off categories as you go: story, side activities,
          collectibles, vehicles and trophies. Each tick raises your
          percentage, so progress stays visible even in a slow week.
        </p>
        <p>
          One important point: this is your own checklist, not the game&apos;s
          official record. Always confirm real progress in the game&apos;s own
          progress menu. The tracker gives you order and motivation, so every
          session starts with a clear next job. Ticked items are saved only in
          your browser; nothing is sent to us.
        </p>
        <ProgressTracker />
        <h2>How to get the most from the tracker</h2>
        <p>
          Spend two minutes at the end of each session updating the tracker
          and making a manual save. Focus on one or two categories per week
          instead of everything at once, and confirm finished categories in
          the game menu. For the full system, read our{" "}
          <Link href="/guides/hundred-percent-planning">
            100% Completion Planning guide
          </Link>
          , and protect yourself from missable content with the{" "}
          <Link href="/guides/manual-save-missables-guide">
            Manual Saves and Missables guide
          </Link>
          .
        </p>
        <ToolExtras slug="progress-tracker" name="100% Progress Tracker" />
      </article>
    </div>
  );
}
