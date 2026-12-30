import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import SensitivityConverter from "@/components/tools/SensitivityConverter";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "GTA 6 Sensitivity Converter: eDPI",
  description:
    "Convert mouse DPI and in-game sensitivity into eDPI, work out cm per 360 with your game's yaw, and find the sensitivity that keeps your aim feel.",
  path: "/tools/sensitivity-converter",
  image: "/tools/sensitivity-converter/opengraph-image",
  imageAlt: "GTA 6 Sensitivity Converter: eDPI — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Sensitivity Converter</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Sensitivity Converter</h1>
        <ToolActions slug="sensitivity-converter" name="Sensitivity Converter" />
        <p>
          Two players can both swear they play on &quot;low sensitivity&quot;
          and mean completely different things, because the number in the
          settings menu is only half the story. The other half is your mouse
          DPI. Multiply the two and you get eDPI — effective DPI — the one
          figure that actually describes how far your aim moves for a given
          hand movement. It is the honest way to compare setups, copy a
          friend&apos;s feel, or change mouse without relearning your aim
          from scratch.
        </p>
        <p>
          You need your mouse DPI from its software and the sensitivity
          multiplier exactly as the game shows it. One warning, because it
          matters: cm per 360 degrees also depends on the game&apos;s yaw,
          the degrees turned per mouse count. Every game sets its own yaw,
          and we are not going to invent one for GTA 6 — so that field is
          optional, and the distance only appears if you enter a yaw you
          actually know. The eDPI maths needs no such guesswork.
        </p>
        <SensitivityConverter />
        <h2>Using the result without overthinking it</h2>
        <p>
          Changed mouse or DPI? Put your old eDPI in the target box with the
          new DPI, and the converter tells you the sensitivity that keeps
          the same feel. New to aiming with a controller instead? Our{" "}
          <Link href="/guides/controls-beginner-tips">
            controls beginner tips guide
          </Link>{" "}
          covers driving, camera and aiming without invented button charts,
          and the{" "}
          <Link href="/guides/accessibility-comfort-settings">
            accessibility and comfort settings guide
          </Link>{" "}
          helps if fast camera movement bothers you. The{" "}
          <Link href="/tools/settings-wizard">Settings Wizard</Link> then
          suggests starting settings for your screen to go with your new
          sensitivity.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>What is eDPI, exactly?</summary>
            <p>
              eDPI is mouse DPI multiplied by in-game sensitivity. 800 DPI at
              0.5 sensitivity and 1,600 DPI at 0.25 both give 400 eDPI, and
              in the same game they turn your aim by the same amount for the
              same hand movement.
            </p>
          </details>
          <details>
            <summary>Why can&apos;t you just tell me my cm/360?</summary>
            <p>
              Because cm/360 also needs the game&apos;s yaw value, which
              differs between games and is not something we will guess for
              GTA 6. Enter a yaw you know from the game&apos;s own
              documentation and the converter does the arithmetic openly:
              360 ÷ (yaw × sensitivity) counts, divided by DPI, × 2.54.
            </p>
          </details>
          <details>
            <summary>Does this work for controller sensitivity?</summary>
            <p>
              Not directly — controllers have no DPI, and stick sensitivity
              curves are their own thing. eDPI is a mouse concept. For
              controllers, change one setting at a time and give your thumbs
              a few sessions before judging it.
            </p>
          </details>
        </div>
        <ToolExtras slug="sensitivity-converter" name="Sensitivity Converter" />
      </article>
    </div>
  );
}
