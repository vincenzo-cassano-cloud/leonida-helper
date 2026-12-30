import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import ChairDeskErgonomics from "@/components/tools/ChairDeskErgonomics";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Chair & Desk Ergonomics Calculator",
  description:
    "From popliteal height or your own height, estimate a comfortable seat height, desk height and armrest height range for long gaming sessions.",
  path: "/tools/chair-desk-ergonomics-calculator",
  image: "/tools/chair-desk-ergonomics-calculator/opengraph-image",
  imageAlt: "Chair & Desk Ergonomics Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Chair &amp; Desk Ergonomics Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Chair &amp; Desk Ergonomics Calculator</h1>
        <ToolActions slug="chair-desk-ergonomics-calculator" name="Chair & Desk Ergonomics Calculator" />
        <p>
          Most desk discomfort is a geometry problem wearing a disguise. A
          chair a few centimetres too high leaves your feet dangling and
          the seat edge pressing behind your knees; a desk a few
          centimetres too tall has you shrugging at it all evening without
          noticing. Neither needs new furniture to fix, usually — just the
          right heights, set once and forgotten.
        </p>
        <p>
          The measurement that matters is popliteal height: sit with your
          feet flat and measure from the floor to the crease behind your
          knee. No tape measure? Enter your standing height instead and
          we&apos;ll estimate from that, with the understanding that
          estimates get you close rather than exact. Add your current desk
          height if you know it, and you&apos;ll get a seat range, a desk
          range and an armrest height — comfort guidance for arranging
          furniture, not medical advice.
        </p>
        <ChairDeskErgonomics />
        <h2>Using the result for the whole setup</h2>
        <p>
          Chair and desk heights set the stage; the screen has to join
          them. Once your seat is sorted, the{" "}
          <Link href="/tools/monitor-height-calculator">
            Monitor Height &amp; Desk Setup Calculator
          </Link>{" "}
          works out where the display should sit relative to your eyes. If
          your hands and wrists are the part complaining, our{" "}
          <Link href="/guides/controller-grip-and-comfort-ergonomics">
            controller grip and comfort guide
          </Link>{" "}
          looks at the other end of the chain. And no setup, however well
          measured, replaces getting up now and then — the{" "}
          <Link href="/guides/healthy-session-planning">
            healthy session planning guide
          </Link>{" "}
          makes breaks part of the routine rather than an afterthought.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>What if my desk is fixed and too high?</summary>
            <p>
              Raise the chair until your elbows sit comfortably at desk
              height, then support your feet with a footrest or a sturdy
              box so they aren&apos;t dangling. That pairing is the
              standard workaround, and the calculator tells you roughly
              how much lift you need.
            </p>
          </details>
          <details>
            <summary>How accurate is the height-based estimate?</summary>
            <p>
              Popliteal height averages about a quarter of standing height,
              but proportions vary, so treat the result as a starting
              range and adjust by feel: feet flat, no pressure behind the
              knees, shoulders relaxed. A real measurement beats the
              estimate whenever you can take one.
            </p>
          </details>
          <details>
            <summary>Do armrests actually matter for gaming?</summary>
            <p>
              They can help or hinder. Set near elbow height, they take
              weight off your shoulders during long sessions. Set too high
              they push your shoulders up; too low or too wide and they
              encourage leaning. If they fight you whatever you do, taking
              them off is a legitimate choice.
            </p>
          </details>
        </div>
        <ToolExtras slug="chair-desk-ergonomics-calculator" name="Chair & Desk Ergonomics Calculator" />
      </article>
    </div>
  );
}
