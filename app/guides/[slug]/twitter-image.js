import { getGuide } from "@/lib/guides";
import { renderOgImage, ogSize } from "@/lib/og-image";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Leonida HQ guide share image with original sunset skyline illustration";

// One original share image per guide, generated at build time
// from the guide's own title and category.
export default async function Image({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  return renderOgImage({
    kicker: guide ? `${guide.category} guide · Leonida HQ` : "Leonida HQ",
    heading: guide ? guide.title : "Leonida HQ",
    sub: "Unofficial GTA 6 guides and free browser tools, written clearly.",
  });
}
