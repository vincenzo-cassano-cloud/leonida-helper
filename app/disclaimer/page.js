import Link from "next/link";
import { site, disclaimerShort } from "@/lib/site";

export const metadata = {
  title: "Disclaimer",
  description:
    "Leonida Helper is an unofficial fan guide, not affiliated with Rockstar Games or Take-Two Interactive.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Disclaimer</span>
        </nav>
        <h1>Disclaimer</h1>
        <p className="meta">Last updated: {site.lastUpdated}</p>
        <div className="notice">
          <p>{disclaimerShort}</p>
        </div>
        <h2>Unofficial fan content</h2>
        <p>
          {site.name} is a fan-made guide and tools website. All writing,
          design and tools on this site are original creations of the site
          owner. We do not use Rockstar Games artwork, logos, screenshots or
          copied text. Game names are used only to identify the subject of
          the guides, which is nominative use for commentary and education.
        </p>
        <h2>No downloads, cheats for online play, or account services</h2>
        <p>
          This site does not provide game downloads, APKs, pirated content,
          online cheating tools, mod menus or account sales. No official PC
          release date has been announced, and any download claiming
          otherwise should be treated as fake and unsafe. For purchases,
          account help and official support, use the platform or store you
          bought from.
        </p>
        <h2>Information accuracy</h2>
        <p>
          Guides separate verified facts from reported information and general
          advice, and each guide carries an updated date. Patches and store
          offers can change details after publication, so confirm important
          decisions with official sources. Tool results are estimates based on
          your inputs, not guarantees.
        </p>
        <h2>Trademarks</h2>
        <p>
          Grand Theft Auto, GTA, Rockstar Games and related names and marks
          belong to their respective owners. Their use on this site does not
          imply affiliation, endorsement or sponsorship. If you are a rights
          holder with a concern about a page, please contact us through the{" "}
          <Link href="/contact">Contact page</Link> with the page address so
          it can be reviewed promptly.
        </p>
      </article>
    </div>
  );
}
