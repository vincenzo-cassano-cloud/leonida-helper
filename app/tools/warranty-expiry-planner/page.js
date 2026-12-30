import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import WarrantyExpiryPlanner from "@/components/tools/WarrantyExpiryPlanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Warranty Expiry Planner",
  description:
    "Purchase date plus warranty length gives the exact expiry date, days left and a reminder date — so a fault gets claimed inside the term, not after.",
  path: "/tools/warranty-expiry-planner",
  image: "/tools/warranty-expiry-planner/opengraph-image",
  imageAlt: "Warranty Expiry Planner — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Warranty Expiry Planner</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Warranty Expiry Planner</h1>
        <ToolActions slug="warranty-expiry-planner" name="Warranty Expiry Planner" />
        <p>
          Most warranty money is lost to a calendar, not a fault. The
          controller starts drifting, you mean to claim, life happens,
          and by the time you dig out the receipt the term ended three
          weeks ago. The fix is embarrassingly small: know the exact
          expiry date, and set a reminder while there is still time to
          act on it.
        </p>
        <p>
          Enter what the item is, the purchase date on the receipt, and
          the warranty length in months from the paperwork. You will
          get the expiry date, how many days of cover remain, and a
          reminder date to put in your calendar. Run it once per item —
          console, controller, headset — and copy each result into
          your notes.
        </p>
        <WarrantyExpiryPlanner />
        <h2>Cover worth having, paperwork worth keeping</h2>
        <p>
          Deciding whether extra cover is worth buying at all is its
          own question; our{" "}
          <Link href="/guides/extended-warranty-buying-guide">
            extended warranty buying guide
          </Link>{" "}
          works through the exclusions and the honest maths. Buying
          used instead? The{" "}
          <Link href="/guides/used-console-buying-checklist">
            used console buying checklist
          </Link>{" "}
          covers what to check when there is no warranty to track, and
          our{" "}
          <Link href="/guides/refunds-and-returns-checklist">
            refunds and returns checklist
          </Link>{" "}
          covers the window right after purchase, when returning beats
          repairing. For the whole setup budget, the{" "}
          <Link href="/tools/cost-per-hour-calculator">
            Cost Per Hour Calculator
          </Link>{" "}
          keeps every add-on honest.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Where do I find the warranty length?</summary>
            <p>
              In the paperwork in the box, the retailer's product page,
              or your account's device list. Twelve and twenty-four
              months are the common terms, but check yours rather than
              assuming — consumer law in your region may add rights on
              top.
            </p>
          </details>
          <details>
            <summary>Why remind me before expiry?</summary>
            <p>
              Because faults near the end of cover are exactly the ones
              people pay for themselves. A reminder thirty days out
              gives you time to test everything, report a borderline
              fault, and find the receipt without panic.
            </p>
          </details>
          <details>
            <summary>My warranty already expired. Now what?</summary>
            <p>
              Check your local consumer rights before paying for a
              repair — in many places the seller's obligations outlast
              the manufacturer's warranty. The planner tells you the
              date; your region's guidance tells you what still
              applies.
            </p>
          </details>
        </div>
        <ToolExtras slug="warranty-expiry-planner" name="Warranty Expiry Planner" />
      </article>
    </div>
  );
}
