import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import MonitorHeight from "@/components/tools/MonitorHeight";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Monitor Height & Desk Setup",
  description:
    "Enter seated eye height, desk height and screen size to find the comfortable monitor centre height, top edge and how far to raise the screen.",
  path: "/tools/monitor-height-calculator",
  image: "/tools/monitor-height-calculator/opengraph-image",
  imageAlt: "Monitor Height & Desk Setup Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Monitor Height &amp; Desk Setup Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Monitor Height &amp; Desk Setup Calculator</h1>
        <ToolActions slug="monitor-height-calculator" name="Monitor Height & Desk Setup Calculator" />
        <p>
          Neck ache after a long session is often blamed on the chair, but
          the screen is just as likely to be the culprit. Sit too low
          relative to the monitor and you spend the evening looking up; too
          high and you hunch down at it. The comfortable arrangement most
          ergonomics guidance settles on is simple: the centre of the screen
          a little below eye level, the top edge at or just below your eyes,
          so your gaze rests slightly downward — the way it naturally does
          when reading.
        </p>
        <p>
          You need three measurements. Sit as you actually play and measure
          from the floor to your eyes, then from the floor to the desktop,
          and add the screen size from the box. We assume a standard 16:9
          panel. The calculator turns that into a target centre height, the
          top and bottom edges, and how far the screen needs raising above
          the desk — which is usually the number that decides between a
          riser, an arm, or a heroic stack of books.
        </p>
        <MonitorHeight />
        <h2>Using the result without overthinking it</h2>
        <p>
          Height is only half the setup; distance is the other half, and the{" "}
          <Link href="/tools/viewing-distance-calculator">
            Viewing Distance Calculator
          </Link>{" "}
          covers how far back to sit for your screen size. Still choosing
          between a desk monitor and the living-room TV? Read{" "}
          <Link href="/guides/monitor-vs-tv-for-console-gaming">
            monitor versus TV for console gaming
          </Link>{" "}
          first. And if your hands ache before your neck does, the{" "}
          <Link href="/guides/controller-grip-and-comfort-ergonomics">
            controller grip and comfort guide
          </Link>{" "}
          is the one to open next.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Should the top of the screen be at eye level?</summary>
            <p>
              At or slightly below it, for most people. That puts the centre
              of the picture below your eyes, so your gaze angles gently
              down instead of up. Bifocal and varifocal wearers often prefer
              the screen a little lower still — comfort wins over any rule.
            </p>
          </details>
          <details>
            <summary>My screen needs raising a lot. Is that normal?</summary>
            <p>
              Often, yes. Many monitor stands sit low, and a tall seated eye
              height over a standard desk can easily want 10 cm or more of
              lift. A monitor arm or riser shelf is sturdier than books, but
              books are a perfectly good way to test the height first.
            </p>
          </details>
          <details>
            <summary>Does this work for a TV across the room?</summary>
            <p>
              The geometry still works — measure eye height from your sofa
              seat — but TVs are usually mounted for a room, not one chair.
              For a sofa setup, distance matters more; run the Viewing
              Distance Calculator as well.
            </p>
          </details>
        </div>
        <ToolExtras slug="monitor-height-calculator" name="Monitor Height & Desk Setup Calculator" />
      </article>
    </div>
  );
}
