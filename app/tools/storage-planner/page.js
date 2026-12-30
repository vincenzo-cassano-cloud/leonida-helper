import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import StoragePlanner from "@/components/tools/StoragePlanner";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Console Storage Space Planner",
  description:
    "Enter drive size, used space and install size to check whether a big game fits, how much room remains, and whether your update reserve is safe.",
  path: "/tools/storage-planner",
  image: "/tools/storage-planner/opengraph-image",
  imageAlt: "Console Storage Space Planner — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Storage Planner</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Storage Space Planner</h1>
        <ToolActions slug="storage-planner" name="Storage Space Planner" />
        <p>
          Few things are more annoying than starting a huge install and
          discovering, an hour later, that the drive never had room for it.
          Big modern games, their updates and your other titles all compete
          for the same space, and the numbers are not always obvious from the
          store page. A two-minute check before you download saves a failed
          install and a frustrated evening.
        </p>
        <p>
          Open your console storage settings and note the total drive size and
          how much space is already used, both in gigabytes (GB). Then enter
          the install size shown on the store or disc case, and choose a
          reserve: spare free space you want to keep for future updates,
          saves and clips. The planner tells you whether the install fits,
          how much room would remain, and whether your reserve survives.
        </p>
        <StoragePlanner />
        <h2>How much reserve should you keep?</h2>
        <p>
          There is no single correct number, but keeping some free space is
          wise. Update downloads can temporarily need more room than the
          update itself, screenshots and video clips quietly accumulate, and
          a nearly full drive leaves no flexibility when the next big game
          arrives. Many players keep 30 to 80 GB spare, depending on drive
          size and habits. If the planner says you are short, deleting a
          finished game you can re-download later is usually the fastest fix;
          your saves are separate from the game install. For the full
          routine, read our{" "}
          <Link href="/guides/storage-download-management">
            storage and download management guide
          </Link>
          , and pair this planner with the{" "}
          <Link href="/tools/download-estimator">Download Time Estimator</Link>{" "}
          to plan both space and time before a big install.
        </p>
        <ToolExtras slug="storage-planner" name="Storage Space Planner" />
      </article>
    </div>
  );
}
