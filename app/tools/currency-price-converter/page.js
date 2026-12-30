import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import CurrencyPrice from "@/components/tools/CurrencyPrice";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Currency Price Converter",
  description: "A price in another currency, your exchange rate, card fee and tax, combined into the real amount that leaves your account at home.",
  path: "/tools/currency-price-converter",
  image: "/tools/currency-price-converter/opengraph-image",
  imageAlt: "Currency Price Converter — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Currency Price Converter</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Currency Price Converter</h1>
        <ToolActions slug="currency-price-converter" name="Currency Price Converter" />
        <p>A game priced in another currency looks cheaper right up until the card statement arrives. The exchange rate your bank uses is not the one in the news, conversion fees hide in the small print, and tax may still be waiting at checkout.</p>
        <p>This converter keeps it honest: you supply the rate, the fee and any tax, and it shows the amount that actually leaves your account. No live rates are fetched, so nothing here pretends to be fresher than your own bank quote.</p>
        <CurrencyPrice />
        <h2>Before buying across borders</h2>
        <p>Price is only half the decision. Our <Link href="/guides/buying-games-abroad-region-guide">buying games abroad and region checks guide</Link> covers account regions, gift card traps and DLC matching, while the <Link href="/guides/gift-card-and-account-scam-guide">gift card and account scam guide</Link> flags the too-good offers. Compare the converted total against a sale at home with the <Link href="/tools/sale-discount-calculator">Sale Discount Calculator</Link>, and judge value over time with the <Link href="/tools/cost-per-hour-calculator">Cost Per Hour Calculator</Link>.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Where do I get the right exchange rate?</summary>
            <p>Your bank or card app shows the rate it applies, which already includes its margin. Using a headline market rate understates what you will pay.</p>
          </details>
          <details>
            <summary>Why no live rate in the tool?</summary>
            <p>A typed rate is verifiable and never stale. Live feeds would add a data source we cannot guarantee, for a number your bank overrides anyway.</p>
          </details>
          <details>
            <summary>Is the cheapest region always a saving?</summary>
            <p>Not if DLC, subscriptions or support are region-locked, or the account rules forbid it. A small saving is poor compensation for a locked library.</p>
          </details>
        </div>
        <ToolExtras slug="currency-price-converter" name="Currency Price Converter" />
      </article>
    </div>
  );
}
