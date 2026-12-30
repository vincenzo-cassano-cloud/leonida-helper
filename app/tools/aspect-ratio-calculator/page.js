import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import AspectRatio from "@/components/tools/AspectRatio";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Aspect Ratio Calculator",
  description:
    "Enter a width and height in pixels to get the simplified aspect ratio, decimal ratio, nearest common ratio, megapixels and a matching scaled height.",
  path: "/tools/aspect-ratio-calculator",
  image: "/tools/aspect-ratio-calculator/opengraph-image",
  imageAlt: "Aspect Ratio Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Aspect Ratio Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Aspect Ratio Calculator</h1>
        <ToolActions slug="aspect-ratio-calculator" name="Aspect Ratio Calculator" />
        <p>
          Aspect ratio is just the shape of a rectangle, written as width
          against height. A 1,920 × 1,080 screenshot and a 1,280 × 720 clip
          look like different sizes, but they're the same shape — 16:9 —
          which is why one scales into the other without anything looking
          stretched. Trouble starts when the shapes don't match: that's
          when you get black bars, cropped edges, or people who look
          oddly wide.
        </p>
        <p>
          Type in any width and height in pixels and we'll simplify the
          ratio down, show it as a decimal, name the nearest common shape
          and count the megapixels. There's also a target width box for
          the everyday job — you know how wide the thumbnail, banner or
          clip needs to be, and you want the height that keeps the shape
          honest.
        </p>
        <AspectRatio />
        <h2>Using the result without stretching anything</h2>
        <p>
          If you're comparing actual screens rather than pictures, the{" "}
          <Link href="/tools/screen-size-comparison-calculator">
            Screen Size Comparison Calculator
          </Link>{" "}
          shows how different sizes and shapes sit next to each other.
          Bars or a picture that doesn't fill your TV? The{" "}
          <Link href="/guides/tv-picture-calibration-guide">
            TV picture calibration guide
          </Link>{" "}
          covers the settings that usually cause it. And for captures you
          plan to share, our{" "}
          <Link href="/guides/screenshots-and-clips-guide">
            screenshots and clips guide
          </Link>{" "}
          walks through getting them looking right first time.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>What's the difference between 16:9 and 1.78:1?</summary>
            <p>
              Nothing but notation. 16 divided by 9 is 1.777…, so 16:9 and
              roughly 1.78:1 describe the same shape. The whole-number
              version is easier to say; the decimal is handy when you're
              comparing shapes that don't simplify neatly.
            </p>
          </details>
          <details>
            <summary>My ratio simplified to something huge. Is that wrong?</summary>
            <p>
              Probably not — an odd crop, like a screenshot trimmed by a
              few pixels, genuinely has an ungainly ratio. That's what the
              nearest common ratio is for: if you're within a fraction of
              a percent of 16:9, treat it as 16:9 and crop or pad the
              stray pixels.
            </p>
          </details>
          <details>
            <summary>How do I resize without distorting the picture?</summary>
            <p>
              Keep the ratio fixed. Pick the new width, let the height
              follow from the ratio — the target width box above does
              exactly that — and round to whole pixels. If an editor lets
              you drag corners freely, look for a "lock aspect ratio"
              option and turn it on.
            </p>
          </details>
        </div>
        <ToolExtras slug="aspect-ratio-calculator" name="Aspect Ratio Calculator" />
      </article>
    </div>
  );
}
