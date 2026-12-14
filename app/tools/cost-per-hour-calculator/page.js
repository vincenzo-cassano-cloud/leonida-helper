import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import CostPerHour from "@/components/tools/CostPerHour";

export const metadata = {
  title: "Cost Per Hour Calculator: Was the Game Worth It?",
  description:
    "Enter the price you paid, hours played, expected total hours and any resale value to see your cost per hour so far — and where it lands if you finish.",
  alternates: { canonical: "/tools/cost-per-hour-calculator" },
    openGraph: {
      title: "Cost Per Hour Calculator: Was the Game Worth It?",
      description: "Enter the price you paid, hours played, expected total hours and any resale value to see your cost per hour so far — and where it lands if you finish.",
      type: "website",
      siteName: "Leonida HQ",
      url: "/tools/cost-per-hour-calculator",
    },
    twitter: { card: "summary_large_image", title: "Cost Per Hour Calculator: Was the Game Worth It?", description: "Enter the price you paid, hours played, expected total hours and any resale value to see your cost per hour so far — and where it lands if you finish." },
};

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Cost Per Hour Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Cost Per Hour Calculator</h1>
        <p>
          A game reported at $79.99 sounds expensive — until you divide it by
          the hours. Eighty hours in Leonida works out at about a dollar an
          hour, which is cheaper than the cinema, cheaper than a coffee, and
          a lot cheaper than most weekends. But that maths only holds if you
          actually play those hours. A game abandoned after six evenings is a
          very different purchase, and this calculator shows you both numbers
          honestly.
        </p>
        <p>
          You need four figures. What you paid, in whatever currency you paid
          it. Hours played so far — most consoles track this somewhere in
          your profile or library, and a rough estimate is fine. The total
          hours you honestly expect, not the optimistic number. And any
          resale or trade-in value if you plan to sell a physical copy
          afterwards; enter 0 if you are keeping it or bought digitally.
        </p>
        <CostPerHour />
        <h2>How to read the result without fooling yourself</h2>
        <p>
          Cost per hour is a lens, not a verdict. A tight fifteen-hour game
          you loved can be worth every penny at five an hour, while a bloated
          hundred-hour slog at eighty cents an hour can still feel like money
          and time wasted. Where the number earns its keep is before you buy:
          if your history says you finish story games and drop open worlds
          after a month, price your next purchase against the hours you will
          really play. Our{" "}
          <Link href="/guides/gaming-budget-journal">gaming budget journal</Link>{" "}
          helps you spot that pattern, the{" "}
          <Link href="/guides/standard-vs-ultimate-edition">
            Standard versus Ultimate guide
          </Link>{" "}
          applies the same thinking to editions, and if a physical copy is
          involved, read{" "}
          <Link href="/guides/lending-and-borrowing-games-safely">
            lending and borrowing games safely
          </Link>{" "}
          before it leaves the house. Pair this with the{" "}
          <Link href="/tools/electricity-cost-calculator">
            Electricity Cost Calculator
          </Link>{" "}
          if you want the running cost in the picture too.
        </p>
        <ToolExtras slug="cost-per-hour-calculator" name="Cost Per Hour Calculator" />
      </article>
    </div>
  );
}
