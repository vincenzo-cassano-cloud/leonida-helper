import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import DeskSpace from "@/components/tools/DeskSpace";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Desk Space Planner",
  description: "Desk width and depth against monitor, keyboard and console footprints, showing the surface left over and the depth remaining in front.",
  path: "/tools/desk-space-planner",
  image: "/tools/desk-space-planner/opengraph-image",
  imageAlt: "Desk Space Planner — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Desk Space Planner</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Desk Space Planner</h1>
        <ToolActions slug="desk-space-planner" name="Desk Space Planner" />
        <p>A desk always looks bigger in the shop than it does with a monitor, keyboard, console, controller dock and a mug all negotiating for the same corner. Most cramped setups were never measured — they were hoped into existence.</p>
        <p>This planner does the simple footprint maths before you buy. Enter the desk and the gear that touches it, and see how much surface genuinely remains for everything else.</p>
        <DeskSpace />
        <h2>Making a small desk feel bigger</h2>
        <p>Depth is usually the scarce dimension, not width. Our <Link href="/guides/playing-in-a-small-room-setup">small room setup guide</Link> covers the room around the desk, and the <Link href="/guides/desk-cable-management-guide">desk cable management guide</Link> reclaims the strip behind the monitor where cables breed. For the heights that go with the footprint, try the <Link href="/tools/monitor-height-calculator">Monitor Height Calculator</Link> and the <Link href="/tools/chair-desk-ergonomics-calculator">Chair & Desk Ergonomics Calculator</Link>.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Stand footprint or screen size — which matters here?</summary>
            <p>The stand. Screens overhang harmlessly; stands decide what else fits. If you use a monitor arm, enter the clamp footprint instead and enjoy the reclaimed depth.</p>
          </details>
          <details>
            <summary>How much free surface is enough?</summary>
            <p>There is no official number, but if the maths leaves under a third free, a mouse, notebook and drink will fight. Measure your mouse swing area and protect it first.</p>
          </details>
          <details>
            <summary>My console stands beside the desk. Does it count?</summary>
            <p>Only if it shares the top. Floor-standing consoles need airflow clearance instead — keep vents unblocked wherever it lives.</p>
          </details>
        </div>
        <ToolExtras slug="desk-space-planner" name="Desk Space Planner" />
      </article>
    </div>
  );
}
