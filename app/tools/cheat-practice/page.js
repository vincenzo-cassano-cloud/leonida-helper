import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import CheatPractice from "@/components/tools/CheatPractice";

export const metadata = {
  title: "Cheat Practice Tool - Button Sequence Practice",
  description:
    "Build your own button sequence and practise it against the timer. No cheat codes are listed here, only practice.",
  alternates: { canonical: "/tools/cheat-practice" },
    openGraph: {
      title: "Cheat Practice Tool - Button Sequence Practice",
      description: "Build your own button sequence and practise it against the timer. No cheat codes are listed here, only practice.",
      type: "website",
      siteName: "Leonida HQ",
      url: "/tools/cheat-practice",
    },
    twitter: { card: "summary_large_image", title: "Cheat Practice Tool - Button Sequence Practice", description: "Build your own button sequence and practise it against the timer. No cheat codes are listed here, only practice." },
};

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Cheat Practice</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Cheat Practice Tool</h1>
        <p>
          <strong>Important: no cheat codes are listed on this page.</strong>{" "}
          We do not publish invented codes, because a wrong code only wastes
          your time. If you use official single-player codes, take them only
          from trusted, dated sources, and stay away from online cheating or
          mod menus, which can get accounts banned.
        </p>
        <p>
          This tool is purely for practice. You build your own sequence, then
          practise pressing it in the right order against the timer, which
          remembers your best time. Fast, accurate button sequences are a
          skill that helps in every action game, whether the moment is a code
          entry or a split-second reaction in a hard mission.
        </p>
        <CheatPractice />
        <h2>How to practise well</h2>
        <p>
          Start with a short sequence, learn accuracy first, then build
          speed. When you make a mistake, reset calmly; frustration makes
          fingers slower, not faster. Ten minutes a day shows clear
          improvement within a few days. For general control improvement, read
          our{" "}
          <Link href="/guides/controls-beginner-tips">
            Controls Beginner Tips guide
          </Link>
          .
        </p>
        <ToolExtras slug="cheat-practice" name="Cheat Practice Tool" />
      </article>
    </div>
  );
}
