import Link from "next/link";
import { site, author, disclaimerShort } from "@/lib/site";
import { guides } from "@/lib/guides";
import { tools } from "@/lib/tools";

export const metadata = {
  title: "About Leonida HQ",
  description:
    "What Leonida HQ is, who it is for, how its original unofficial GTA 6 guides and browser tools are written and checked, and how to contact the editorial team.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">About</span>
        </nav>
        <h1>About {site.name}</h1>
        <p className="lead-summary">
          {site.name} publishes unofficial GTA 6 guides and browser tools,
          written in clear English and kept up to date. The site currently
          offers {guides.length} original guides and {tools.length} free
          browser tools.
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
          {site.name} is written for beginners and completion-minded
          players who want clear, practical help without hype: getting
          started, buying decisions, settings, money planning, 100%
          completion, collectibles planning, trophies and achievements,
          patch awareness and online safety. Guides are written in plain
          English, explain what is verified and what is only reported, and
          avoid promising results that depend on luck, patches or store
          offers.
        </p>

        <h2>How our content is made and checked</h2>
        <p>
          Guides are written and maintained by the {author}. Every guide is
          original writing: we do not copy text, images or layouts from
          other websites, and we do not use Rockstar artwork, logos or
          screenshots. Before a guide is published, its claims are checked
          and labelled by how certain they are. Verified facts are stated
          plainly, reported information is described as reported, and
          general advice is presented as advice rather than fact. Where we
          cannot verify a detail, such as a specific mission, cheat code,
          location or vehicle statistic, we do not invent it.
        </p>
        <p>
          Each guide shows the date it was last updated. Games change after
          launch through patches, and store offers change by region, so
          dates matter. When a patch or a verified announcement changes the
          advice, we recheck the affected guides, update the text and
          refresh the date rather than leaving outdated information online.
          The full standards, including how corrections are handled, are set
          out in our{" "}
          <Link href="/editorial-policy">Editorial Policy</Link>.
        </p>

        <h2>Our tools</h2>
        <p>
          The {tools.length} tools on this site, such as the 100% Progress
          Tracker and the Money Planner Calculator, run entirely in your
          browser. They are planning aids and calculators based on the
          numbers you enter, so their results are estimates, not
          guarantees. They do not connect to the game, they do not need an
          account, and any entries they save stay in your own browser, as
          explained in our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>

        <h2>What we will never do</h2>
        <p>
          We do not offer game downloads, APKs, account sales, online
          cheating tools or pirated content, and we do not publish invented
          missions, codes, locations or statistics to attract clicks. Any
          site offering those things is not us, and our safety guides
          explain how to recognise such scams.
        </p>

        <h2>Contact and corrections</h2>
        <p>
          Questions, corrections and topic suggestions are welcome through
          the <Link href="/contact">Contact page</Link>. If you spot an
          error in a guide, telling us helps every reader who comes after
          you, and our{" "}
          <Link href="/editorial-policy">Editorial Policy</Link> explains
          how corrections are checked and applied. Copyright or trademark
          concerns can also be raised through the Contact page, and our{" "}
          <Link href="/disclaimer">Disclaimer</Link> explains the
          site&apos;s unofficial status in full.
        </p>
      </article>
    </div>
  );
}
