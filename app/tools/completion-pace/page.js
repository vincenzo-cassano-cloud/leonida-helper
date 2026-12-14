import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import CompletionPace from "@/components/tools/CompletionPace";

export const metadata = {
  title: "Completion Pace Calculator - Estimate Your 100% Date",
  description:
    "Enter your current and target completion, the percentage you gain per session and your sessions per week to estimate sessions, weeks and finish date.",
  alternates: { canonical: "/tools/completion-pace" },
    openGraph: {
      title: "Completion Pace Calculator - Estimate Your 100% Date",
      description: "Enter your current and target completion, the percentage you gain per session and your sessions per week to estimate sessions, weeks and finish date.",
      type: "website",
      siteName: "Leonida HQ",
      url: "/tools/completion-pace",
    },
    twitter: { card: "summary_large_image", title: "Completion Pace Calculator - Estimate Your 100% Date", description: "Enter your current and target completion, the percentage you gain per session and your sessions per week to estimate sessions, weeks and finish date." },
};

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Completion Pace</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Completion Pace Calculator</h1>
        <p>
          Chasing full completion is a marathon, and the hardest part is
          often not knowing whether you are weeks or months from the finish.
          A pace estimate turns that uncertainty into a plan: once you know
          roughly how much progress one session gives you, you can see
          whether your target is a comfortable routine or a schedule that
          needs adjusting before it starts to feel like a second job.
        </p>
        <p>
          Check your current percentage in the game&apos;s own progress menu,
          set your target, and enter how much percentage you usually gain in
          one sitting plus how many sessions you play each week. The
          calculator shows the percentage still to gain, the sessions and
          weeks remaining, a progress bar, and the approximate date you
          would reach your target at that pace.
        </p>
        <CompletionPace />
        <h2>Keep the pace sustainable</h2>
        <p>
          Progress rarely arrives evenly: story missions may move the
          percentage quickly, while collectibles and side activities can
          feel slow, so update your per-session figure every week or two
          using your real numbers. Work area by area instead of crossing the
          map for single tasks, and finish one category at a time so your
          progress stays visible. If the estimated date feels too distant,
          a modest extra session each week usually helps more than marathon
          sittings. For the full strategy, read our{" "}
          <Link href="/guides/hundred-percent-planning">
            100% completion planning guide
          </Link>
          .
        </p>
        <ToolExtras slug="completion-pace" name="Completion Pace Calculator" />
      </article>
    </div>
  );
}
