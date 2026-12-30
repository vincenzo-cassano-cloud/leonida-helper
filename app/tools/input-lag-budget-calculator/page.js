import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import InputLagBudget from "@/components/tools/InputLagBudget";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Input Lag Budget Calculator",
  description:
    "Add display lag, controller delay and network ping at your frame rate to estimate total input lag, frames of delay, and the biggest contributor.",
  path: "/tools/input-lag-budget-calculator",
  image: "/tools/input-lag-budget-calculator/opengraph-image",
  imageAlt: "Input Lag Budget Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Input Lag Budget Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>Input Lag Budget Calculator</h1>
        <ToolActions slug="input-lag-budget-calculator" name="Input Lag Budget Calculator" />
        <p>
          &quot;It feels laggy&quot; is a complaint with at least three
          possible culprits, and they don&apos;t all deserve equal blame.
          Your display might be polishing the picture for a few extra
          milliseconds, the controller connection might be dawdling, or
          the network might be taking the scenic route to the server.
          Adding the pieces up into one budget shows which link in the
          chain is actually worth fixing.
        </p>
        <p>
          Enter your best estimates: display lag in milliseconds,
          controller delay, and ping if you play online — leave ping blank
          for offline play. Pick your frame rate and you&apos;ll get the
          total delay, what that means in frames, and which contributor
          dominates. Be clear-eyed about the inputs, though: these are
          estimates you supply, not measurements we take, and a budget
          built on flattering guesses will flatter you back.
        </p>
        <InputLagBudget />
        <h2>Using the result to fix the right thing</h2>
        <p>
          Start with whatever the calculator names as the biggest
          contributor, because that&apos;s where a single change buys the
          most. If it&apos;s the display, our{" "}
          <Link href="/guides/tv-game-mode-and-input-lag-guide">
            TV game mode and input lag guide
          </Link>{" "}
          walks through the settings that matter and the ones that
          don&apos;t. Curious how frame rate itself changes the feel? The{" "}
          <Link href="/tools/fps-frame-time-calculator">
            FPS &amp; Frame Time Calculator
          </Link>{" "}
          breaks down what each frame rate costs you in milliseconds. And
          if the delay turns out not to be lag at all, the{" "}
          <Link href="/guides/controller-drift-and-deadzone-guide">
            controller drift and deadzone guide
          </Link>{" "}
          covers the settings that often get mistaken for it.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Where do I find my display lag figure?</summary>
            <p>
              Review measurements are more trustworthy than the box, and
              the figure that matters is the one in game mode at the
              resolution and refresh rate you play at. If you can&apos;t
              find a measured number, a rough estimate still works for
              comparing the parts of your budget against each other.
            </p>
          </details>
          <details>
            <summary>Why does ping overstate online delay?</summary>
            <p>
              Ping is a round trip — there and back — and modern games
              predict movement locally so controls respond before the
              server confirms anything. Counting the full ping gives you a
              rough ceiling rather than the delay you actually feel, which
              is why the result flags it.
            </p>
          </details>
          <details>
            <summary>Does a higher frame rate reduce input lag?</summary>
            <p>
              It reduces the frame-time part of the chain: at 120 fps a
              new frame arrives every 8.3 ms instead of every 16.7 ms at
              60, so your input waits less time to be shown. It
              doesn&apos;t fix a slow display or a poor connection, which
              is exactly what the budget view makes obvious.
            </p>
          </details>
        </div>
        <ToolExtras slug="input-lag-budget-calculator" name="Input Lag Budget Calculator" />
      </article>
    </div>
  );
}
