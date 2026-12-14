import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import MoneyPlanner from "@/components/tools/MoneyPlanner";

export const metadata = {
  title: "Money Planner Calculator - GTA 6 Money Plan",
  description:
    "Enter your current money, target and earnings per session. The calculator estimates the sessions and hours you need.",
  alternates: { canonical: "/tools/money-planner" },
    openGraph: {
      title: "Money Planner Calculator - GTA 6 Money Plan",
      description: "Enter your current money, target and earnings per session. The calculator estimates the sessions and hours you need.",
      type: "website",
      siteName: "Leonida HQ",
      url: "/tools/money-planner",
    },
    twitter: { card: "summary_large_image", title: "Money Planner Calculator - GTA 6 Money Plan", description: "Enter your current money, target and earnings per session. The calculator estimates the sessions and hours you need." },
};

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Money Planner</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Money Planner Calculator</h1>
        <p>
          The best start to making money is a clear target. Are you saving for
          a car, a property, or simply a safe balance? Enter your current
          money, your target, roughly what you earn in one session and how
          long a session lasts. The calculator shows how much more you need
          and estimates the sessions and hours required.
        </p>
        <p>
          This is an estimate, not a guarantee, because real earnings vary
          every session. Update it weekly with your actual numbers. Remember
          too that patches can close old money glitches; a reported update
          arrived on 8 December 2026. We teach planning, not exploits, so
          your progress and account stay safe.
        </p>
        <MoneyPlanner />
        <h2>Put spending in order</h2>
        <p>
          Divide spending into needs, improvements and style. Cover ammunition
          and essentials first, then purchases that make earning easier, and
          only spend on style when your balance is safe. Always keep an
          emergency reserve you do not touch. The full method is in our{" "}
          <Link href="/guides/money-planning-guide">
            Money Planning guide
          </Link>
          .
        </p>
        <ToolExtras slug="money-planner" name="Money Planner Calculator" />
      </article>
    </div>
  );
}
