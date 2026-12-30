import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import SafeListening from "@/components/tools/SafeListening";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Safe Listening Calculator",
  description:
    "Estimate weekly headphone listening exposure from level, hours and days, with cautious break guidance — general information, not medical advice.",
  path: "/tools/safe-listening-calculator",
  image: "/tools/safe-listening-calculator/opengraph-image",
  imageAlt: "Safe Listening Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Safe Listening Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Safe Listening Calculator</h1>
        <ToolActions slug="safe-listening-calculator" name="Safe Listening Calculator" />
        <p>
          Headphones put the sound source millimetres from your ears, and
          games reward turning things up — footsteps, engine notes, the
          quiet line of dialogue before something explodes. The catch is
          that hearing strain builds quietly, over weeks of "just a bit
          louder", and volume percentages tell you almost nothing about
          the actual level reaching your ears.
        </p>
        <p>
          This calculator gives a rough sense of scale. Pick the estimated
          level that sounds closest, add your typical hours and days, and
          we'll compare the weekly total against a cautious reference used
          in widely cited listening guidance, where the dose roughly
          doubles for every extra 3 dB. It is general information only,
          not medical advice, and no calculator can tell you whether your
          own hearing is safe.
        </p>
        <SafeListening />
        <h2>Using the result kindly</h2>
        <p>
          The cheapest upgrade is usually turning down and letting a
          better setup do the work — our{" "}
          <Link href="/guides/audio-headset-setup">
            audio and headset setup guide
          </Link>{" "}
          covers fit, balance and chat mix. If you're sensitive to sudden
          loud sounds, the{" "}
          <Link href="/guides/accessibility-comfort-settings">
            accessibility and comfort settings guide
          </Link>{" "}
          is worth a look, and the{" "}
          <Link href="/guides/healthy-session-planning">
            healthy session planning guide
          </Link>{" "}
          helps build breaks into longer plays rather than bolting them on
          afterwards.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Can this tell me if my hearing is damaged?</summary>
            <p>
              No — and be wary of anything online that claims it can. This
              is a rough exposure estimate based on guessed levels, not a
              hearing test or a diagnosis. Ringing, muffled hearing or
              pain after listening are reasons to turn down and speak to a
              doctor or audiologist.
            </p>
          </details>
          <details>
            <summary>Why does a small volume drop make such a difference?</summary>
            <p>
              Because decibels are logarithmic. Around 3 dB less is roughly
              half the sound energy, so a couple of notches down can halve
              your weekly dose while barely changing how the game feels —
              especially once your ears adjust over a few minutes.
            </p>
          </details>
          <details>
            <summary>How often should I take breaks?</summary>
            <p>
              A common, cautious habit is 5–10 minutes of quiet every
              hour: headphones off, no music, let your ears rest. Breaks
              help your back and eyes at the same time, so they're rarely
              wasted.
            </p>
          </details>
        </div>
        <ToolExtras slug="safe-listening-calculator" name="Safe Listening Calculator" />
      </article>
    </div>
  );
}
