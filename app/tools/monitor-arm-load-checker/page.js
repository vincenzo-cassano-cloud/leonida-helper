import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import MonitorArmLoad from "@/components/tools/MonitorArmLoad";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Monitor Arm Load Checker",
  description: "Monitor weight, accessories and the arm rated capacity, showing load percentage, headroom left and whether your safety margin holds.",
  path: "/tools/monitor-arm-load-checker",
  image: "/tools/monitor-arm-load-checker/opengraph-image",
  imageAlt: "Monitor Arm Load Checker — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Monitor Arm Load Checker</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Monitor Arm Load Checker</h1>
        <ToolActions slug="monitor-arm-load-checker" name="Monitor Arm Load Checker" />
        <p>A monitor arm that slowly droops is not a mystery — it is arithmetic that nobody did. Screen weight without the stand, plus the webcam and light bar that crept on later, against a capacity figure buried in a manual.</p>
        <p>This checker does that sum and shows the headroom, so the arm you buy holds the screen where you left it instead of auditioning for a slow-motion collapse.</p>
        <MonitorArmLoad />
        <h2>Arms, stands and desk strength</h2>
        <p>An arm reclaims desk depth, which the <Link href="/tools/desk-space-planner">Desk Space Planner</Link> can quantify before and after. Set the screen height properly with the <Link href="/tools/monitor-height-calculator">Monitor Height Calculator</Link>, route the cables so they do not pull using our <Link href="/guides/desk-cable-management-guide">desk cable management guide</Link>, and if a TV is involved instead, read the <Link href="/guides/tv-stand-wall-mount-safety-guide">TV stand and wall mount safety guide</Link> first.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Why weight without the stand?</summary>
            <p>The arm replaces the stand, so that weight never reaches it. Manufacturers list both figures; the without-stand one is the honest input.</p>
          </details>
          <details>
            <summary>How much margin is sensible?</summary>
            <p>Around 20% spare keeps gas springs in their comfortable range and leaves room for accessories you add later. Running at 98% of rating invites droop.</p>
          </details>
          <details>
            <summary>The arm is rated fine but still sags. Why?</summary>
            <p>Usually tension adjustment, a clamp on a weak or hollow desktop, or cables pulling. Check the manual tension steps before blaming the rating.</p>
          </details>
        </div>
        <ToolExtras slug="monitor-arm-load-checker" name="Monitor Arm Load Checker" />
      </article>
    </div>
  );
}
