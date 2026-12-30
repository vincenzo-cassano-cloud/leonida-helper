import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import UpsRuntime from "@/components/tools/UpsRuntime";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "UPS Runtime Calculator",
  description:
    "Battery watt-hours, your console and TV load, efficiency and reserve turned into an honest UPS runtime estimate for a calm save and shutdown.",
  path: "/tools/ups-runtime-calculator",
  image: "/tools/ups-runtime-calculator/opengraph-image",
  imageAlt: "UPS Runtime Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">UPS Runtime Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>UPS Runtime Calculator</h1>
        <ToolActions slug="ups-runtime-calculator" name="UPS Runtime Calculator" />
        <p>
          A power cut mid-session is annoying. A power cut that eats an
          unsaved hour is worse. A small UPS will not keep you playing
          all evening, and it is not meant to — its job is to give you
          calm minutes to save, quit properly and shut down while the
          rest of the house sits in the dark. The question is whether
          the unit you own, or the one in your basket, actually gives
          you those minutes at your real load.
        </p>
        <p>
          Enter the battery capacity in watt-hours and the watts your
          console, TV and router draw together. Add an efficiency
          allowance for inverter losses and a reserve you refuse to
          spend, and you will get a runtime estimate you can plan
          around — including the honest version where you stop at your
          reserve instead of running the battery flat.
        </p>
        <UpsRuntime />
        <h2>Sizing a UPS without fooling yourself</h2>
        <p>
          Two numbers on the box cause most of the confusion. VA is not
          watt-hours, and the headline watt rating is a ceiling, not a
          runtime. Our{" "}
          <Link href="/guides/console-power-protection-guide">
            console power protection guide
          </Link>{" "}
          explains surge protectors versus UPS units and what each one
          genuinely does, while the{" "}
          <Link href="/guides/internet-outage-offline-play-guide">
            internet outage and offline play guide
          </Link>{" "}
          covers the other half of a blackout evening. If your console
          already runs hot and loud, fix that first — the{" "}
          <Link href="/guides/console-fan-noise-overheating-guide">
            console fan noise and overheating guide
          </Link>{" "}
          starts with placement, which costs nothing. And to see what
          keeping kit powered costs day to day, the{" "}
          <Link href="/tools/electricity-cost-calculator">
            Electricity Cost Calculator
          </Link>{" "}
          turns watts and hours into a real figure.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>How long should a gaming UPS actually last?</summary>
            <p>
              Long enough to save and shut down calmly — for most
              people that means trusting five to fifteen minutes at
              their real load, not chasing hours. Bigger batteries buy
              time, but the goal is a safe stop, not finishing the
              mission in a blackout.
            </p>
          </details>
          <details>
            <summary>My UPS only lists VA. What do I enter?</summary>
            <p>
              Check the manual or specification sheet for battery
              capacity in watt-hours; VA describes the output rating,
              not stored energy, so it cannot be converted directly.
              Manufacturer runtime charts at a given watt load are the
              other honest source.
            </p>
          </details>
          <details>
            <summary>What should I plug into the battery outlets?</summary>
            <p>
              Only what must stay alive to save and shut down: console,
              TV or monitor, and the router if you need the connection.
              Chargers, lamps and printers belong on surge-only
              outlets, because every extra watt shortens your runtime.
            </p>
          </details>
        </div>
        <ToolExtras slug="ups-runtime-calculator" name="UPS Runtime Calculator" />
      </article>
    </div>
  );
}
