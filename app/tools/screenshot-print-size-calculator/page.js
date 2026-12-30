import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import ScreenshotPrintSize from "@/components/tools/ScreenshotPrintSize";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Screenshot Print Size Calculator",
  description: "Image pixels and the print width you fancy, turned into effective sharpness and the largest poster size your capture can honestly handle.",
  path: "/tools/screenshot-print-size-calculator",
  image: "/tools/screenshot-print-size-calculator/opengraph-image",
  imageAlt: "Screenshot Print Size Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Screenshot Print Size Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Screenshot Print Size Calculator</h1>
        <ToolActions slug="screenshot-print-size-calculator" name="Screenshot Print Size Calculator" />
        <p>A favourite capture can make a genuinely good poster, but only up to a size. Push past what the pixels support and the image turns soft exactly where you wanted it crisp.</p>
        <p>Enter your image width and height in pixels, the print width you fancy in centimetres, and a target sharpness in DPI. The calculator works out the print height that keeps the image's shape, the effective sharpness at your chosen width, and the largest print that hits your target. It uses your numbers only.</p>
        <ScreenshotPrintSize />
        <h2>From capture to wall</h2>
        <p>Our <Link href="/guides/printing-game-screenshots-guide">printing game screenshots guide</Link> covers paper, finish and framing, and the <Link href="/guides/photo-mode-composition-basics">photo mode composition basics</Link> help you capture a frame worth printing. Keep originals safe with the <Link href="/guides/screenshots-and-clips-guide">screenshots and clips guide</Link> — a compressed copy prints like one.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>What DPI should I aim for?</summary>
            <p>Around 150 DPI looks fine for posters viewed at arm's length or across a room. Aim near 300 for small prints people inspect up close.</p>
          </details>
          <details>
            <summary>Where do I find my image size in pixels?</summary>
            <p>Check the file properties or details of the original capture on your console, phone or computer. Use the original file, not a copy sent through a messaging app.</p>
          </details>
          <details>
            <summary>Can I print bigger than the calculator suggests?</summary>
            <p>You can, and across a room it may still look fine. The further people stand, the more softness they forgive. A small test print settles it cheaply.</p>
          </details>
        </div>
        <ToolExtras slug="screenshot-print-size-calculator" name="Screenshot Print Size Calculator" />
      </article>
    </div>
  );
}
