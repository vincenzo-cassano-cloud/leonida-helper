import Link from "next/link";
import SavedGuidesClient from "@/components/SavedGuidesClient";

export const metadata = {
  title: "Your Saved Guides",
  description:
    "Guides you saved on Leonida HQ, stored in your browser only. Nothing is sent to us.",
  alternates: { canonical: "/saved" },
  robots: { index: false, follow: true },
};

export default function SavedPage() {
  return (
    <div className="container">
      <section className="section">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Saved Guides</span>
        </nav>
        <h1>Your Saved Guides</h1>
        <p className="lead-summary">
          Bookmarks live in your browser, on this device. No account, no
          tracking, nothing sent to us — clear your browser storage and they
          are gone, which is exactly how it should be.
        </p>
        <SavedGuidesClient />
      </section>
    </div>
  );
}
