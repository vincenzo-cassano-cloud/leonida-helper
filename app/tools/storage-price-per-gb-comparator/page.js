import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import StoragePricePerGb from "@/components/tools/StoragePricePerGb";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Storage Price-per-GB Comparator",
  description:
    "Enter price and capacity for two or three drives to compare price per gigabyte and per terabyte, spot the best value, and see the percentage gap.",
  path: "/tools/storage-price-per-gb-comparator",
  image: "/tools/storage-price-per-gb-comparator/opengraph-image",
  imageAlt: "Storage Price-per-GB Comparator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Storage Price-per-GB Comparator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Storage Price-per-GB Comparator</h1>
        <ToolActions slug="storage-price-per-gb-comparator" name="Storage Price-per-GB Comparator" />
        <p>
          Storage pricing is designed to be hard to eyeball. One drive is
          cheaper but half the size, another looks like a bargain until you
          notice the capacity, and the biggest box on the shelf isn&apos;t
          always the best value. Price per gigabyte cuts through all of
          that: it&apos;s the one number that lets a 500 GB drive and a
          2 TB drive be compared honestly.
        </p>
        <p>
          Enter the price and capacity for two drives — three if
          you&apos;re deciding between a trio — keeping every price in the
          same currency. The example numbers in the boxes are placeholders,
          not real prices, so swap in the ones from the listings
          you&apos;re actually looking at. You&apos;ll get the cost per
          gigabyte and per terabyte for each, which drive wins, and how
          much more the others charge for the same space.
        </p>
        <StoragePricePerGb />
        <h2>Using the result like a grown-up</h2>
        <p>
          Best value per gigabyte isn&apos;t the whole story, because a
          drive also has to be fast enough for the job and big enough for
          your library. The{" "}
          <Link href="/tools/storage-planner">Storage Planner</Link> helps
          you work out how much room your games actually need before you
          buy any of it. Once the drive is in, our guide to{" "}
          <Link href="/guides/storage-download-management">
            storage and download management
          </Link>{" "}
          keeps it from filling up with forgotten installs. And if
          you&apos;re buying second-hand to save money, run through the{" "}
          <Link href="/guides/used-console-buying-checklist">
            used console buying checklist
          </Link>{" "}
          first — a cheap drive with a hard life behind it is no bargain.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Why does 1 TB count as 1,000 GB here?</summary>
            <p>
              Because that&apos;s how drives are marketed and labelled on
              the box. Your console or computer may report slightly less
              usable space, but since every drive is measured the same
              way, the comparison stays fair.
            </p>
          </details>
          <details>
            <summary>Is the cheapest price per GB always the right buy?</summary>
            <p>
              Not always. Speed matters for the drive games run from,
              warranty length matters if it dies, and a huge cheap drive
              you&apos;ll never fill is money parked in empty space. Use
              price per GB to shortlist, then choose on the rest.
            </p>
          </details>
          <details>
            <summary>What if the drives are in different currencies?</summary>
            <p>
              Convert them to one currency first, including any delivery
              or import costs you&apos;d genuinely pay. Comparing a price
              in one currency against another without converting produces
              a confident answer that happens to be wrong.
            </p>
          </details>
        </div>
        <ToolExtras slug="storage-price-per-gb-comparator" name="Storage Price-per-GB Comparator" />
      </article>
    </div>
  );
}
