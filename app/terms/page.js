import Link from "next/link";
import { site, disclaimerShort } from "@/lib/site";

export const metadata = {
  title: "Terms of Use",
  description:
    "The terms for using Leonida Helper guides and tools, including accuracy, acceptable use and liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Terms of Use</span>
        </nav>
        <h1>Terms of Use</h1>
        <p className="meta">Last updated: {site.lastUpdated}</p>
        <p>
          By using {site.name}, you agree to these terms. If you do not agree,
          please do not use the site.
        </p>
        <h2>What this site is</h2>
        <p>
          {site.name} provides original fan guides and planning tools for
          information and entertainment. {disclaimerShort}
        </p>
        <h2>Accuracy of information</h2>
        <p>
          We work to keep guides accurate and dated, but games change through
          patches and offers change by region and store. Information is
          provided as general guidance, not as a guarantee. Always confirm
          prices, editions and platform details with official sources before
          buying, and confirm in-game progress inside the game itself.
        </p>
        <h2>Acceptable use</h2>
        <p>
          You may read the guides and use the tools for personal,
          non-commercial purposes. You must not copy the site&apos;s original
          text or design for republication, attempt to disrupt the site, or
          use it for unlawful purposes. Nothing on this site authorises
          cheating in online play, account trading, piracy or bypassing
          platform rules.
        </p>
        <h2>Tools and saved data</h2>
        <p>
          Tools run in your browser and estimates, such as money planning, are
          approximations based on numbers you enter. Checklist data saved in
          your browser is your responsibility; clearing browser storage will
          remove it, and we cannot recover it.
        </p>
        <h2>External links and advertising</h2>
        <p>
          The site may contain links to external websites and third-party
          advertising. We do not control those sites or advertisements and are
          not responsible for their content, products or privacy practices.
        </p>
        <h2>Limitation of liability</h2>
        <p>
          To the extent permitted by law, {site.name} is not liable for losses
          arising from reliance on guide information, tool estimates, external
          links or advertising. Nothing in these terms limits liability that
          cannot be limited by law.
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
