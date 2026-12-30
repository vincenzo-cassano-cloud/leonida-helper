import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import SaleDiscountCalculator from "@/components/tools/SaleDiscountCalculator";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sale Discount Calculator",
  description:
    "Sale percentage, extra coupon and delivery worked into one true final price and real saving — because stacked discounts multiply, they do not add.",
  path: "/tools/sale-discount-calculator",
  image: "/tools/sale-discount-calculator/opengraph-image",
  imageAlt: "Sale Discount Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Sale Discount Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Sale Discount Calculator</h1>
        <ToolActions slug="sale-discount-calculator" name="Sale Discount Calculator" />
        <p>
          Sale banners are designed to be felt, not calculated. A big
          percentage, a crossed-out price, a countdown — and somewhere
          underneath, the number you will actually pay. That number is
          worth knowing precisely, especially when a second discount
          joins in: an extra coupon on top of a sale does not add its
          percentage to the first, because each discount applies to
          what is left after the previous one.
        </p>
        <p>
          Enter the original price, the sale discount, any extra coupon
          percentage, and delivery if it applies. You will get the true
          final price, the amount saved, and the effective percentage
          off — in whatever currency you entered. Compare that final
          figure with the price you noted before the sale started, not
          with the crossed-out banner price, and you will know whether
          the deal is real.
        </p>
        <SaleDiscountCalculator />
        <h2>Buying calmly, on purpose</h2>
        <p>
          A calculator helps at the moment of decision, but the habit
          that saves the most money starts earlier. Our{" "}
          <Link href="/guides/price-tracking-and-wishlist-guide">
            price tracking and wishlist guide
          </Link>{" "}
          shows how to set a target price in advance and check weekly
          instead of chasing countdown timers. For the bigger picture,
          the{" "}
          <Link href="/guides/gaming-budget-journal">
            gaming budget journal guide
          </Link>{" "}
          keeps small purchases visible, and the{" "}
          <Link href="/tools/cost-per-hour-calculator">
            Cost Per Hour Calculator
          </Link>{" "}
          answers the other half of the question: not just what it
          costs, but what each hour of play will cost you. Deciding
          whether to wait at all? The{" "}
          <Link href="/guides/pre-order-or-wait-guide">
            pre-order or wait guide
          </Link>{" "}
          helps you tell a launch moment worth paying for from a
          bargain worth waiting for.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Why is 50% plus 10% not 60% off?</summary>
            <p>
              Because the coupon applies to the already-reduced price.
              Half of 100 is 50, and 10% of that 50 is 5, so you pay
              45 — a 55% saving, not 60. Stacked discounts multiply.
            </p>
          </details>
          <details>
            <summary>Should I include delivery in the comparison?</summary>
            <p>
              Yes, always. A cheaper headline price with paid delivery
              regularly loses to a slightly higher price with free
              delivery. The final figure is the only fair comparison.
            </p>
          </details>
          <details>
            <summary>Is the crossed-out price reliable?</summary>
            <p>
              Not always. It may be a genuine previous price or a
              brief, convenient reference point. Your own dated notes
              of what things cost are the comparison you can trust.
            </p>
          </details>
        </div>
        <ToolExtras slug="sale-discount-calculator" name="Sale Discount Calculator" />
      </article>
    </div>
  );
}
