import { site } from "@/lib/site";

export default function manifest() {
  return {
    id: "/",
    name: `${site.name} — Unofficial GTA 6 Guides & Tools`,
    short_name: site.name,
    description: site.description,
    lang: "en-GB",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#070a1c",
    theme_color: "#070a1c",
    categories: ["games", "education", "utilities"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
    shortcuts: [
      { name: "All Guides", url: "/guides" },
      { name: "Free Tools", url: "/tools" },
      { name: "Search", url: "/search" },
    ],
  };
}
