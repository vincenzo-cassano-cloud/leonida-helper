import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import FieldOfView from "@/components/tools/FieldOfView";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Field of View Calculator",
  description:
    "Enter screen width and viewing distance to work out horizontal and vertical field of view in degrees, with a comfort check against general guidance.",
  path: "/tools/field-of-view-calculator",
  image: "/tools/field-of-view-calculator/opengraph-image",
  imageAlt: "Field of View Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Field of View Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Field of View Calculator</h1>
        <ToolActions slug="field-of-view-calculator" name="Field of View Calculator" />
        <p>
          Two people can own the same screen and have completely different
          evenings with it, purely because one sits closer. What your eyes
          actually experience isn&apos;t the diagonal printed on the box —
          it&apos;s the angle the picture fills in your vision. Too narrow
          and the game feels like it&apos;s happening in the next room; too
          wide and your eyes spend the session travelling, which some
          people find tiring or even queasy.
        </p>
        <p>
          Measure the lit width of your screen from edge to edge, then the
          distance from your eyes to the screen where you really sit, and
          pick your screen shape. The calculator turns that into horizontal
          and vertical viewing angles and checks them against the 30–40°
          band that general guidance tends to quote. That band is a
          reference point, not a law — plenty of happy setups live outside
          it, and this physical angle is a different thing from the field
          of view slider inside a game.
        </p>
        <FieldOfView />
        <h2>Using the result to settle your seat</h2>
        <p>
          If your angle comes out narrower than you&apos;d like, the{" "}
          <Link href="/tools/viewing-distance-calculator">
            Viewing Distance Calculator
          </Link>{" "}
          works the problem from the other end and suggests a distance for
          your screen size. If a wide angle leaves you feeling off, our
          guide to{" "}
          <Link href="/guides/motion-sickness-and-comfort-settings">
            motion sickness and comfort settings
          </Link>{" "}
          covers the in-game options that help. And when the room itself
          dictates where everything goes, the{" "}
          <Link href="/guides/playing-in-a-small-room-setup">
            small room setup guide
          </Link>{" "}
          is full of ways to make a tight space work.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Is this the same as the FOV slider in games?</summary>
            <p>
              No, though they share a name and interact. This calculator
              measures the physical angle your screen fills. A game&apos;s
              FOV setting controls how much of the virtual world is drawn
              into that screen. Matching the two roughly is why wide
              in-game settings feel natural on a big, close display and
              distorted on a small, distant one.
            </p>
          </details>
          <details>
            <summary>Why measure width instead of using the diagonal?</summary>
            <p>
              Because the angle depends on the actual width in front of
              you, and diagonals hide the shape. A 34-inch ultrawide and a
              34-inch squarer screen fill very different angles. Measuring
              edge to edge takes ten seconds and removes the guesswork.
            </p>
          </details>
          <details>
            <summary>My angle is outside 30–40°. Should I move?</summary>
            <p>
              Only if something feels wrong. The band is general guidance
              borrowed from cinema and display ergonomics, not a health
              threshold. If you&apos;re comfortable, reading text easily
              and not leaning in, your setup has already passed the test
              that matters.
            </p>
          </details>
        </div>
        <ToolExtras slug="field-of-view-calculator" name="Field of View Calculator" />
      </article>
    </div>
  );
}
