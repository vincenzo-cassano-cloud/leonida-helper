import Link from "next/link";
import { site, disclaimerShort } from "@/lib/site";
import { guides } from "@/lib/guides";
import { tools } from "@/lib/tools";

export const metadata = {
  title: "About Leonida Helper",
  description:
    "What Leonida Helper is, who it helps, how its original guides and tools are made, and its unofficial status.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">About</span>
        </nav>
        <h1>About {site.name}</h1>
        <p>
          {site.name} is an unofficial fan guide for Grand Theft Auto VI,
          built for beginners and completion-minded players who want clear
          help without hype. The site currently offers {guides.length}{" "}
          original guides and {tools.length} free tools, covering getting
          started, buying decisions, settings, money planning, 100%
          completion, collectibles planning, trophies, patch awareness and
          online safety.
        </p>
        <h2>How our content is made</h2>
        <p>
          Every guide on this site is original writing. We do not copy text,
          layouts, branding or images from other websites, and we do not use
          Rockstar artwork, logos or screenshots. Where a fact is verified,
          such as the 19 November 2026 launch on PS5 and Xbox Series X|S, we
          state it plainly. Where something is only reported, we say so. Where
          we cannot verify a detail, such as a specific mission, cheat code,
          location or vehicle statistic, we do not invent it.
        </p>
        <p>
          Each guide shows an updated date. Games change after launch through
          patches, including a reported update on 8 December 2026, so dates
          matter. When a major patch changes the advice, we recheck the
          affected guides and refresh their dates rather than leaving outdated
          tricks online.
        </p>
        <h2>What we will never do</h2>
        <p>
          We do not offer game downloads, APKs, account sales, online cheating
          tools or pirated content. No official PC release date has been
          announced, so any download claiming otherwise is fake, and our
          safety guides explain how to spot those scams. Our tools are
          planning aids that run in your browser; they do not connect to the
          game or collect your data.
        </p>
        <h2>Unofficial status</h2>
        <p>{disclaimerShort}</p>
        <p>
          Questions, corrections or suggestions are welcome through the{" "}
          <Link href="/contact">Contact page</Link>. If you spot an error,
          telling us helps every reader who comes after you.
        </p>
      </article>
    </div>
  );
}
