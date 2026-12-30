import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import ControllerChargeTime from "@/components/tools/ControllerChargeTime";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Controller Charge Time Calculator",
  description:
    "Battery capacity, voltage and charger watts turned into an honest charge-time estimate, including a 20–80% top-up for between sessions.",
  path: "/tools/controller-charge-time-calculator",
  image: "/tools/controller-charge-time-calculator/opengraph-image",
  imageAlt: "Controller Charge Time Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Controller Charge Time Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Controller Charge Time Calculator</h1>
        <ToolActions slug="controller-charge-time-calculator" name="Controller Charge Time Calculator" />
        <p>
          A controller that dies mid-session rarely does so without
          warning — the warning was just easy to ignore. Knowing how
          long a refill actually takes turns charging from a panic into
          a habit: plug in during dinner, play all evening. The maths
          is simple once you have three numbers: battery capacity in
          milliamp-hours, its voltage, and the watts your charger can
          really deliver.
        </p>
        <p>
          Enter those below, with an efficiency allowance for the
          energy lost as heat along the way. You will get an estimated
          full-charge time and the more useful figure for daily life —
          a 20–80% top-up, the quick refill between sessions. If you
          do not know your controller&apos;s capacity, the label or
          manual usually lists it, and the defaults here are a fair
          starting point for a typical pad.
        </p>
        <ControllerChargeTime />
        <h2>Charging habits that actually help</h2>
        <p>
          The estimate is only half the story. Our{" "}
          <Link href="/guides/controller-battery-and-charging-guide">
            controller battery and charging guide
          </Link>{" "}
          covers the habits that keep a battery healthy over years,
          not just evenings, and the{" "}
          <Link href="/guides/controller-cleaning-and-care-guide">
            controller cleaning and care guide
          </Link>{" "}
          deals with the gritty sticks and sticky buttons that make a
          charged controller still feel tired. Thinking about a spare
          pad so one can always rest on charge? The{" "}
          <Link href="/guides/buying-a-second-controller-guide">
            buying a second controller guide
          </Link>{" "}
          weighs that decision honestly, and the{" "}
          <Link href="/tools/electricity-cost-calculator">
            Electricity Cost Calculator
          </Link>{" "}
          shows what all this charging adds to a bill — usually less
          than people fear.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Why does the last part of charging take so long?</summary>
            <p>
              Controllers slow the charge as the battery nears full to
              protect it. The first half fills quickly; the final
              stretch crawls. That is why a 20–80% top-up is such a
              practical habit — you skip the slowest part.
            </p>
          </details>
          <details>
            <summary>Will a more powerful charger charge it faster?</summary>
            <p>
              Only up to the limit the controller accepts. Beyond that,
              extra watts change nothing. A weak port, though — an old
              TV USB socket, say — can genuinely slow things down, so
              the charger matters most at the low end.
            </p>
          </details>
          <details>
            <summary>Where do I find the battery capacity?</summary>
            <p>
              Usually on the controller&apos;s label, in the manual, or
              on the manufacturer&apos;s specification page, listed in
              mAh. If you cannot find it, most modern pads sit around
              1,000–2,000 mAh, so the default here gives a reasonable
              estimate.
            </p>
          </details>
        </div>
        <ToolExtras slug="controller-charge-time-calculator" name="Controller Charge Time Calculator" />
      </article>
    </div>
  );
}
