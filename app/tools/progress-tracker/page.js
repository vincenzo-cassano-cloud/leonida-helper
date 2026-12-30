import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import ProgressTracker from "@/components/tools/ProgressTracker";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "GTA 6 100% Progress Tracker",
  description:
    "Tick off story, side activities, collectibles and trophies and watch your GTA 6 percentage grow. Your checklist is saved in your browser.",
  path: "/tools/progress-tracker",
  image: "/tools/progress-tracker/opengraph-image",
  imageAlt: "GTA 6 100% Progress Tracker — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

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
        <ToolActions slug="progress-tracker" name="100% Progress Tracker" />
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
