import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import ElectricityCost from "@/components/tools/ElectricityCost";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Electricity Cost Calculator: Gaming",
  description:
    "Work out what gaming sessions cost to run: console and TV watts, session length and price per kWh give cost per session, month and year.",
  path: "/tools/electricity-cost-calculator",
  image: "/tools/electricity-cost-calculator/opengraph-image",
  imageAlt: "Electricity Cost Calculator: Gaming — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Electricity Cost Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Electricity Cost Calculator</h1>
        <ToolActions slug="electricity-cost-calculator" name="Electricity Cost Calculator" />
        <p>
          Games, subscriptions and controllers get all the attention, but the
          console and TV quietly sip electricity every session — and over a
          year of evenings in Leonida, those sips add up to a real number.
          For most players it turns out smaller than feared, which is exactly
          why it is worth calculating instead of guessing. Peace of mind is a
          feature.
        </p>
        <p>
          You need four numbers. First, the power draw in watts while playing
          — console plus TV together is the honest figure; a plug-in energy
          meter gives the exact one, and the labels on your devices give a
          rough ceiling. Second, your typical session length in hours. Third,
          sessions per week. Fourth, your price per kilowatt-hour (kWh) from
          your electricity bill — if the bill quotes cents, divide by 100.
          The calculator returns the energy and cost per session, week, month
          and year, in whatever currency you entered.
        </p>
        <ElectricityCost />
        <h2>Keeping the running cost down</h2>
        <p>
          The biggest lever is rarely the console itself. A large, bright TV
          can draw as much as the machine feeding it, so easing the backlight
          down a notch — which often improves the picture in a dim room
          anyway — trims both. Rest mode is the other quiet cost: handy for
          overnight downloads, but if your console sits in it around the
          clock for no reason, a fuller shutdown between sessions saves a
          little every single day. None of this needs to cramp your playing.
          It is the same thinking as our{" "}
          <Link href="/guides/gaming-budget-journal">gaming budget journal</Link>
          : know the real number, then choose on purpose. Pair this calculator
          with the{" "}
          <Link href="/tools/budget-splitter">Budget Splitter</Link> if you
          want running costs inside your monthly gaming budget, and read our{" "}
          <Link href="/guides/budget-gaming-setup">budget setup guide</Link>{" "}
          before buying anything new.
        </p>
        <ToolExtras slug="electricity-cost-calculator" name="Electricity Cost Calculator" />
      </article>
    </div>
  );
}
