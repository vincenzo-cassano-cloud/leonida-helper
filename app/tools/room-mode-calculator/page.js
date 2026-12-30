import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import RoomModeCalculator from "@/components/tools/RoomModeCalculator";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Room Mode Calculator",
  description: "Room length, width and height turned into the axial bass frequencies your room tends to exaggerate, so subwoofer boom stops being a mystery.",
  path: "/tools/room-mode-calculator",
  image: "/tools/room-mode-calculator/opengraph-image",
  imageAlt: "Room Mode Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Room Mode Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Room Mode Calculator</h1>
        <ToolActions slug="room-mode-calculator" name="Room Mode Calculator" />
        <p>Bass that booms in your seat and vanishes one cushion over is rarely a faulty subwoofer. Rooms reinforce certain low frequencies and cancel others, and the pattern comes straight from the room's dimensions.</p>
        <p>Enter your room length, width and height in metres. The calculator estimates the first three axial modes for each dimension — the frequencies most likely to boom or thin out — and flags any that pile up close together. It works from your measurements only, with the speed of sound in air at room temperature.</p>
        <RoomModeCalculator />
        <h2>Use the numbers, then trust your ears</h2>
        <p>Our <Link href="/guides/subwoofer-placement-guide">subwoofer placement guide</Link> shows how to find a spot that behaves, and the <Link href="/guides/gaming-room-acoustics-guide">gaming room acoustics guide</Link> covers the free fixes — rug, curtains, placement — before panels. Pair them with the <Link href="/guides/soundbar-headset-tv-speakers-guide">soundbar, headset or TV speakers guide</Link> if you are still choosing the source.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>What is a room mode?</summary>
            <p>A frequency where sound waves bounce between opposite walls and reinforce each other. At those frequencies bass sounds much louder in some seats and weaker in others.</p>
          </details>
          <details>
            <summary>Why do modes close together matter?</summary>
            <p>When two dimensions reinforce nearly the same frequency, the boom stacks up and one bass region dominates. Moving the subwoofer or your seat slightly usually helps.</p>
          </details>
          <details>
            <summary>How accurate is this?</summary>
            <p>It is an estimate from your measurements, assuming a plain rectangular room. Furniture, openings and wall construction shift the real frequencies, so treat it as a map, not a measurement.</p>
          </details>
        </div>
        <ToolExtras slug="room-mode-calculator" name="Room Mode Calculator" />
      </article>
    </div>
  );
}
