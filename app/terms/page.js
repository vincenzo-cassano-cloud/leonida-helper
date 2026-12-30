import Link from "next/link";
import { site, disclaimerShort } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "The terms for using Neon Vice HQ guides and tools, including unofficial status, accuracy limits, acceptable use, trademarks and liability.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="container">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Terms of Use", path: "/terms" }]} />
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Terms of Use</span>
        </nav>
        <h1>Terms of Use</h1>
        <p className="meta">Last updated: {site.legalReviewed}</p>
        <p>
          By using {site.name}, you agree to these terms. If you do not
          agree, please do not use the site.
        </p>

        <h2>What this site is</h2>
        <p>
          {site.name} provides original fan guides and browser planning
          tools for information and entertainment. {disclaimerShort}
        </p>
        <p>
          How the guides are written and checked is described in our{" "}
          <Link href="/editorial-policy">Editorial Policy</Link>, and the
          site&apos;s unofficial status is explained in full in our{" "}
          <Link href="/disclaimer">Disclaimer</Link>.
        </p>

        <h2>Accuracy of information</h2>
        <p>
          We work to keep guides accurate, dated and clearly labelled as
          verified, reported or general advice, but games change through
          patches and offers change by region and store. Information is
          provided as general guidance, not as a guarantee, and it may
          become outdated between updates. Always confirm prices, editions
          and platform details with official sources before buying, and
          confirm in-game progress inside the game itself.
        </p>

        <h2>Acceptable use</h2>
        <p>
          You may read the guides and use the tools for personal,
          non-commercial purposes. You must not copy the site&apos;s
          original text, design or tools for republication, attempt to
          disrupt the site, or use it for unlawful purposes.
        </p>
        <p>
          Nothing on this site provides or authorises game downloads, APKs,
          pirated content, cheating in online play, mod menus, account
          trading or sales, or bypassing platform rules. This site does not
          provide any of those things, and using the guides does not make
          any of them permitted.
        </p>

        <h2>Intellectual property and trademarks</h2>
        <p>
          The original writing, design and tools on {site.name} belong to
          the site owner. Grand Theft Auto, GTA, Rockstar Games, Take-Two
          Interactive and all other game, company and product names and
          marks mentioned on this site belong to their respective owners.
          Their use here is only to identify the subject of the guides and
          does not imply affiliation, endorsement or sponsorship. This site
          does not use Rockstar artwork, logos or screenshots.
        </p>

        <h2>Tools and saved data</h2>
        <p>
          Tools run in your browser, and estimates such as money planning
          are approximations based on the numbers you enter, not
          guarantees. Checklist or planner data saved in your browser is
          your responsibility; clearing browser storage will remove it, and
          we cannot recover it. See our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link> for how
          browser storage works.
        </p>

        <h2>External links and advertising</h2>
        <p>
          The site may contain links to external websites. At the date
          above it displays no advertising and contains no affiliate links;
          if third-party advertising is added in the future, advertisements
          will be the responsibility of the advertisers and ad networks
          serving them. We do not control external sites or advertisements
          and are not responsible for their content, products or privacy
          practices.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the extent permitted by law, {site.name} is not liable for
          losses arising from reliance on guide information, tool
          estimates, external links or advertising. Nothing in these terms
          limits liability that cannot be limited by law.
        </p>

        <h2>Changes</h2>
        <p>
          These terms may be updated as the site develops. The date above
          shows the latest version. Questions can be sent through the{" "}
          <Link href="/contact">Contact page</Link>.
        </p>
      </article>
    </div>
  );
}
