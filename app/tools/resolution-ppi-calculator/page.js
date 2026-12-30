import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import ResolutionPpi from "@/components/tools/ResolutionPpi";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resolution & PPI Calculator",
  description:
    "Compare one or two screens by diagonal size and pixel resolution to see pixels per inch, pixel pitch and which display is sharper at your desk.",
  path: "/tools/resolution-ppi-calculator",
  image: "/tools/resolution-ppi-calculator/opengraph-image",
  imageAlt: "Resolution & PPI Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Resolution &amp; PPI Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Resolution &amp; PPI Calculator</h1>
        <ToolActions slug="resolution-ppi-calculator" name="Resolution & PPI Calculator" />
        <p>
          A bigger screen isn't automatically a sharper one. Spread 1080p
          across a large panel and each pixel grows; squeeze 4K into a
          modest monitor and everything turns pin-sharp. Pixels per inch —
          PPI — is the number that captures that trade-off, and it's the
          quickest way to sanity-check whether an "upgrade" actually looks
          crisper or just larger.
        </p>
        <p>
          Enter the diagonal size from the box and the resolution from the
          spec sheet, and we'll work out the PPI and pixel pitch. Add a
          second screen if you're choosing between two — say a 27-inch
          1440p monitor against a 32-inch 4K one — and we'll tell you
          plainly which is sharper and by how much.
        </p>
        <ResolutionPpi />
        <h2>Using the result when you shop</h2>
        <p>
          PPI is only one side of the decision; physical size is the
          other, and the{" "}
          <Link href="/tools/screen-size-comparison-calculator">
            Screen Size Comparison Calculator
          </Link>{" "}
          puts candidate screens side by side. Torn between a desk monitor
          and the living-room TV altogether? Our{" "}
          <Link href="/guides/monitor-vs-tv-for-console-gaming">
            monitor versus TV guide
          </Link>{" "}
          weighs that up. Once the screen is home, the{" "}
          <Link href="/guides/best-settings-general-guide">
            general best-settings guide
          </Link>{" "}
          helps you get the picture itself dialled in.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>What PPI should I aim for at a desk?</summary>
            <p>
              Around 90–110 PPI looks crisp at a typical arm's-length
              distance, which is why 27-inch 1440p is such a popular
              pairing. Higher PPI still helps text, but the returns fade
              and you may need display scaling so menus don't shrink to
              postage stamps.
            </p>
          </details>
          <details>
            <summary>Why does my big 4K TV have a lower PPI than my monitor?</summary>
            <p>
              Because the same pixels are spread over far more inches.
              That's fine — you sit much farther from a TV, so your eyes
              can't pick out individual pixels anyway. PPI only means
              something alongside viewing distance.
            </p>
          </details>
          <details>
            <summary>What is pixel pitch, and should I care?</summary>
            <p>
              It's the distance from the centre of one pixel to the next,
              in millimetres — PPI turned upside down, roughly. Smaller
              pitch means finer detail. You don't need both numbers; we
              show pitch because some spec sheets quote it instead of PPI.
            </p>
          </details>
        </div>
        <ToolExtras slug="resolution-ppi-calculator" name="Resolution & PPI Calculator" />
      </article>
    </div>
  );
}
