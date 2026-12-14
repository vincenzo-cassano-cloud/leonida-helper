import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import StoragePlanner from "@/components/tools/StoragePlanner";

export const metadata = {
  title: "Storage Space Planner - Will This Install Fit?",
  description:
    "Enter your console drive size, used space and the install size to check whether a big game fits, how much room remains, and whether your reserve for updates stays safe.",
  alternates: { canonical: "/tools/storage-planner" },
    openGraph: {
      title: "Storage Space Planner - Will This Install Fit?",
      description: "Enter your console drive size, used space and the install size to check whether a big game fits, how much room remains, and whether your reserve for updates stays safe.",
      type: "website",
      siteName: "Leonida HQ",
      url: "/tools/storage-planner",
    },
    twitter: { card: "summary_large_image", title: "Storage Space Planner - Will This Install Fit?", description: "Enter your console drive size, used space and the install size to check whether a big game fits, how much room remains, and whether your reserve for updates stays safe." },
};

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
