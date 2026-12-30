import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Neon Vice HQ handles data: no accounts, no analytics and no ads at present, browser-only tool storage, cookies, and future advertising cookies.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <div className="container">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }]} />
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Privacy Policy</span>
        </nav>
        <h1>Privacy Policy</h1>
        <p className="meta">Last updated: {site.legalReviewed}</p>
        <p>
          This policy explains what data {site.name} collects, how cookies
          work on the site, and the choices you have. {site.name} is an
          unofficial fan guide and tools website. It has no user accounts,
          no registration and no comment system, and it does not ask you to
          sign in to read a guide or use a tool.
        </p>
        <div className="notice">
          <p>
            <strong>Current status, stated plainly:</strong> at the date
            above, this site runs <strong>no analytics</strong>, displays{" "}
            <strong>no advertising</strong>, and contains{" "}
            <strong>no affiliate links</strong>. If any of that changes,
            this policy will be updated first, the date above will change,
            and the relevant section below explains in advance how
            advertising cookies would work.
          </p>
        </div>

        <h2>Data we collect directly</h2>
        <p>
          We do not collect personal data through forms on this site, and we
          do not sell or rent personal data to anyone. The only personal
          data we receive is what you choose to send us by email (see
          &ldquo;Email contact&rdquo; below).
        </p>

        <h2>Browser storage used by the tools and personal features (localStorage)</h2>
        <p>
          Some of our browser tools save your entries in your own
          browser&apos;s local storage so your progress is still there when
          you come back. For example, the 100% Progress Tracker saves which
          checklist items you have ticked, and the Save Slot Planner saves
          the save-slot list you enter. The site&apos;s personal features
          use the same storage: guides you save, guides you mark as read,
          recently viewed guides, favourite and recently used tools, and
          your reading settings (text size and reduce-motion preference).
          The Guide Finder quiz does not store your answers at all — a
          shared result link simply carries the answer choices in the web
          address itself. All of this data is stored only on your device,
          in your browser. It is never sent to us, we cannot see it, and
          it is not shared with any third party.
        </p>
        <p>
          You can remove this data at any time by clearing your
          browser&apos;s site data or local storage for this site, or by
          using a reset option inside a tool where one is provided.
          Clearing it removes your saved entries permanently, and we cannot
          recover them for you. Calculators such as the Viewing Distance
          Calculator and the Data Cap Planner save only the numbers you
          type, in the same way, so they are still there when you return.
        </p>

        <h2>Cookies in general</h2>
        <p>
          Cookies are small text files that websites can store in your
          browser. At present this site does not set advertising or
          analytics cookies, because no advertising or analytics service is
          running. If advertising is added in the future, cookies would be
          used as described in the next section. Most browsers let you
          view, block or delete cookies in their settings or privacy
          controls; blocking cookies may affect how some third-party
          services, such as ad delivery, work.
        </p>

        <h2>Future advertising: Google AdSense</h2>
        <p>
          No ads are running on this site at the date above. If advertising
          is introduced, it would be served by Google AdSense, and this
          section explains how that would work so there are no surprises.
          Google and its partners may use cookies, including the DoubleClick
          cookie, to serve ads based on your visits to this website and
          other websites. Google&apos;s use of advertising cookies enables
          Google and its partners to serve ads to you based on your visit
          to this site and other sites on the internet. Third-party vendors
          and ad networks may also use cookies to serve ads on this site.
        </p>
        <p>
          You can learn how Google uses data from sites that use its
          services, including advertising cookies, at{" "}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
          >
            policies.google.com/technologies/ads
          </a>
          .
        </p>
        <h3>Your choices about personalised ads</h3>
        <ul>
          <li>
            You may opt out of personalised advertising by visiting Google
            Ads Settings at{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              adssettings.google.com
            </a>
            .
          </li>
          <li>
            You can also opt out of some third-party vendors&apos; use of
            cookies for personalised advertising through the advertising
            industry opt-out pages, such as{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
            >
              aboutads.info/choices
            </a>{" "}
            and{" "}
            <a
              href="https://www.youronlinechoices.eu/"
              target="_blank"
              rel="noopener noreferrer"
            >
              youronlinechoices.eu
            </a>
            .
          </li>
          <li>
            You can block or delete cookies at any time in your
            browser&apos;s settings. This stops cookies being stored but
            may mean ads, if they are ever shown, are less relevant.
          </li>
        </ul>
        <p>
          Advertising, if it is ever added, does not influence our guides.
          Our{" "}
          <Link href="/editorial-policy">Editorial Policy</Link> explains
          that separation.
        </p>

        <h2>Analytics</h2>
        <p>
          This site does not currently use Google Analytics or any other
          analytics or tracking service, so we do not measure individual
          visitors or build visitor profiles. If an analytics service is
          added in the future, it will be named in this policy, with an
          explanation of what it measures and a link to its privacy
          information, before or when it starts running.
        </p>

        <h2>Affiliate links</h2>
        <p>
          This site does not currently contain affiliate links, and we do
          not earn a commission from anything you buy after reading our
          guides. If affiliate links are ever added, they will be disclosed
          here and beside the links themselves, and the disclosure will
          explain that we may earn a commission at no extra cost to you.
        </p>

        <h2>Email contact</h2>
        <p>
          If you email us through the address on the{" "}
          <Link href="/contact">Contact page</Link>, we receive your email
          address and the contents of your message. We use that information
          only to read and reply to your message, for example to check a
          correction you have reported. We do not add you to a mailing
          list, and we do not share your email address with third parties
          for marketing. Please never send passwords, login codes or
          payment details by email; we will never ask for them.
        </p>

        <h2>Hosting logs and email retention</h2>
        <p>
          Like almost every website, our hosting provider records basic
          server logs (such as IP address, browser type and pages
          requested) to run and secure the service. We do not use those
          logs to profile readers. Emails you send us are kept only as
          long as needed to handle your message and any follow-up
          correction, then deleted; you can ask us to delete an email
          thread at any time through the Contact page.
        </p>

        <h2>Children</h2>
        <p>
          This site discusses a game rated for adults and is not directed
          at children. We do not knowingly collect personal data from
          children. If you believe a child has sent us personal data by
          email, contact us through the{" "}
          <Link href="/contact">Contact page</Link> and we will delete it.
        </p>

        <h2>Third-party links</h2>
        <p>
          Guides may link to external websites for reference, such as
          official platform or publisher pages. We are not responsible for
          the privacy practices or content of those sites. Read their
          privacy policies before sharing personal information with them.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy when the site changes, for example if
          advertising or analytics is added. The &ldquo;Last updated&rdquo;
          date at the top will change with any update, so check that date
          if you want to know whether the policy has changed since your
          last visit.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy or about privacy on {site.name} can
          be sent through the <Link href="/contact">Contact page</Link>.
        </p>
      </article>
    </div>
  );
}
