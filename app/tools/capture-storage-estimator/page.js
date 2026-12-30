import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import CaptureStorage from "@/components/tools/CaptureStorage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Capture Storage Estimator",
  description: "Capture bitrate, minutes recorded each week and how long you keep clips, turned into gigabytes used and how soon your free space runs out.",
  path: "/tools/capture-storage-estimator",
  image: "/tools/capture-storage-estimator/opengraph-image",
  imageAlt: "Capture Storage Estimator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Capture Storage Estimator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Capture Storage Estimator</h1>
        <ToolActions slug="capture-storage-estimator" name="Capture Storage Estimator" />
        <p>Every great moment deserves a clip. The trouble is the other forty clips from the same evening, quietly eating the space your next game install needs. Capture storage rarely announces itself — it just turns up one day as a failed download.</p>
        <p>This estimator works from your real capture bitrate rather than a made-up preset. Measure one clip, be honest about how much you record, and see what your keep-everything habit actually costs in gigabytes.</p>
        <CaptureStorage />
        <h2>Keeping clips without choking the drive</h2>
        <p>The habit that works is a weekly sort, not a yearly panic. Our <Link href="/guides/screenshots-and-clips-guide">screenshots and clips guide</Link> covers naming and backing up the keepers, while the <Link href="/guides/storage-download-management">storage and download management guide</Link> puts captures in line with installs and patches. If space is genuinely tight, the <Link href="/guides/console-storage-expansion-buying-guide">storage expansion buying guide</Link> helps you judge drives, and the <Link href="/tools/storage-planner">Storage Space Planner</Link> maps the whole drive in one view.</p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>How do I find my capture bitrate?</summary>
            <p>Take a clip you recorded, note its file size in megabytes and its length in seconds, then multiply the size by 8 and divide by the seconds. That gives megabits per second for your settings, which is more trustworthy than any preset table.</p>
          </details>
          <details>
            <summary>Why is this only an estimate?</summary>
            <p>Most capture uses variable bitrate, so a quiet drive and a chaotic firefight produce different file sizes at the same setting. Your average over a few clips is close enough for planning.</p>
          </details>
          <details>
            <summary>Should clips live on the console at all?</summary>
            <p>Keep recent ones handy, but move the keepers somewhere backed up. A drive failure or a console reset should not take your best moments with it.</p>
          </details>
        </div>
        <ToolExtras slug="capture-storage-estimator" name="Capture Storage Estimator" />
      </article>
    </div>
  );
}
