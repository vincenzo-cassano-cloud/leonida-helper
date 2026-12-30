import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import AcousticPanelCoverage from "@/components/tools/AcousticPanelCoverage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Acoustic Panel Coverage Calculator",
  description: "Wall size, panel size and a target coverage percentage turned into how many acoustic panels to fit and buy for a calmer gaming room, spares included.",
  path: "/tools/acoustic-panel-coverage-calculator",
  image: "/tools/acoustic-panel-coverage-calculator/opengraph-image",
  imageAlt: "Acoustic Panel Coverage Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Acoustic Panel Coverage Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Acoustic Panel Coverage Calculator</h1>
        <ToolActions slug="acoustic-panel-coverage-calculator" name="Acoustic Panel Coverage Calculator" />
        <p>Panel packs are sold by count, rooms are measured in metres, and the gap between those two facts is where money gets wasted — too few panels to matter, or a spare box gathering dust.</p>
        <p>This calculator works from your numbers: the length and height of the wall you plan to treat, the panel size from the listing you are considering, the coverage percentage you are aiming for, and a spare allowance for miscuts or layout changes. It gives panels to fit, panels to buy, and the real coverage once rounding has had its say.</p>
        <AcousticPanelCoverage />
        <h2>Place them where they earn it</h2>
        <p>Our <Link href="/guides/gaming-room-acoustics-guide">gaming room acoustics guide</Link> covers the free fixes first — rug, curtains, placement — and where panels actually help. Pair it with the <Link href="/guides/soundbar-headset-tv-speakers-guide">soundbar, headset or TV speakers guide</Link> for the source, and the <Link href="/guides/audio-headset-setup">audio and headset setup guide</Link> for levels and dialogue clarity.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>How much coverage should I aim for?</summary>
            <p>Partial coverage at the reflection points usually beats covering a whole wall. Start modest, listen from your seat, and add panels only if echo still smears dialogue.</p>
          </details>
          <details>
            <summary>Will panels stop sound reaching neighbours?</summary>
            <p>No. Panels reduce reflections inside the room so your own sound is clearer. Soundproofing is a different, heavier job involving mass and sealed gaps.</p>
          </details>
          <details>
            <summary>Why the spare allowance?</summary>
            <p>Panels get miscut, layouts change, and a matching spare beats reordering a slightly different shade later. Around ten percent is a sensible cushion.</p>
          </details>
        </div>
        <ToolExtras slug="acoustic-panel-coverage-calculator" name="Acoustic Panel Coverage Calculator" />
      </article>
    </div>
  );
}
