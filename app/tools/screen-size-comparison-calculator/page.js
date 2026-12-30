import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import ScreenSizeComparison from "@/components/tools/ScreenSizeComparison";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Screen Size Comparison Calculator",
  description:
    "Compare two TV or monitor diagonals and see the real width, height and picture-area change — because area grows faster than the inch numbers suggest.",
  path: "/tools/screen-size-comparison-calculator",
  image: "/tools/screen-size-comparison-calculator/opengraph-image",
  imageAlt: "Screen Size Comparison Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Screen Size Comparison Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Screen Size Comparison Calculator</h1>
        <ToolActions slug="screen-size-comparison-calculator" name="Screen Size Comparison Calculator" />
        <p>
          Going from a 43-inch TV to a 55-inch one sounds like a modest
          step — twelve inches, barely a ruler. It is not. Picture area
          grows with the square of the diagonal, so that step is roughly
          64% more screen. The same maths works in reverse, which is why
          sizing down for a smaller room can feel like losing half the
          picture when the diagonal only dropped a little.
        </p>
        <p>
          Enter both diagonals — the size printed on the box — and we
          will show the real width and height of each 16:9 panel plus the
          area change. Width is the number to check against your stand
          or wall before ordering; shops advertise the diagonal, but
          furniture cares about the width.
        </p>
        <ScreenSizeComparison />
        <h2>Size is only half the decision</h2>
        <p>
          A bigger screen also wants more distance. Run your seating
          position through the{" "}
          <Link href="/tools/viewing-distance-calculator">
            Viewing Distance Calculator
          </Link>{" "}
          before committing, especially in a small room — our{" "}
          <Link href="/guides/playing-in-a-small-room-setup">
            small room gaming setup guide
          </Link>{" "}
          covers what to do when the room will not stretch. Still torn
          between a desk monitor and the living-room TV? Read{" "}
          <Link href="/guides/monitor-vs-tv-for-console-gaming">
            monitor versus TV for console gaming
          </Link>{" "}
          first, and once the new screen arrives, our{" "}
          <Link href="/guides/tv-game-mode-and-input-lag-guide">
            TV Game Mode and input lag guide
          </Link>{" "}
          gets it responding properly.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Why does a small diagonal step feel so big?</summary>
            <p>
              Because both width and height grow together. A diagonal
              28% longer means roughly 64% more area, since area scales
              with the square of the diagonal. Your eyes judge area, not
              the number on the box.
            </p>
          </details>
          <details>
            <summary>Does this work for ultrawide monitors?</summary>
            <p>
              No — the maths assumes a standard 16:9 panel, which covers
              TVs and most monitors. Ultrawide screens are wider and
              shorter for the same diagonal, so compare those by their
              stated width and height instead.
            </p>
          </details>
          <details>
            <summary>How much bigger is worth upgrading for?</summary>
            <p>
              As a rough feel: under about 15% more area is subtle,
              15–45% is a clear upgrade, and beyond that is dramatic.
              Your room and seating distance matter as much as the
              percentage, so check those before spending.
            </p>
          </details>
        </div>
        <ToolExtras slug="screen-size-comparison-calculator" name="Screen Size Comparison Calculator" />
      </article>
    </div>
  );
}
