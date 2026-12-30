import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import SubscriptionComparator from "@/components/tools/SubscriptionComparator";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Subscription Cost Comparator",
  description:
    "Compare monthly versus annual subscription plans side by side: yearly cost each way, the saving from paying yearly, and the break-even month.",
  path: "/tools/subscription-cost-comparator",
  image: "/tools/subscription-cost-comparator/opengraph-image",
  imageAlt: "Subscription Cost Comparator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Subscription Cost Comparator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Subscription Cost Comparator</h1>
        <ToolActions slug="subscription-cost-comparator" name="Subscription Cost Comparator" />
        <p>
          Every subscription page wants you on the annual plan, and the
          pitch is always the same: look how much you save. Sometimes
          that&apos;s true. Sometimes the &quot;saving&quot; only appears
          because the monthly price was inflated to make the yearly one
          look generous, and sometimes annual billing quietly costs more
          than twelve monthly payments. You can&apos;t tell from the
          marketing — you can only tell from the arithmetic.
        </p>
        <p>
          Type in the monthly and annual prices for two plans — three if
          you&apos;re torn — using whatever currency you actually pay in.
          The numbers already in the boxes are just editable examples, not
          real prices. You&apos;ll get the yearly cost each way, what
          annual billing really saves, and the break-even month: the point
          where prepaying starts to pay off, and before which cancelling
          would have made monthly the cheaper choice.
        </p>
        <SubscriptionComparator />
        <h2>Using the result without fooling yourself</h2>
        <p>
          The break-even month is the honest number here. If a service is
          something you dip into for one big release and then forget,
          monthly billing with a cancellation reminder usually wins even
          when the annual saving looks chunky. To judge whether a
          subscription earns its place at all, run it through the{" "}
          <Link href="/tools/cost-per-hour-calculator">
            Cost-Per-Hour Calculator
          </Link>{" "}
          with a realistic guess at your play time. Keeping a simple{" "}
          <Link href="/guides/gaming-budget-journal">gaming budget journal</Link>{" "}
          stops renewals sneaking past unnoticed, and if the money saved
          is headed for hardware instead, our{" "}
          <Link href="/guides/budget-gaming-setup">budget gaming setup guide</Link>{" "}
          shows where it stretches furthest.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>What does break-even month actually mean?</summary>
            <p>
              It&apos;s the annual price divided by the monthly price. Stay
              subscribed longer than that many months and prepaying saved
              you money; cancel sooner and you&apos;d have paid less month
              by month. If you know a subscription is a two-month fling,
              that one number settles the argument.
            </p>
          </details>
          <details>
            <summary>Should I include taxes and fees in the prices?</summary>
            <p>
              Yes — enter what actually leaves your account, tax and all,
              for both billing options. Comparing a tax-free annual price
              against a tax-inclusive monthly one (or the reverse) is how
              people talk themselves into the wrong plan.
            </p>
          </details>
          <details>
            <summary>Annual saves money, so why ever pay monthly?</summary>
            <p>
              Flexibility. Monthly lets you cancel when a service goes
              quiet, pause between big releases, or walk away if the
              catalogue thins out. That freedom is worth something, and
              this calculator tells you exactly what it costs per year so
              you can decide with your eyes open.
            </p>
          </details>
        </div>
        <ToolExtras slug="subscription-cost-comparator" name="Subscription Cost Comparator" />
      </article>
    </div>
  );
}
