import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import BudgetSplitter from "@/components/tools/BudgetSplitter";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "GTA 6 Budget Splitter Calculator",
  description:
    "Enter your total in-game money and split it by percentage across needs, upgrades, style and reserve. The tool checks percentages add to 100.",
  path: "/tools/budget-splitter",
  image: "/tools/budget-splitter/opengraph-image",
  imageAlt: "GTA 6 Budget Splitter Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Budget Splitter</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Budget Splitter</h1>
        <ToolActions slug="budget-splitter" name="Budget Splitter" />
        <p>
          Money in a game disappears fastest when every purchase feels like a
          one-off decision. A simple percentage split fixes that: before you
          spend anything, you decide what share of your balance goes to
          essentials, what share improves your ability to earn and progress,
          what share is purely for style and fun, and what share stays
          untouched as a reserve for surprises.
        </p>
        <p>
          Enter the total amount you want to divide, then adjust the four
          percentages until they add up to exactly 100. The starting split of
          40% needs, 30% upgrades, 10% style and 20% reserve is only a
          suggestion — a player saving for one big purchase might raise the
          reserve, while someone who has finished the story might give style
          a larger share. The tool shows the live percentage total and the
          amount for each category.
        </p>
        <BudgetSplitter />
        <h2>Spend in the right order</h2>
        <p>
          Cover needs first, then upgrades that pay for themselves by making
          earning or travelling easier, and only then style. Protect the
          reserve: it exists for the failed mission, the unexpected repair
          or the opportunity you did not see coming, and spending it on
          decoration defeats its purpose. Revisit the split whenever your
          balance jumps, rather than letting one big payout change your
          habits. The complete approach is in our{" "}
          <Link href="/guides/money-planning-guide">
            Money Planning guide
          </Link>
          .
        </p>
        <ToolExtras slug="budget-splitter" name="Budget Splitter" />
      </article>
    </div>
  );
}
