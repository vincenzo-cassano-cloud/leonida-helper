import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import CableLengthSlack from "@/components/tools/CableLengthSlack";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cable Length & Slack Calculator",
  description:
    "Measure across and up, count the corners, add honest slack — get the cable length to buy for HDMI, ethernet or power runs that actually reach.",
  path: "/tools/cable-length-slack-calculator",
  image: "/tools/cable-length-slack-calculator/opengraph-image",
  imageAlt: "Cable Length & Slack Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Cable Length &amp; Slack Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Cable Length &amp; Slack Calculator</h1>
        <ToolActions slug="cable-length-slack-calculator" name="Cable Length & Slack Calculator" />
        <p>
          Cables are measured in straight lines and installed in corners.
          That gap is why a cable that looked plenty long on the listing
          ends up stretched drum-tight behind the TV, pulling sideways on
          a port and turning every dusting session into a negotiation.
          Measure the route instead: across, then up or down, counting
          every corner the cable has to turn.
        </p>
        <p>
          Enter those numbers, add the spare slack you want left over —
          fifteen percent suits most rooms — and you&apos;ll get the
          minimum length that works plus the next common retail size up.
          It works for HDMI, ethernet and power runs alike. For very long
          HDMI distances, length stops being the only question; the{" "}
          <Link href="/tools/hdmi-bandwidth-checker">
            HDMI Bandwidth Checker
          </Link>{" "}
          covers what the cable has to carry once it reaches.
        </p>
        <CableLengthSlack />
        <h2>Routing it once you have it</h2>
        <p>
          A cable with slack still needs a sensible path. Keep it out of
          walkways, away from chair legs, and loose enough behind the
          console that air can move. Our{" "}
          <Link href="/guides/tv-stand-wall-mount-safety-guide">
            TV stand and wall mount safety guide
          </Link>{" "}
          explains why taut cables are a stability problem as well as an
          annoyance, and the{" "}
          <Link href="/guides/nat-type-and-router-checks-guide">
            NAT type and router checks guide
          </Link>{" "}
          covers the ethernet run this calculator so often measures. In a
          tight space, the{" "}
          <Link href="/guides/playing-in-a-small-room-setup">
            small room setup guide
          </Link>{" "}
          ties the furniture, screen and cables together.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>How much slack should I add?</summary>
            <p>
              Ten to twenty percent covers pulling equipment out for
              cleaning and small furniture moves. More than that just
              becomes a coil to hide. If the run might change rooms one
              day, buy the longer cable — slack is cheaper than a second
              purchase.
            </p>
          </details>
          <details>
            <summary>Why do corners use up length?</summary>
            <p>
              A cable bent gently around a corner travels a curve, not
              the sharp point you measured to, and kinking it tight to
              save length damages the conductors inside. This calculator
              allows roughly ten centimetres per corner so bends stay
              gentle.
            </p>
          </details>
          <details>
            <summary>Does a longer HDMI cable hurt picture quality?</summary>
            <p>
              Within a cable&apos;s rated length and specification, no —
              it either carries the signal or visibly fails. Beyond the
              maker&apos;s stated limit for that specification, dropouts
              appear. Check the rating for your resolution and refresh
              rate rather than assuming length is free.
            </p>
          </details>
        </div>
        <ToolExtras slug="cable-length-slack-calculator" name="Cable Length & Slack Calculator" />
      </article>
    </div>
  );
}
