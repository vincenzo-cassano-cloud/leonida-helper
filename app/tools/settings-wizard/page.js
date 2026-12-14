import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import SettingsWizard from "@/components/tools/SettingsWizard";

export const metadata = {
  title: "Settings Wizard - TV and Console Settings Advice",
  description:
    "Choose your platform, screen, preference and room lighting for general settings guidance. No invented performance claims.",
  alternates: { canonical: "/tools/settings-wizard" },
    openGraph: {
      title: "Settings Wizard - TV and Console Settings Advice",
      description: "Choose your platform, screen, preference and room lighting for general settings guidance. No invented performance claims.",
      type: "website",
      siteName: "Leonida HQ",
      url: "/tools/settings-wizard",
    },
    twitter: { card: "summary_large_image", title: "Settings Wizard - TV and Console Settings Advice", description: "Choose your platform, screen, preference and room lighting for general settings guidance. No invented performance claims." },
};

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Settings Wizard</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Settings Wizard</h1>
        <p>
          The best settings differ for every player, because TVs, rooms and
          eyes all differ. This wizard asks four things: your platform, your
          screen, your preference and your room lighting. It then gives
          general starting advice. We make no exact frame-rate or resolution
          claims, because real performance depends on platform and patches.
        </p>
        <p>
          The first step is always the TV or monitor itself: turn on Game
          Mode, switch motion smoothing off, and set brightness for your room.
          Then adjust camera sensitivity and subtitles in the game for your
          own comfort. Small changes, tested properly, beat copying someone
          else&apos;s numbers.
        </p>
        <SettingsWizard />
        <h2>Look after your eyes</h2>
        <p>
          Take a break every hour, drink water and look into the distance. A
          very bright screen in a dark room tires eyes quickly, so keep some
          light in the room and lower brightness if headaches appear. Detailed
          guidance is in our{" "}
          <Link href="/guides/best-settings-general-guide">
            Best Settings guide
          </Link>
          .
        </p>
        <ToolExtras slug="settings-wizard" name="Settings Wizard" />
      </article>
    </div>
  );
}
