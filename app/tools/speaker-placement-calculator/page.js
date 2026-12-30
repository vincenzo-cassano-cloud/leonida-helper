import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import SpeakerPlacement from "@/components/tools/SpeakerPlacement";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Speaker Placement Calculator",
  description: "Listening distance and a target speaker angle turned into the separation between speakers and how far each one sits from your ears.",
  path: "/tools/speaker-placement-calculator",
  image: "/tools/speaker-placement-calculator/opengraph-image",
  imageAlt: "Speaker Placement Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Speaker Placement Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Speaker Placement Calculator</h1>
        <ToolActions slug="speaker-placement-calculator" name="Speaker Placement Calculator" />
        <p>Two speakers plonked either side of a TV rarely form a stereo image — they form two separate noises. The geometry is simple, though: your seat, the screen and the speakers make a triangle, and the angles decide whether dialogue sits in the middle or wanders.</p>
        <p>Enter how far you sit and the angle you want, and this calculator gives the separation to measure out with a tape instead of eyeballing it three times.</p>
        <SpeakerPlacement />
        <h2>Placement before purchases</h2>
        <p>Moving speakers you own beats buying new ones placed badly. Our <Link href="/guides/soundbar-headset-tv-speakers-guide">soundbar, headset and TV speakers guide</Link> compares the options honestly, and the <Link href="/guides/tv-audio-delay-lip-sync-guide">TV audio delay guide</Link> fixes the other classic living-room problem. Keep volume sensible with the <Link href="/tools/safe-listening-calculator">Safe Listening Calculator</Link>, and check your seat distance against the <Link href="/tools/viewing-distance-calculator">Viewing Distance Calculator</Link> while the tape measure is out.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>What angle should I start with?</summary>
            <p>Around 22 to 30 degrees each side of centre is a widely used starting range for stereo. Try the middle, listen to dialogue and music you know, then nudge.</p>
          </details>
          <details>
            <summary>Does this work for a soundbar?</summary>
            <p>Not directly — a soundbar fixes its own driver spacing. This is for separate left and right speakers, bookshelf or floor-standing.</p>
          </details>
          <details>
            <summary>My room is not symmetrical. Now what?</summary>
            <p>Prioritise equal distance from each speaker to your seat over perfect looks. Small delays or level trims in your receiver can compensate for the rest.</p>
          </details>
        </div>
        <ToolExtras slug="speaker-placement-calculator" name="Speaker Placement Calculator" />
      </article>
    </div>
  );
}
