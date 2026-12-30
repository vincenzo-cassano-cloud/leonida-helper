import { getGuide } from "@/lib/guides";
import { renderOgImage, ogSize } from "@/lib/og-image";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Neon Vice HQ guide share image with original sunset skyline illustration";

// One original share image per guide, generated at build time
// from the guide's own title and category.
export default async function Image({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  return renderOgImage({
    kicker: guide ? `${guide.category} guide · Neon Vice HQ` : "Neon Vice HQ",
    heading: guide ? guide.title : "Neon Vice HQ",
    sub: "Unofficial GTA 6 guides and free browser tools, written clearly.",
  });
}
