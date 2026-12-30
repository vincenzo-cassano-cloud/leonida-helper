import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import ProjectorThrow from "@/components/tools/ProjectorThrow";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projector Throw Distance Calculator",
  description: "Screen diagonal, throw ratio range and the depth your room really has, turned into the lens distance range that fills your wall — before you drill.",
  path: "/tools/projector-throw-distance-calculator",
  image: "/tools/projector-throw-distance-calculator/opengraph-image",
  imageAlt: "Projector Throw Distance Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Projector Throw Distance Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Projector Throw Distance Calculator</h1>
        <ToolActions slug="projector-throw-distance-calculator" name="Projector Throw Distance Calculator" />
        <p>Projector disappointment usually starts with a tape measure that never happened. The picture overflows the wall, or shrinks to TV size from the only shelf available, because throw ratio was checked after buying instead of before.</p>
        <p>This calculator works from your numbers: the 16:9 screen diagonal you want, the throw ratio range from the spec sheet, and the wall-to-lens distance your room actually offers. It gives the screen width and height, the lens distance range that fills it, and a plain verdict on whether your room fits.</p>
        <ProjectorThrow />
        <h2>Setting up the big picture</h2>
        <p>Our <Link href="/guides/projector-gaming-setup-guide">projector gaming setup guide</Link> covers the rest of the job — light control, game mode, audio and heat — while the <Link href="/tools/viewing-distance-calculator">Viewing Distance Calculator</Link> helps you sit where the picture fills your view comfortably. If the room cannot give a projector what it needs, the <Link href="/guides/monitor-vs-tv-for-console-gaming">monitor vs TV guide</Link> compares the honest alternatives, and our <Link href="/guides/room-lighting-and-screen-glare-guide">room lighting guide</Link> helps you darken the space you have.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Where do I find the throw ratio?</summary>
            <p>On the projector spec sheet or product page, usually listed as a range such as 1.2:1 to 1.6:1. Enter the two numbers without the :1 part. A fixed-lens model lists one number; enter it twice.</p>
          </details>
          <details>
            <summary>What does throw ratio actually mean?</summary>
            <p>It is the lens distance divided by the screen width. A ratio of 1.5 means the projector sits one and a half screen-widths from the wall to fill that screen.</p>
          </details>
          <details>
            <summary>My room is slightly outside the range. Now what?</summary>
            <p>Adjust the diagonal first — a slightly smaller or larger picture often brings the room back inside the zoom range. Heavy keystone correction is the last resort, since it softens the image.</p>
          </details>
        </div>
        <ToolExtras slug="projector-throw-distance-calculator" name="Projector Throw Distance Calculator" />
      </article>
    </div>
  );
}
