// Shared SEO helpers. Every route builds its metadata through
// pageMetadata() so canonical, Open Graph, Twitter, RSS alternate
// and share images can never be silently inherited from the
// homepage or dropped by a child openGraph object (the bug this
// file exists to prevent: child openGraph/twitter objects replace
// the layout ones, including the file-convention share images).
import { site } from "./site.js";

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Neon Vice HQ — unofficial GTA 6 guides and tools, original sunset skyline illustration",
};

export function absoluteUrl(path = "/") {
  const base = site.url.replace(/\/$/, "");
  return path === "/" ? base : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

// Guide/tool dates are stored as "14 December 2026" for display.
// Parse them explicitly so sitemap/feed/schema dates never shift
// with the server timezone the way `new Date(string)` can.
const MONTHS = {
  january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
  july: 6, august: 7, september: 8, october: 9, november: 10, december: 11,
};

export function parseDisplayDate(value) {
  if (!value) return null;
  if (value instanceof Date) return value;
  const match = String(value).trim().match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (match && MONTHS[match[2].toLowerCase()] !== undefined) {
    return new Date(Date.UTC(Number(match[3]), MONTHS[match[2].toLowerCase()], Number(match[1])));
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function isoDate(value) {
  const date = parseDisplayDate(value);
  return date ? date.toISOString().slice(0, 10) : undefined;
}

// title: raw page title (layout template appends " | Neon Vice HQ").
// Pass absoluteTitle: true when the title already carries the brand
// or is long enough that the suffix would force SERP truncation.
// image: share-image path for this route (per-guide/tool/category
// generated images); defaults to the site-wide image.
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  imageAlt,
  absoluteTitle = false,
  noindex = false,
  article = null,
}) {
  const url = absoluteUrl(path);
  const shareTitle = absoluteTitle || title.includes(site.name) ? title : `${title} | ${site.name}`;
  const images = [
    {
      url: image || OG_IMAGE.url,
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      alt: imageAlt || OG_IMAGE.alt,
    },
  ];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      languages: { "en-GB": path, "x-default": path },
      types: { "application/rss+xml": "/feed.xml" },
    },
    robots: noindex
      ? { index: false, follow: true }
      : {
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
      title: shareTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_GB",
      type,
      images,
      ...(article
        ? {
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: article.authors,
            section: article.section,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: images.map((img) => ({ url: img.url, alt: img.alt })),
    },
  };
}

export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}/#organization`,
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon-512.png"),
      width: 512,
      height: 512,
    },
    foundingDate: "2026-12",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "editorial",
      email: site.contactEmail,
      url: absoluteUrl("/contact"),
    },
  };
}

// JSON-LD serialised safely for inline <script>: escape "<" so a
// future title containing "</script>" can never break out.
export function jsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
