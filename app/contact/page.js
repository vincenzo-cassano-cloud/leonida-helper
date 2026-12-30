import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact the Neon Vice HQ editorial team with corrections, questions, suggestions, or copyright and trademark concerns about our unofficial GTA 6 guides.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="container">
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Contact</span>
        </nav>
        <h1>Contact Us</h1>
        <p className="lead-summary">
          Found an error in a guide, have a question about a tool, or want
          to suggest a topic we should cover? This page explains exactly
          what to send the {site.name} editorial team, so corrections can
          be checked quickly and the guides stay accurate and dated.
        </p>
        {site.contactEmail ? (
          <div className="notice">
            <p>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("Neon Vice HQ — message from the website")}`}>{site.contactEmail}</a>
            </p>
            <p className="muted">
              We aim to reply to corrections and rights concerns as
              promptly as we can. General questions are answered when time
              allows, and common questions may be added to the relevant
              guide instead of answered individually.
            </p>
          </div>
        ) : (
          <div className="notice">
            <p>
              <strong>Corrections and rights concerns come first.</strong>{" "}
              Our editorial inbox opens alongside the site&apos;s custom
              domain launch. Until then, this page sets out what a useful
              correction, tool report or rights concern includes, so
              nothing gets lost when messages open.
            </p>
          </div>
        )}

        <h2>What to include in your message</h2>
        <ul>
          <li>
            <strong>Corrections:</strong> the guide or tool name, the page
            address, what the page currently says, and what you believe is
            correct, with a source if you have one. We check every reported
            correction before changing a guide, as described in our{" "}
            <Link href="/editorial-policy">Editorial Policy</Link>.
          </li>
          <li>
            <strong>Tool questions:</strong> the tool name, what you
            entered, and what result you expected, so we can reproduce the
            problem.
          </li>
          <li>
            <strong>Suggestions:</strong> the topic you would like covered
            and what you are trying to do in the game, so the guide can be
            written around a real need.
          </li>
          <li>
            <strong>Privacy questions:</strong> what you would like to know
            about data or cookies. Our{" "}
            <Link href="/privacy-policy">Privacy Policy</Link> covers most
            of this in detail.
          </li>
        </ul>

        <h2>Copyright and trademark concerns</h2>
        <p>
          {site.name} is an unofficial fan site. All writing, design and
          tools here are original, and we do not use Rockstar Games
          artwork, logos or screenshots. If you are a rights holder, or
          you believe a page on this site infringes your copyright or
          trademark, please contact us with the page address, a description
          of the material concerned, and how to contact you. We will
          review the concern promptly and, where a problem is confirmed,
          correct or remove the material. Our{" "}
          <Link href="/disclaimer">Disclaimer</Link> explains the
          site&apos;s unofficial status and trademark position in full.
        </p>

        <h2>Stay safe: what we will never ask for</h2>
        <p>
          Never send passwords, login codes, payment details or account
          recovery information to anyone, including us. We will never ask
          for them, and no message from this site will ever need them. If
          someone claiming to represent {site.name} asks for your password
          or payment, it is a scam.
        </p>

        <h2>Official game and account support</h2>
        <p>
          As an unofficial fan site, we cannot access your game account,
          fix purchases, recover saves, or lift bans. For account problems,
          purchase issues, refunds or technical support with the game
          itself, please contact the platform or store you bought from, or
          the publisher&apos;s official support channels. They are the only
          people who can help with your account.
        </p>
      </article>
    </div>
  );
}
