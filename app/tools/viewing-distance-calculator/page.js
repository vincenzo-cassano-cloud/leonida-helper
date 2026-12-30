import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import ViewingDistance from "@/components/tools/ViewingDistance";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Viewing Distance Calculator: TV",
  description:
    "Enter TV or monitor size and seating distance to see the usual comfort range and how much of your view the screen fills before you buy.",
  path: "/tools/viewing-distance-calculator",
  image: "/tools/viewing-distance-calculator/opengraph-image",
  imageAlt: "Viewing Distance Calculator: TV — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Viewing Distance Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Viewing Distance Calculator</h1>
        <ToolActions slug="viewing-distance-calculator" name="Viewing Distance Calculator" />
        <p>
          Screen size arguments usually start at the shop and end at the sofa,
          where a 65-inch TV turns out to be either glorious or faintly
          exhausting depending on how far back you sit. The missing number
          is distance. A screen that fills roughly 30 to 40 degrees of your
          horizontal view is the range most home-cinema guidance settles on:
          close enough to read fine detail and small text, far enough that
          fast camera movement doesn't swamp your whole field of vision.
        </p>
        <p>
          You need two figures. The screen size in inches — the diagonal,
          the number on the box — and the distance from the screen to where
          your eyes actually are when you play, not to the front edge of the
          sofa. We assume a standard 16:9 screen, which covers nearly every
          TV and console monitor. Shopping rather than rearranging? Run the
          size you're considering against the room you have, before money
          moves.
        </p>
        <ViewingDistance />
        <h2>Using the result without overthinking it</h2>
        <p>
          Treat the range as a starting point, not a law. Some players love
          sitting close and feeling surrounded; anyone who gets queasy during
          fast driving often prefers the far end, or a little beyond it —
          our{" "}
          <Link href="/guides/motion-sickness-and-comfort-settings">
            motion sickness and comfort settings guide
          </Link>{" "}
          covers that side properly. If you're choosing between a desk
          monitor and a living-room TV, read{" "}
          <Link href="/guides/monitor-vs-tv-for-console-gaming">
            monitor versus TV for console gaming
          </Link>{" "}
          first, then run both sizes through this calculator against your
          real seating distance. Once the screen is placed, the{" "}
          <Link href="/guides/tv-picture-calibration-guide">
            TV picture calibration guide
          </Link>{" "}
          sorts brightness and Game Mode, and the{" "}
          <Link href="/tools/settings-wizard">Settings Wizard</Link> suggests
          starting settings to match.
        </p>
        <ToolExtras slug="viewing-distance-calculator" name="Viewing Distance Calculator" />
      </article>
    </div>
  );
}
