import Link from "next/link";
import { site, disclaimerShort } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = pageMetadata({
  title: "Disclaimer",
  description:
    "Neon Vice HQ is an unofficial fan guide, not affiliated with Rockstar Games or Take-Two Interactive. Trademarks belong to their owners; no downloads offered.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="container">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Disclaimer", path: "/disclaimer" }]} />
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Disclaimer</span>
        </nav>
        <h1>Disclaimer</h1>
        <p className="meta">Last updated: {site.legalReviewed}</p>
        <div className="notice">
          <p>{disclaimerShort}</p>
        </div>

        <h2>Unofficial fan content</h2>
        <p>
          {site.name} is a fan-made guide and tools website. All writing,
          design and tools on this site are original creations of the site
          owner. We do not copy text, images or layouts from other
          websites, and we do not use Rockstar Games artwork, logos,
          screenshots, trailers or other copyrighted game assets. Game and
          company names are used only to identify the subject of the
          guides, which is nominative use for commentary and education.
          Nothing on this site should be read as an official statement by
          Rockstar Games or Take-Two Interactive.
        </p>

        <h2>No downloads, cheats for online play, or account services</h2>
        <p>
          This site does not provide game downloads, APKs, pirated content,
          online cheating tools, mod menus, account sales or account
          recovery services, and it does not help readers bypass platform
          rules. Any website offering a free download of the game, a cheat
          tool for online play or a cheap account should be treated as
          fake and unsafe. For purchases, account help and official
          support, use the platform or store you bought from, or the
          publisher&apos;s official support channels.
        </p>

        <h2>Information accuracy</h2>
        <p>
          Guides separate verified facts from reported information and
          general advice, and each guide carries an updated date, as set
          out in our{" "}
          <Link href="/editorial-policy">Editorial Policy</Link>. We do not
          invent missions, codes, locations or statistics. Even so, patches
          and store offers can change details after publication, so confirm
          important decisions, such as prices and editions, with official
          sources. Tool results are estimates based on your inputs, not
          guarantees, and tools do not connect to the game or your account.
        </p>

        <h2>Trademarks</h2>
        <p>
          Grand Theft Auto, GTA, Rockstar Games, Take-Two Interactive and
          all other names, marks and logos mentioned on this site belong to
          their respective owners. Their use on this site does not imply
          affiliation, endorsement or sponsorship. If you are a rights
          holder with a concern about a page, please contact us through the{" "}
          <Link href="/contact">Contact page</Link> with the page address
          and a description of the concern so it can be reviewed promptly.
        </p>

        <h2>External links and advertising</h2>
        <p>
          Guides may link to external websites for reference. At the date
          above, this site displays no advertising and contains no
          affiliate links. We are not responsible for the content or
          privacy practices of external sites, and a link does not imply
          endorsement. How data and cookies are handled is explained in our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </article>
    </div>
  );
}
