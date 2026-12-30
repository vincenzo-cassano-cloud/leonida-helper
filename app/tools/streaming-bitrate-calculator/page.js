import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import StreamingBitrate from "@/components/tools/StreamingBitrate";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Streaming Bitrate Calculator",
  description:
    "Pick a stream resolution, frame rate and content type for a sensible starting bitrate range, the upload speed to allow for and data per hour.",
  path: "/tools/streaming-bitrate-calculator",
  image: "/tools/streaming-bitrate-calculator/opengraph-image",
  imageAlt: "Streaming Bitrate Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Streaming Bitrate Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Streaming Bitrate Calculator</h1>
        <ToolActions slug="streaming-bitrate-calculator" name="Streaming Bitrate Calculator" />
        <p>
          Bitrate is where stream quality and your upload speed collide.
          Set it too low and fast scenes dissolve into blocks; set it too
          high for your connection and the stream stutters, drops frames,
          or annoys everyone else in the house. The right number depends
          on resolution, frame rate and how much is actually moving on
          screen — a calm menu screen needs a fraction of what a
          high-speed chase does.
        </p>
        <p>
          Pick your resolution, frame rate and content type, and we'll
          suggest a starting bitrate range, the upload speed worth having
          behind it once headroom is included, and how many gigabytes an
          hour of streaming will move. These are common starting-point
          estimates, not platform guarantees — every service sets its own
          caps, so check yours before going live.
        </p>
        <StreamingBitrate />
        <h2>Using the result on stream night</h2>
        <p>
          If your broadband has a monthly cap, run the hourly figure
          through the{" "}
          <Link href="/tools/data-cap-planner">Data Cap Planner</Link>{" "}
          before committing to long sessions. Setting the whole rig up
          from scratch? The{" "}
          <Link href="/guides/streaming-and-recording-setup-guide">
            streaming and recording setup guide
          </Link>{" "}
          covers capture, audio and scenes. And if your upload is the weak
          link, the{" "}
          <Link href="/guides/wired-vs-wifi-download-setup">
            wired versus Wi-Fi guide
          </Link>{" "}
          explains why a cable so often fixes what settings can't.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Why is there a range instead of one number?</summary>
            <p>
              Because encoders and content vary. A newer encoder squeezes
              more quality from the same bitrate, and a detailed, fast
              scene needs more than a simple one. Start in the middle,
              record a busy minute locally, and watch it back before
              adjusting.
            </p>
          </details>
          <details>
            <summary>My upload speed is below the range. What now?</summary>
            <p>
              Drop a resolution step or halve the frame rate before
              forcing a bitrate your connection can't sustain. A clean,
              stable 720p stream beats a 1080p one that buffers — viewers
              forgive softness far sooner than stutter.
            </p>
          </details>
          <details>
            <summary>Does 60 fps need double the bitrate of 30 fps?</summary>
            <p>
              Not quite. Consecutive frames look alike, so the encoder
              reuses a lot; roughly half as much again is a common rule of
              thumb, which is what this calculator applies. Fast content
              still benefits from the top of the range.
            </p>
          </details>
        </div>
        <ToolExtras slug="streaming-bitrate-calculator" name="Streaming Bitrate Calculator" />
      </article>
    </div>
  );
}
