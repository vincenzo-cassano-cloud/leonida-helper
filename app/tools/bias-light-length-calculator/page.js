import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import BiasLightLength from "@/components/tools/BiasLightLength";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bias Light Length Calculator",
  description: "TV width, height, inset and slack turned into the LED strip length to buy for a soft bias-light glow, plus the power draw to check before you stick it on.",
  path: "/tools/bias-light-length-calculator",
  image: "/tools/bias-light-length-calculator/opengraph-image",
  imageAlt: "Bias Light Length Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Bias Light Length Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Bias Light Length Calculator</h1>
        <ToolActions slug="bias-light-length-calculator" name="Bias Light Length Calculator" />
        <p>A bias-light strip that runs out two-thirds of the way round the TV looks unfinished because it is. Guessing from the screen diagonal is how that happens; the strip follows the edges, so the edges are what you measure.</p>
        <p>This calculator works from your numbers: the outer width and height of the TV, how far in from each edge the strip will sit, slack for corners and the cable run, and the watts-per-metre figure from the strip label. It gives three-sided and four-sided lengths, a sensible amount to buy, and the power draw to check against your supply.</p>
        <BiasLightLength />
        <h2>Getting the glow right</h2>
        <p>Our <Link href="/guides/tv-bias-lighting-setup-guide">TV bias lighting guide</Link> covers placement, brightness and colour — the parts that decide whether the result feels calm or like a fairground. Fix glare first with the <Link href="/guides/room-lighting-and-screen-glare-guide">room lighting guide</Link>, then revisit picture settings using the <Link href="/guides/tv-picture-calibration-guide">TV picture calibration guide</Link>, because a gentler room sometimes lets you lower brightness a touch.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Three sides or four?</summary>
            <p>Three sides (top and both edges) suit most TVs on stands, where the bottom glow would spill onto furniture. Four sides give the most even halo on a wall-mounted set with space behind it.</p>
          </details>
          <details>
            <summary>How far in from the edge should the strip sit?</summary>
            <p>A few centimetres is typical, so the glow spreads on the wall instead of leaking as bright spots at the edges. Enter the inset you plan to use and the runs adjust to match.</p>
          </details>
          <details>
            <summary>Can I power the strip from the TV USB port?</summary>
            <p>Only if the port rating covers the draw this calculator estimates, and the port behaves in standby the way you want. A separate plug is less elegant and far more predictable.</p>
          </details>
        </div>
        <ToolExtras slug="bias-light-length-calculator" name="Bias Light Length Calculator" />
      </article>
    </div>
  );
}
