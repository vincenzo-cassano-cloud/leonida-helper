import Link from "next/link";
import { site, author, disclaimerShort } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = pageMetadata({
  title: "Editorial Policy",
  description:
    "How Neon Vice HQ writes and checks its unofficial GTA 6 guides: original work, honest labelling, no invented details, dated updates and corrections.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <div className="container">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Editorial Policy", path: "/editorial-policy" }]} />
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Editorial Policy</span>
        </nav>
        <h1>Editorial Policy</h1>
        <p className="meta">Last updated: {site.legalReviewed}</p>
        <p className="lead-summary">
          This page is about how we work: how the {author} writes, checks and
          updates the guides and tools on {site.name}. Read it and you can
          judge for yourself how much to trust what you find here.
        </p>
        <div className="notice">
          <p>
            <strong>Unofficial status:</strong> {disclaimerShort} Read the
            full <Link href="/disclaimer">Disclaimer</Link> for details.
          </p>
        </div>

        <h2>Originality</h2>
        <p>
          Every guide here was written for {site.name}, from scratch. We
          don&apos;t copy text, images, tables or page layouts from other
          websites, and we don&apos;t paraphrase someone else&apos;s guide
          and call it ours. Covering the same popular topics as other guide
          sites is normal — everyone writes about money and saves. The
          words, structure, examples and advice, though, are our own.
        </p>
        <p>
          You also won&apos;t find Rockstar Games artwork, logos,
          screenshots, trailers or other copyrighted game assets here. Game
          and company names appear only so you know what a guide is about,
          and the graphics on the site are original creations. If you think
          something on a page infringes your rights, tell us through the{" "}
          <Link href="/contact">Contact page</Link> and we&apos;ll review
          it promptly.
        </p>

        <h2>Fact-checking: verified, reported and general advice</h2>
        <p>
          Before a guide goes up, a person reads it through and checks its
          claims, labelling each by how certain it actually is:
        </p>
        <ul>
          <li>
            <strong>Verified:</strong> confirmed by an official source, or
            something you can see for yourself in the released game. We
            state these plainly.
          </li>
          <li>
            <strong>Reported:</strong> covered by credible reporting, but
            not officially confirmed. We always call it reported — never
            quietly upgrade it to fact.
          </li>
          <li>
            <strong>General advice:</strong> planning guidance, habits and
            judgement calls that help most players. It&apos;s presented as
            advice, not as a game fact, and where results depend on your
            play style, luck or platform, the guide says so.
          </li>
        </ul>
        <p>
          Rumours, leaks and speculation don&apos;t get published as facts.
          If a claim is doing the rounds but we can&apos;t verify it, we
          either label it clearly as unconfirmed or leave it out entirely.
        </p>

        <h2>No invented details</h2>
        <p>
          We don&apos;t invent missions, cheat codes, collectible
          locations, vehicle statistics, prices or release dates to fill a
          page or chase searches. It would be easy. It would also be
          wrong. When a detail can&apos;t be verified, the guide admits it
          and shows you how to check for yourself, in the game or through
          official sources. A shorter, honest guide beats a long, invented
          one every time.
        </p>

        <h2>Dates, patches and updates</h2>
        <p>
          Every guide shows when it was last updated, and the byline names
          the {author}. Dates earn their place here: patches can kill a
          money method overnight, fix a glitch, rebalance an activity or
          shuffle settings around, while store offers and editions drift by
          region and over time. When a patch or a verified announcement
          affects a guide, we recheck it, update the text and refresh the
          date. Advice that no longer works gets corrected or removed, not
          left sitting there. One request, though — before you buy, confirm
          prices, editions and platform details with official sources.
          Things can change between our update and your purchase.
        </p>

        <h2>Corrections</h2>
        <p>
          We get things wrong sometimes, and when we do, we fix them. Found
          an error? Send it through the{" "}
          <Link href="/contact">Contact page</Link> with the page address,
          what the guide says, and what you believe is right. We&apos;ll
          check your report against the game and official sources before
          changing anything — then update the text and the guide&apos;s
          date. Bigger corrections are made in the guide itself, so the
          next reader sees the right information, not the mistake.
        </p>

        <h2>How drafting tools are used</h2>
        <p>
          We use digital tools in drafting, including AI assistance, for
          outlines, first drafts and consistency checks. That does not
          change the standard a page has to meet: claims are checked
          against official sources where they exist, unverified detail is
          labelled or left out, and a human editor reviews the final text
          before it is published. We never present tool output as
          first-hand play, testing or reporting we have not done.
        </p>
        <p>
          Review cadence: guides touched by a patch or a verified
          announcement are rechecked when the news lands, buying guides
          are rechecked when prices or editions change, and the rest of
          the library is swept regularly for stale dates and dead links.
          A guide&apos;s updated date only moves when its content
          genuinely changes.
        </p>

        <h2>Tools are estimates</h2>
        <p>
          Our tools run entirely in your browser and work from the numbers
          you enter. So a money plan, a completion pace, a download time —
          those are estimates to plan around, not guarantees. The tools
          don&apos;t connect to the game and can&apos;t read your save
          data. Anything some of them save lives only in your own browser,
          as our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> explains. And
          whatever a tracker says, your real progress is the number inside
          the game.
        </p>

        <h2>Advertising independence</h2>
        <p>
          As of the date at the top of this page, the site carries no
          advertising and no affiliate links. That may change one day. If
          it does, ads will look like ads — clearly separate from the
          guides — and advertisers won&apos;t get a say in what we write,
          which topics we cover or what we recommend. We don&apos;t accept
          payment for favourable coverage, and any future affiliate links
          would be disclosed next to the links and in our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>

        <h2>What we do not publish</h2>
        <p>
          No game downloads, APKs or pirated content. No online cheating
          tools, mod menus or account sales. And we won&apos;t help anyone
          bypass platform rules. When our safety guides mention those
          offers, it&apos;s to help you recognise and avoid them — not to
          show you how to use them.
        </p>

        <h2>Questions about this policy</h2>
        <p>
          Wondering how a particular guide was written or checked? Ask us
          through the <Link href="/contact">Contact page</Link>. For
          background on the site itself, the{" "}
          <Link href="/about">About page</Link> is the place.
        </p>
      </article>
    </div>
  );
}
