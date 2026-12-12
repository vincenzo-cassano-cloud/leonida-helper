import Link from "next/link";
import { site, author, disclaimerShort } from "@/lib/site";

export const metadata = {
  title: "Editorial Policy",
  description:
    "How Leonida HQ writes and checks its unofficial GTA 6 guides: originality, fact-checking, no invented details, dated updates, corrections, tool estimates and advertising independence.",
  alternates: { canonical: "/editorial-policy" },
  openGraph: {
    title: "Editorial Policy",
    description:
      "How Leonida HQ writes and checks its unofficial GTA 6 guides: originality, fact-checking, dated updates and corrections.",
    type: "article",
    siteName: site.name,
    url: `${site.url.replace(/\/$/, "")}/editorial-policy`,
  },
};

export default function EditorialPolicyPage() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Editorial Policy</span>
        </nav>
        <h1>Editorial Policy</h1>
        <p className="meta">Last updated: {site.lastUpdated}</p>
        <p className="lead-summary">
          This page explains how the {author} writes, checks and updates
          the guides and tools on {site.name}, so readers can judge the
          information for themselves.
        </p>
        <div className="notice">
          <p>
            <strong>Unofficial status:</strong> {disclaimerShort} Read the
            full <Link href="/disclaimer">Disclaimer</Link> for details.
          </p>
        </div>

        <h2>Originality</h2>
        <p>
          Every guide on this site is original writing created for{" "}
          {site.name}. We do not copy text, images, tables or page layouts
          from other websites, and we do not rewrite another site&apos;s
          guide to disguise copying. Covering the same popular topics as
          other guide sites is normal; the words, structure, examples and
          advice here are our own.
        </p>
        <p>
          We do not use Rockstar Games artwork, logos, screenshots, trailers
          or other copyrighted game assets. Game and company names appear
          only to identify the subject of the guides. Any graphics on this
          site are original creations. If you believe material on a page
          infringes your rights, contact us through the{" "}
          <Link href="/contact">Contact page</Link> and we will review it
          promptly.
        </p>

        <h2>Fact-checking: verified, reported and general advice</h2>
        <p>
          Before publication, claims in a guide are checked and labelled by
          how certain they are:
        </p>
        <ul>
          <li>
            <strong>Verified:</strong> confirmed by an official source or
            directly observable in the released game. Verified facts are
            stated plainly.
          </li>
          <li>
            <strong>Reported:</strong> described by credible reporting but
            not officially confirmed. Reported information is always
            described as reported, never presented as confirmed fact.
          </li>
          <li>
            <strong>General advice:</strong> planning guidance, habits and
            judgement calls that help most players. Advice is presented as
            advice, not as a game fact, and guides say when results depend
            on play style, luck or platform.
          </li>
        </ul>
        <p>
          Rumours, leaks and speculation are not published as facts. If a
          widely shared claim cannot be verified, a guide either labels it
          clearly as unconfirmed or leaves it out.
        </p>

        <h2>No invented details</h2>
        <p>
          We do not invent missions, cheat codes, collectible locations,
          vehicle statistics, prices, release dates or any other specific
          detail to fill a page or attract searches. Where a specific
          detail cannot be verified, the guide says so and instead teaches
          the reader how to check it in the game or with official sources.
          A shorter, honest guide is worth more than a long, invented one.
        </p>

        <h2>Dates, patches and updates</h2>
        <p>
          Every guide shows the date it was last updated, and the byline
          names the {author}. Games change after launch: patches can alter
          money methods, fix glitches, rebalance activities or change
          settings, and store offers and editions change by region and
          over time. When a patch or a verified announcement affects a
          guide, we recheck the guide, update the text and refresh its
          date. Advice that no longer works is corrected or removed rather
          than left online. Readers should still confirm prices, editions
          and platform details with official sources before buying, because
          those can change between our update and your purchase.
        </p>

        <h2>Corrections</h2>
        <p>
          We correct mistakes. If you find an error, please report it
          through the <Link href="/contact">Contact page</Link> with the
          page address, what the guide says, and what you believe is
          correct. We check the report against the game and official
          sources before changing the guide, then update the text and the
          guide&apos;s date. Significant corrections are made in the guide
          itself so future readers see the corrected information, not the
          error.
        </p>

        <h2>Tools are estimates</h2>
        <p>
          Our tools run entirely in your browser and calculate from the
          numbers you enter. Results such as money plans, completion pace
          and download times are estimates and planning aids, not
          guarantees, and they do not connect to the game or read your save
          data. Entries some tools save are stored only in your own
          browser, as explained in our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>. Always
          confirm your real progress inside the game itself.
        </p>

        <h2>Advertising independence</h2>
        <p>
          At the date above, this site displays no advertising and contains
          no affiliate links. If advertising is added in the future, it
          will be clearly distinguishable from editorial content, and
          advertisers will have no influence over what our guides say,
          which topics we cover, or what we recommend. We do not accept
          payment for favourable coverage, and any future affiliate links
          would be disclosed beside the links and in our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>

        <h2>What we do not publish</h2>
        <p>
          We do not provide game downloads, APKs, pirated content, online
          cheating tools, mod menus or account sales, and we do not help
          readers bypass platform rules. Guides about safety explain how to
          recognise and avoid those offers, not how to use them.
        </p>

        <h2>Questions about this policy</h2>
        <p>
          Questions about how a guide was written or checked, or about
          this policy, are welcome through the{" "}
          <Link href="/contact">Contact page</Link>. Background on the
          site itself is on the <Link href="/about">About page</Link>.
        </p>
      </article>
    </div>
  );
}
