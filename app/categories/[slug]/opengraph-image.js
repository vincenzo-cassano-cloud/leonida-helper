import { categoryBySlug } from "@/lib/categories";
import { renderOgImage, ogSize } from "@/lib/og-image";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Leonida HQ category share image with original sunset skyline illustration";

// One original share image per category hub, generated at build.
export default async function Image({ params }) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  return renderOgImage({
    kicker: "Guide category · Leonida HQ",
    heading: cat ? `GTA 6 ${cat.heading}` : "Leonida HQ",
    sub: cat ? cat.tagline : "Unofficial GTA 6 guides and free browser tools.",
  });
}
