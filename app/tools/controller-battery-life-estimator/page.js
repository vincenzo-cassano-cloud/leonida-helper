import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import ControllerBatteryLife from "@/components/tools/ControllerBatteryLife";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Controller Battery Life Estimator",
  description: "Battery capacity, average draw, daily play hours and a spare reserve, turned into honest hours of play and days between charges for your pad.",
  path: "/tools/controller-battery-life-estimator",
  image: "/tools/controller-battery-life-estimator/opengraph-image",
  imageAlt: "Controller Battery Life Estimator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Controller Battery Life Estimator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Controller Battery Life Estimator</h1>
        <ToolActions slug="controller-battery-life-estimator" name="Controller Battery Life Estimator" />
        <p>A pad that dies mid-mission rarely dies without warning — it dies because nobody knew how many evenings a charge actually buys. The box figure assumes gentle use; rumble, light bars and a headset all spend the battery faster.</p>
        <p>This estimator works from your numbers: capacity from the label, an honest average draw, your daily play hours and a reserve you refuse to spend. It gives usable hours and days between charges, so charging becomes a routine instead of a surprise.</p>
        <ControllerBatteryLife />
        <h2>Getting more from each charge</h2>
        <p>Our <Link href="/guides/controller-battery-and-charging-guide">controller battery and charging guide</Link> covers the habits that stretch a charge, while the <Link href="/tools/controller-charge-time-calculator">Controller Charge Time Calculator</Link> works the other side of the problem: how long a top-up takes. If a second pad would end the rotation anxiety, the <Link href="/guides/buying-a-second-controller-guide">second controller buying guide</Link> helps you judge the cost, and our <Link href="/guides/controller-cleaning-and-care-guide">controller cleaning and care guide</Link> keeps the hardware itself healthy.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Where do I find capacity and draw?</summary>
            <p>Capacity in mAh is usually on the label or in the manual. Average draw is rarely published, so estimate it from experience: if a full charge lasts about ten hours, draw is roughly capacity divided by ten.</p>
          </details>
          <details>
            <summary>Why keep a reserve?</summary>
            <p>Batteries age faster when run flat, and a reserve means the low-battery warning arrives with time to finish and save. Ten to twenty percent is a sensible habit.</p>
          </details>
          <details>
            <summary>Why is my real life shorter than the estimate?</summary>
            <p>Age, rumble-heavy games, bright light bars, headset audio and a cold room all raise draw or shrink usable capacity. Raise the draw figure until the estimate matches your evenings.</p>
          </details>
        </div>
        <ToolExtras slug="controller-battery-life-estimator" name="Controller Battery Life Estimator" />
      </article>
    </div>
  );
}
