import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import DataCapPlanner from "@/components/tools/DataCapPlanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Data Cap Planner for Game Downloads",
  description:
    "Monthly allowance, data already used, download size and update reserve — see whether a big game download fits your cap before you press download.",
  path: "/tools/data-cap-planner",
  image: "/tools/data-cap-planner/opengraph-image",
  imageAlt: "Data Cap Planner for Game Downloads — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Data Cap Planner</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Data Cap Planner</h1>
        <ToolActions slug="data-cap-planner" name="Data Cap Planner" />
        <p>
          On an unlimited connection, a huge download is just a wait. On a
          capped one, it is a budget decision — and guessing wrong can mean
          throttled speeds for the rest of the month or an overage bill nobody
          wanted. This planner does the arithmetic before the progress bar
          starts, while you still have choices: download now, wait for your
          reset date, or pick up a physical copy instead.
        </p>
        <p>
          You need five figures, all in gigabytes: your monthly allowance,
          what you have already used, the download size from the store
          listing, a reserve for updates (patches draw from the same
          allowance), and what the rest of the household needs until reset
          day. Check your provider&apos;s app or bill for the first two rather
          than relying on memory — plans change, and &ldquo;unlimited&rdquo;
          sometimes hides a fair-use threshold.
        </p>
        <DataCapPlanner />
        <h2>Using the result without overthinking it</h2>
        <p>
          If the planner says you are over, believe it and pick a calmer
          route: our{" "}
          <Link href="/guides/download-data-cap-planning">
            download data cap planning guide
          </Link>{" "}
          walks through timing, physical copies and top-ups. If it fits but
          only just, pause other downloads and automatic updates, then check
          usage partway through. Storage matters too — deleting and
          re-downloading a game burns allowance twice, so run the{" "}
          <Link href="/tools/storage-planner">Storage Space Planner</Link>{" "}
          before committing, and the{" "}
          <Link href="/tools/download-estimator">Download Time Estimator</Link>{" "}
          if you also want to know how long the wait will be. Slow as well as
          capped? The{" "}
          <Link href="/guides/slow-download-and-connection-fixes">
            slow download fixes guide
          </Link>{" "}
          separates speed problems from allowance problems.
        </p>
        <ToolExtras slug="data-cap-planner" name="Data Cap Planner" />
      </article>
    </div>
  );
}
