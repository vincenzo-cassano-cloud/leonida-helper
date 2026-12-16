import { renderOgImage, ogSize } from "@/lib/og-image";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Data Cap Planner for Game Downloads — free Leonida HQ browser tool, original sunset skyline illustration";

// Original share image for this tool, generated at build time.
export default function Image() {
  return renderOgImage({
    kicker: "Free browser tool · Leonida HQ",
    heading: "Data Cap Planner for Game Downloads",
    sub: "Runs in your browser. Nothing you type is sent to us.",
  });
}
