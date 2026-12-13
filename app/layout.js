import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransitions from "@/components/PageTransitions";
import { site } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Leonida HQ — Unofficial GTA 6 Guides & Tools",
    template: "%s | Leonida HQ",
  },
  description: site.description,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    title: "Leonida HQ — Unofficial GTA 6 Guides & Tools",
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leonida HQ — Unofficial GTA 6 Guides & Tools",
    description: site.description,
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${site.url.replace(/\/$/, "")}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PageTransitions />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
