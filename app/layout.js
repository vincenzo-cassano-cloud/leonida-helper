import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TiltFX from "@/components/TiltFX";
import PageTransitions from "@/components/PageTransitions";
import { site } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} - Unofficial GTA 6 Guides & Tools Headquarters`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} - Unofficial GTA 6 Guides & Tools Headquarters`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${site.name} - Unofficial GTA 6 Guides & Tools Headquarters`,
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
        <TiltFX />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
