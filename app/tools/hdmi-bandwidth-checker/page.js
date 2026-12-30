import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import HdmiBandwidth from "@/components/tools/HdmiBandwidth";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "HDMI Bandwidth Checker",
  description:
    "Check whether HDMI 1.4, 2.0 or 2.1 can carry your resolution, refresh rate, chroma and bit depth, with an estimated required bandwidth in Gbps.",
  path: "/tools/hdmi-bandwidth-checker",
  image: "/tools/hdmi-bandwidth-checker/opengraph-image",
  imageAlt: "HDMI Bandwidth Checker — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">HDMI Bandwidth Checker</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>HDMI Bandwidth Checker</h1>
        <ToolActions slug="hdmi-bandwidth-checker" name="HDMI Bandwidth Checker" />
        <p>
          Half the "my TV won't do 4K at 120 Hz" mysteries come down to
          bandwidth. Every step up — resolution, refresh rate, bit depth,
          full colour detail — asks the cable to carry more data per
          second, and each HDMI generation has a ceiling. Cross it and the
          picture quietly falls back to a lesser mode, or drops out
          altogether, with no helpful message explaining why.
        </p>
        <p>
          Choose the mode you're aiming for and we'll estimate the
          bandwidth it needs, then set that against the headline limits
          for HDMI 1.4, 2.0 and 2.1. It's an estimate — real timings and
          encoding vary, and DSC compression changes the picture where
          both devices support it — but it's plenty to tell you which
          cable class to reach for.
        </p>
        <HdmiBandwidth />
        <h2>Using the result before you buy a cable</h2>
        <p>
          A capable cable still won't help if the TV is adding delay, so
          pair this with the{" "}
          <Link href="/guides/tv-game-mode-and-input-lag-guide">
            TV game mode and input lag guide
          </Link>
          . Once the mode is running, the{" "}
          <Link href="/guides/tv-picture-calibration-guide">
            TV picture calibration guide
          </Link>{" "}
          gets the image itself looking right. Curious what those refresh
          rates mean in frame time? The{" "}
          <Link href="/tools/fps-frame-time-calculator">
            FPS &amp; Frame Time Calculator
          </Link>{" "}
          breaks it down.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>What do 4:4:4, 4:2:2 and 4:2:0 mean?</summary>
            <p>
              They're chroma subsampling settings — how much colour detail
              is shared between neighbouring pixels. 4:4:4 keeps
              everything and looks sharpest for text; 4:2:2 and 4:2:0 save
              bandwidth with colour sharing that's hard to spot in games
              and video, which is why consoles often fall back to them.
            </p>
          </details>
          <details>
            <summary>The checker says HDMI 2.1, but my old cable works. Why?</summary>
            <p>
              Possibly DSC compression is helping, the mode is running at
              reduced chroma or bit depth, or your cable is simply better
              than its label. Cables don't carry version numbers in any
              strict sense — what matters is whether the whole chain holds
              the signal without dropouts.
            </p>
          </details>
          <details>
            <summary>Does cable length matter?</summary>
            <p>
              Yes, especially at HDMI 2.1 speeds. Long passive cables
              struggle with the highest bandwidths; keep runs as short as
              practical, and for several metres look at certified or
              active/optical cables. If a mode works with a short cable
              and fails with a long one, you've found your culprit.
            </p>
          </details>
        </div>
        <ToolExtras slug="hdmi-bandwidth-checker" name="HDMI Bandwidth Checker" />
      </article>
    </div>
  );
}
