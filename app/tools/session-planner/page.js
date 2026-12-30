import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import SessionPlanner from "@/components/tools/SessionPlanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "GTA 6 Session Planner: Play Time",
  description:
    "Enter your total goal in hours, session length and sessions per week. The planner estimates your sessions, weeks and finish date.",
  path: "/tools/session-planner",
  image: "/tools/session-planner/opengraph-image",
  imageAlt: "GTA 6 Session Planner: Play Time — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Session Planner</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Session Planner</h1>
        <ToolActions slug="session-planner" name="Session Planner" />
        <p>
          A big open-world game can swallow whole evenings without you
          noticing, so it helps to decide in advance how much time you want
          to give it. Whether your goal is finishing the story, exploring at
          your own pace or working towards full completion, turning that goal
          into a weekly routine keeps the game enjoyable instead of letting
          it compete with sleep, work and family time.
        </p>
        <p>
          Enter your total goal in hours, how long one sitting usually lasts
          for you, and how many sessions you realistically play each week.
          The planner works out how many sessions and weeks you need, how
          many hours that is per week, and the approximate date you would
          finish if you started today and kept that pace.
        </p>
        <SessionPlanner />
        <h2>Make the plan easy to keep</h2>
        <p>
          Be honest rather than optimistic: a plan built on sessions you will
          actually play beats an ambitious one you abandon after a week. If
          the finish date feels too far away, you can add one short session
          rather than stretching every sitting, and if life gets busy, the
          goal simply moves — the game will wait. Shorter, regular sessions
          also make it easier to remember where you left off. For help
          deciding what to do with those sessions first, read our{" "}
          <Link href="/guides/gta-6-start-here-roadmap">
            GTA 6 start-here roadmap
          </Link>
          .
        </p>
        <ToolExtras slug="session-planner" name="Session Planner" />
      </article>
    </div>
  );
}
