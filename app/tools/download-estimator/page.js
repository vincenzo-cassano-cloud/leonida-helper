import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import DownloadEstimator from "@/components/tools/DownloadEstimator";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Download Time Estimator for Games",
  description:
    "Enter a download size in GB and your speed in Mbps to estimate how long a game download will take and what time it will finish.",
  path: "/tools/download-estimator",
  image: "/tools/download-estimator/opengraph-image",
  imageAlt: "Download Time Estimator for Games — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Download Estimator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Download Time Estimator</h1>
        <ToolActions slug="download-estimator" name="Download Time Estimator" />
        <p>
          Nothing spoils a planned gaming evening like discovering that a
          download or update needs three more hours. Knowing the wait in
          advance lets you start the download early, let it run while you do
          something else, or decide that tonight is a better night for a
          game that is already installed. It is especially useful before a
          launch day, a big update or a first install on a new console.
        </p>
        <p>
          Enter the download size in gigabytes (GB) exactly as shown on your
          console or store page, and your connection speed in megabits per
          second (Mbps) from a speed test or your internet plan. The
          estimator converts the size into megabits, divides by your speed,
          and shows the estimated duration plus the clock time it would
          finish if you started now.
        </p>
        <DownloadEstimator />
        <h2>Get closer to the estimate</h2>
        <p>
          Real speeds vary, so treat the result as a best case. A wired
          connection is usually steadier than Wi-Fi, pausing other large
          downloads in the house helps, and downloads often slow down when
          many people are grabbing the same update at once. Remember the
          difference between Mbps and MB/s: if your speed is shown in
          megabytes per second, multiply it by eight before entering it
          here. For more help with space, updates and installs, read our{" "}
          <Link href="/guides/storage-download-management">
            storage and download management guide
          </Link>
          .
        </p>
        <ToolExtras slug="download-estimator" name="Download Time Estimator" />
      </article>
    </div>
  );
}
