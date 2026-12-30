import { renderOgImage, ogSize } from "@/lib/og-image";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Download Time Estimator for Games — free Neon Vice HQ browser tool, original sunset skyline illustration";

// Original share image for this tool, generated at build time.
export default function Image() {
  return renderOgImage({
    kicker: "Free browser tool · Neon Vice HQ",
    heading: "Download Time Estimator for Games",
    sub: "Runs in your browser. Nothing you type is sent to us.",
  });
}
