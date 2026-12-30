import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import BacklogPlanner from "@/components/tools/BacklogPlanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Game Backlog Planner",
  description:
    "How long is your backlog really? Games, honest hours each, hours a week and a detour buffer give a finish date you can plan around.",
  path: "/tools/backlog-planner",
  image: "/tools/backlog-planner/opengraph-image",
  imageAlt: "Game Backlog Planner — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Game Backlog Planner</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Game Backlog Planner</h1>
        <ToolActions slug="backlog-planner" name="Game Backlog Planner" />
        <p>
          Every backlog looks manageable until you add it up. Four games
          at twenty-five hours each is a hundred hours, and at six hours
          a week that is the best part of five months — before side
          content, restarts and the week you spend doing anything except
          playing. That is not a reason to feel guilty. It is a reason
          to plan with real numbers instead of vibes.
        </p>
        <p>
          Enter the games you genuinely intend to finish, an honest
          average for how long each will take you, and the hours you
          actually play in a normal week. Add a buffer for detours —
          twenty percent suits most people — and you will get a total,
          a week count and a rough finish date. If the date surprises
          you, shorten the list before you stretch the week.
        </p>
        <BacklogPlanner />
        <h2>Making the plan survive contact with life</h2>
        <p>
          Finish one game before starting the next; half-played games
          are where backlogs go to grow. Our{" "}
          <Link href="/guides/hundred-percent-planning">
            100% completion planning guide
          </Link>{" "}
          shows how to pace a single long game without burning out, and
          the{" "}
          <Link href="/guides/returning-after-a-break-guide">
            returning after a break guide
          </Link>{" "}
          helps when a backlog game has gone cold. For week-to-week
          rhythm, the{" "}
          <Link href="/tools/session-planner">Session Planner</Link> turns
          your available evenings into a schedule, and our{" "}
          <Link href="/guides/healthy-session-planning">
            healthy session planning guide
          </Link>{" "}
          keeps the plan kind to your sleep.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>How do I estimate hours per game?</summary>
            <p>
              Use your own history, not a store page. If story games
              usually take you 20–30 hours with detours, use that. When
              games vary wildly, split the backlog into two runs of this
              planner — short games and long ones — and add the weeks.
            </p>
          </details>
          <details>
            <summary>Why add a buffer?</summary>
            <p>
              Because nobody plays at laboratory efficiency. Side
              content, a boss that takes three evenings, a holiday, a
              new release that steals a week — the buffer is where real
              life goes, so the finish date stays believable.
            </p>
          </details>
          <details>
            <summary>Should sale games I never opened count?</summary>
            <p>
              Only if you truly intend to finish them. A backlog is a
              plan, not an inventory. Removing games you are keeping out
              of guilt is the fastest honest way to bring the finish
              date closer.
            </p>
          </details>
        </div>
        <ToolExtras slug="backlog-planner" name="Game Backlog Planner" />
      </article>
    </div>
  );
}
