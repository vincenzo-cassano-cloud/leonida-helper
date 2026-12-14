import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import SaveRotation from "@/components/tools/SaveRotation";

export const metadata = {
  title: "Save Slot Planner - Track Your Manual Saves",
  description:
    "Record each manual save slot with a label, note and date. The planner remembers your list in this browser and shows how old each save is.",
  alternates: { canonical: "/tools/save-rotation" },
    openGraph: {
      title: "Save Slot Planner - Track Your Manual Saves",
      description: "Record each manual save slot with a label, note and date. The planner remembers your list in this browser and shows how old each save is.",
      type: "website",
      siteName: "Leonida HQ",
      url: "/tools/save-rotation",
    },
    twitter: { card: "summary_large_image", title: "Save Slot Planner - Track Your Manual Saves", description: "Record each manual save slot with a label, note and date. The planner remembers your list in this browser and shows how old each save is." },
};

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Save Slot Planner</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Save Slot Planner</h1>
        <p>
          Manual saves are your safety net before a big story choice, a risky
          purchase or a long stretch of progress you would hate to repeat.
          The problem is memory: weeks later, a list of save slots with only
          dates tells you very little about which one holds the moment you
          want to return to, and overwriting the wrong slot can undo hours
          of careful play.
        </p>
        <p>
          This planner gives each save a name. When you make a manual save in
          the game, add it here with a short label, a note about what was
          happening, and the date. Your list is stored only in this browser,
          shows how many days old each save is, and lets you delete single
          slots or clear the whole list when you start fresh.
        </p>
        <SaveRotation />
        <h2>Rotate saves like a professional</h2>
        <p>
          Keep at least three manual saves in rotation: one recent save, one
          from before the last major story moment, and one older save you
          only overwrite when you are sure you will not go back. Label them
          by what happened, not just by date, and never rely on a single slot
          for everything. For the full method, including which moments are
          worth saving before, read our{" "}
          <Link href="/guides/manual-save-missables-guide">
            manual save and missables guide
          </Link>
          .
        </p>
        <ToolExtras slug="save-rotation" name="Save Slot Planner" />
      </article>
    </div>
  );
}
