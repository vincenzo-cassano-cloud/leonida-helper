import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import MissableChecker from "@/components/tools/MissableChecker";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "GTA 6 Missable Save Checker",
  description:
    "Answer a few questions and learn how important a manual save is before a big choice or new chapter in GTA 6. General advice only, no spoilers.",
  path: "/tools/missable-checker",
  image: "/tools/missable-checker/opengraph-image",
  imageAlt: "GTA 6 Missable Save Checker — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Missable Save Checker</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Missable Save Checker</h1>
        <ToolActions slug="missable-checker" name="Missable Save Checker" />
        <p>
          Missable content is anything that can become unavailable as the
          story moves forward. This tool does not list specific missions or
          items, because invented information would send you down the wrong
          path. Instead it asks about your situation: where you are in the
          story, when you last saved manually, whether side activities are
          unfinished, and what your goal is.
        </p>
        <p>
          From your answers it tells you how important a save is right now.
          Real protection always comes from your own habit: a manual save
          before major missions, big choices and new chapters, with a backup
          in another slot when you can. A ten-second save can protect hours of
          progress.
        </p>
        <MissableChecker />
        <h2>The three save slot system</h2>
        <p>
          Keep one slot for current progress, one backup from before a major
          mission, and one older safe point. Confirm your save at the end of
          every session. The full explanation is in our{" "}
          <Link href="/guides/manual-save-missables-guide">
            Manual Saves and Missables guide
          </Link>
          . If your target is 100%, use the{" "}
          <Link href="/tools/progress-tracker">Progress Tracker</Link>{" "}
          alongside it.
        </p>
        <ToolExtras slug="missable-checker" name="Missable Save Checker" />
      </article>
    </div>
  );
}
