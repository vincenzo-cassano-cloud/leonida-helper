import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransitions from "@/components/PageTransitions";
import Reveal from "@/components/Reveal";
import PageExtras from "@/components/PageExtras";
import SiteSettings from "@/components/SiteSettings";
import { site, author } from "@/lib/site";

export const viewport = {
  themeColor: "#070a1c",
  colorScheme: "dark",
};

// Layout metadata deliberately carries NO canonical and NO
// og:title/description/url: child routes replace openGraph and
// twitter objects wholesale, and anything set here would be
// inherited verbatim by pages that forget their own (that is how
// /tools once shared as the homepage). Every route sets its own
// metadata through lib/seo.js pageMetadata(); the homepage does
// too. Only site-wide defaults live here.
export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Neon Vice HQ — Unofficial GTA 6 Guides & Tools",
    template: "%s | Neon Vice HQ",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: author, url: "/about" }],
  creator: author,
  publisher: site.name,
  category: "Video game guides",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    siteName: site.name,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body>
        <script
          dangerouslySetInnerHTML={{
            // Also apply stored reading settings (text size,
            // reduce motion) before first paint so there is no
            // flash of the wrong size. Mirrors lib/personal.js;
            // corrupt storage simply falls back to defaults.
            __html:
              "document.documentElement.classList.add('js');" +
              "window.__revealFallback=setTimeout(function(){" +
              "document.documentElement.classList.add('reveal-fallback')},2500);" +
              "try{var s=JSON.parse(localStorage.getItem('leonida-hq-settings')||'{}');" +
              "var sizes=['small','medium','large'];" +
              "document.documentElement.dataset.textSize=sizes.indexOf(s.textSize)>-1?s.textSize:'medium';" +
              "var dev=window.matchMedia('(prefers-reduced-motion: reduce)').matches;" +
              "document.documentElement.dataset.reduceMotion=(typeof s.reduceMotion==='boolean'?s.reduceMotion:dev)?'true':'false';" +
              "if(localStorage.getItem('leonida-hq-favourite-tools')||localStorage.getItem('leonida-hq-recent-tools')||localStorage.getItem('leonida-hq-saved-guides'))document.documentElement.dataset.personal='true';" +
              "}catch(e){}",
          }}
        />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <PageTransitions />
        <Reveal />
        <PageExtras />
        <SiteSettings />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
