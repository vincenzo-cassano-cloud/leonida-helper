import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import TradeInEstimator from "@/components/tools/TradeInEstimator";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Trade-In Value Estimator",
  description:
    "What you paid, how old it is and its condition give a rough trade-in range versus private sale — so you can judge real offers with open eyes.",
  path: "/tools/trade-in-value-estimator",
  image: "/tools/trade-in-value-estimator/opengraph-image",
  imageAlt: "Trade-In Value Estimator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Trade-In Value Estimator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Trade-In Value Estimator</h1>
        <ToolActions slug="trade-in-value-estimator" name="Trade-In Value Estimator" />
        <p>
          Trade-in offers are hard to judge on the spot. The shop names a
          number, you have no reference point, and convenience does the
          rest. A rough estimate beforehand changes that conversation:
          you walk in knowing roughly what your console, controller or
          headset should be worth, and what selling it yourself might
          add.
        </p>
        <p>
          Enter what you originally paid, how many months you have owned
          it, its honest condition, and the original cost of any extras
          included in the deal. You will get two ranges — shop trade-in
          and private sale — in whatever currency you entered. Treat
          them as a sanity check, not a quote: real offers depend on
          local demand, stock levels and the mood of the market that
          week.
        </p>
        <TradeInEstimator />
        <h2>Before anything leaves the house</h2>
        <p>
          Whatever route you choose, the machine must be cleaned first.
          Our{" "}
          <Link href="/guides/selling-old-console-data-wipe-guide">
            selling your old console guide
          </Link>{" "}
          covers signing out, deauthorising and factory resetting so
          your account, payment card and saves do not travel with it.
          Buying the replacement used instead? The{" "}
          <Link href="/guides/used-console-buying-checklist">
            used console buying checklist
          </Link>{" "}
          shows what to test, and our{" "}
          <Link href="/guides/extended-warranty-buying-guide">
            extended warranty buying guide
          </Link>{" "}
          helps you decide whether extra cover on the new machine is
          worth its price. For the whole upgrade budget, the{" "}
          <Link href="/tools/budget-splitter">Budget Splitter</Link>{" "}
          keeps the trade-in credit in its proper place.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Why is trade-in lower than private sale?</summary>
            <p>
              The shop takes on testing, warranty, shelf space and the
              risk it does not sell. That margin is the price of walking
              out with credit today instead of listing, messaging and
              posting it yourself.
            </p>
          </details>
          <details>
            <summary>Does the box and extras really matter?</summary>
            <p>
              Yes, more than most people expect. A boxed console with
              its original controller and cables reads as cared-for, and
              both shops and private buyers pay for that signal.
            </p>
          </details>
          <details>
            <summary>When is the best time to trade in?</summary>
            <p>
              Before a successor launches or a big sale floods the
              market with the same model. Values drop fastest when
              everyone else has the same idea at the same time.
            </p>
          </details>
        </div>
        <ToolExtras slug="trade-in-value-estimator" name="Trade-In Value Estimator" />
      </article>
    </div>
  );
}
