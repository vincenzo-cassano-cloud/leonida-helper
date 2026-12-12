import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Leonida Helper handles data, cookies, Google AdSense advertising cookies, analytics and affiliate links.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Privacy Policy</span>
        </nav>
        <h1>Privacy Policy</h1>
        <p className="meta">Last updated: {site.lastUpdated}</p>
        <p>
          This policy explains what data {site.name} collects, how cookies
          and advertising work on the site, and the choices you have. The
          site is a static guide and tools website; it has no user accounts
          and does not ask you to register.
        </p>
        <h2>Data we collect directly</h2>
        <p>
          We do not collect personal data through forms on this site. If you
          email us, we receive your email address and message so we can reply.
          The Progress Tracker stores your checklist in your own browser using
          local storage; that data stays on your device and is not sent to us.
          Clearing your browser storage removes it.
        </p>
        <h2>Cookies and Google AdSense</h2>
        <p>
          This site may display advertising served by Google AdSense. Google
          and its partners use cookies, including the DoubleClick cookie, to
          serve ads based on your visits to this and other websites. Google&apos;s
          use of advertising cookies enables it and its partners to serve ads
          to you based on your visit to this site and other sites on the
          internet.
        </p>
        <p>
          You may opt out of personalised advertising by visiting Google Ads
          Settings. You can also opt out of some third-party vendors&apos; use of
          cookies for personalised advertising through the industry opt-out
          pages. Most browsers also let you block or delete cookies in their
          settings, although some site features may then work less smoothly.
        </p>
        <h2>Analytics</h2>
        <p>
          TODO for the site owner: if you add an analytics service such as
          Google Analytics, name it here, explain what it measures, and link
          to its privacy information before going live. If you use no
          analytics, delete this paragraph and state that clearly.
        </p>
        <h2>Affiliate links</h2>
        <p>
          TODO for the site owner: if you add affiliate links, for example to
          a retailer, disclose them here and beside the links, and explain
          that you may earn a commission at no extra cost to the reader. If
          you use no affiliate links, state that clearly instead.
        </p>
        <h2>Third-party links</h2>
        <p>
          Guides may link to external websites for reference. We are not
          responsible for the privacy practices of those sites. Read their
          policies before sharing personal information with them.
        </p>
        <h2>Children</h2>
        <p>
          This site discusses a game rated for adults and is not directed at
          children. We do not knowingly collect personal data from children.
        </p>
        <h2>Changes and contact</h2>
        <p>
          We may update this policy when the site changes, and the date above
          will change with it. Questions about privacy can be sent through the{" "}
          <Link href="/contact">Contact page</Link>.
        </p>
      </article>
    </div>
  );
}
