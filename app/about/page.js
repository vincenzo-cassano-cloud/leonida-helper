import Link from "next/link";
import { site, author, disclaimerShort } from "@/lib/site";
import { guides } from "@/lib/guides";
import { tools } from "@/lib/tools";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "What Neon Vice HQ is and who it's for: how our original, unofficial GTA 6 guides and browser tools get written and checked, and how to reach us.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="container">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">About</span>
        </nav>
        <h1>About {site.name}</h1>
        <p className="lead-summary">
          {site.name} is an unofficial GTA 6 guide site — original guides,
          free browser tools, plain English. Right now that means{" "}
          {guides.length} guides and {tools.length} tools, and we keep them
          dated so you know what&apos;s current.
        </p>
        <div className="notice">
          <p>
            <strong>Unofficial status:</strong> {disclaimerShort} For the
            full statement, read our{" "}
            <Link href="/disclaimer">Disclaimer</Link>.
          </p>
        </div>

        <h2>Who this site is for</h2>
        <p>
          Mostly, we write for two kinds of player: beginners finding their
          feet, and completion-minded players who want a plan. Getting
          started, choosing what to buy, sorting your settings, planning
          money, chasing 100%, keeping track of collectibles, trophies and
          achievements, staying on top of patches, staying safe online —
          that&apos;s the territory. What we won&apos;t do is hype. If a
          result depends on luck, a patch or a store offer, we say so
          instead of promising it.
        </p>

        <h2>How our content is made and checked</h2>
        <p>
          The {author} writes and maintains everything here, and a person
          reviews each guide before it goes up. Every guide is original
          writing. We don&apos;t copy text, images or layouts from other
          sites, and we don&apos;t use Rockstar artwork, logos or
          screenshots. Before publishing, we check each claim and label how
          certain it is: verified facts get stated plainly, reported
          information is called reported, and general advice is presented as
          advice — not dressed up as fact. And if we can&apos;t verify a
          detail, say a specific mission, cheat code, location or vehicle
          statistic, we leave it out rather than invent something plausible.
        </p>
        <p>
          Every guide carries the date it was last updated, and that date
          matters more than it might look. Patches change games after
          launch; store offers vary by region and by week. So when a patch
          or a verified announcement shifts the advice, we go back, recheck
          the guides it touches, fix the text and refresh the date. Leaving
          stale advice online helps nobody. The full standards — corrections
          included — are in our{" "}
          <Link href="/editorial-policy">Editorial Policy</Link>.
        </p>

        <h2>Who runs {site.name}</h2>
        <p>
          {site.name} launched in December 2026 and is run by a small
          independent editorial team — the {author} you will see on every
          byline. We are players and planners, not a media company, and we
          are not affiliated with Rockstar Games or Take-Two Interactive.
          Drafting uses digital tools, including AI assistance, the way a
          spellchecker or a spreadsheet does; the checking, labelling and
          final wording are an editorial responsibility, and nothing is
          published just because a tool produced it. If that process ever
          lets an error through, the correction route below is how it gets
          fixed.
        </p>

        <h2>Our tools</h2>
        <p>
          Our {tools.length} tools — the 100% Progress Tracker and the Money
          Planner Calculator among them — run entirely in your browser.
          They work from the numbers you type in, so treat the results as
          estimates, not guarantees. They don&apos;t connect to the game,
          they don&apos;t ask for an account, and anything they save stays
          in your own browser, as our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>

        <h2>What we will never do</h2>
        <p>
          Some lines we simply won&apos;t cross. No game downloads, no
          APKs, no account sales, no online cheating tools, no pirated
          content. And no invented missions, codes, locations or statistics
          just to pull in clicks — that trick works, which is exactly why
          you see it everywhere. If a site offers you any of that, it
          isn&apos;t us. Our safety guides show you how to spot those scams.
        </p>

        <h2>Contact and corrections</h2>
        <p>
          Got a question, a correction, or an idea for a guide? We&apos;d
          genuinely like to hear it — email{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> or
          use the{" "}
          <Link href="/contact">Contact page</Link>. Spotting an error and
          telling us helps every reader who comes after you, and our{" "}
          <Link href="/editorial-policy">Editorial Policy</Link> explains
          what happens next. Copyright or trademark concerns go through the
          Contact page too, and our{" "}
          <Link href="/disclaimer">Disclaimer</Link> spells out the
          site&apos;s unofficial status in full.
        </p>
      </article>
    </div>
  );
}
