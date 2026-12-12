import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description:
    "Contact Leonida Helper with corrections, questions or suggestions about our GTA 6 guides and tools.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Contact</span>
        </nav>
        <h1>Contact Us</h1>
        <p>
          Found an error in a guide, have a question about a tool, or want to
          suggest a topic we should cover? We read every message and use
          corrections to keep the guides accurate and dated.
        </p>
        <div className="notice">
          <p>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </p>
          <p className="muted">
            Site owner: replace this placeholder address in lib/site.js with
            your real contact email before going live. Until then, messages
            sent to it will not reach anyone.
          </p>
        </div>
        <h2>Before you write</h2>
        <p>
          Please include the guide or tool name and what you found, so we can
          check it quickly. For game support, account problems or purchase
          issues, contact the platform or store you bought from, because an
          unofficial fan site cannot access your account. Never send passwords
          or login codes to anyone, including us.
        </p>
        <p>
          For copyright or trademark concerns, please write with the page
          address and a description of the concern so it can be reviewed
          promptly. Our <Link href="/disclaimer">Disclaimer</Link> explains
          the site&apos;s unofficial status in full.
        </p>
      </article>
    </div>
  );
}
