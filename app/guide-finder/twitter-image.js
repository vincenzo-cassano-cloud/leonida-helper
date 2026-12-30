import { renderOgImage, ogSize } from "@/lib/og-image";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "GTA 6 Guide Finder Quiz — five questions, three guides picked for you, original sunset skyline illustration";

// Original share image for the Guide Finder, generated at build time.
export default function Image() {
  return renderOgImage({
    kicker: "Guide Finder · Neon Vice HQ",
    heading: "Which GTA 6 Guide Should You Read First?",
    sub: "Five quick questions. Three guides and one tool, picked for you.",
  });
}
