import Link from "next/link";
import ToolExtras from "@/components/ToolExtras";
import ToolActions from "@/components/ToolActions";
import FpsFrameTime from "@/components/tools/FpsFrameTime";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "GTA 6 FPS & Frame Time Calculator",
  description:
    "Convert FPS to frame time in milliseconds, compare it with your display's refresh rate, and see the headroom and frame budgets for 30, 60 and 120 Hz.",
  path: "/tools/fps-frame-time-calculator",
  image: "/tools/fps-frame-time-calculator/opengraph-image",
  imageAlt: "GTA 6 FPS & Frame Time Calculator — free Neon Vice HQ browser tool, original sunset skyline illustration",
});

export default function Page() {
  return (
    <div className="container">
      <article className="article">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/tools">Tools</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">FPS &amp; Frame Time Calculator</span>
        </nav>
        <p className="card-kicker">Free Tool</p>
        <h1>FPS &amp; Frame Time Calculator</h1>
        <ToolActions slug="fps-frame-time-calculator" name="FPS & Frame Time Calculator" />
        <p>
          Frame rate gets all the headlines, but frame time is the number
          your eyes actually feel. FPS counts how many frames arrive in a
          second; frame time measures how long each one takes, in
          milliseconds. They are two views of the same thing — frame time is
          simply 1,000 divided by FPS — yet frame time explains smoothness
          better, because a steady 16.7 ms at 60 FPS feels calm while an
          average of 60 FPS made of 8 ms and 25 ms frames feels like a
          stutter.
        </p>
        <p>
          The other half of the picture is your display. A 60 Hz screen
          refreshes every 16.7 ms and a 120 Hz screen every 8.3 ms, whether
          the game is ready or not. Enter the frame rate your game or
          overlay reports, pick your refresh rate, and the calculator shows
          your frame time, the refresh interval, and how much headroom sits
          between them — positive or otherwise.
        </p>
        <FpsFrameTime />
        <h2>Using the result without overthinking it</h2>
        <p>
          Headroom near zero is fine; wild swings around it are the problem.
          If your frame rate hovers just under your refresh rate, a cap at a
          level the system holds steadily, or variable refresh rate if your
          screen supports it, usually feels better than chasing a higher
          average. Our{" "}
          <Link href="/guides/best-settings-general-guide">
            general settings guide
          </Link>{" "}
          walks through the options that cost the most performance, the{" "}
          <Link href="/guides/tv-picture-calibration-guide">
            TV picture calibration guide
          </Link>{" "}
          covers Game Mode and refresh settings on the display side, and the{" "}
          <Link href="/tools/settings-wizard">Settings Wizard</Link> suggests
          a starting point for your screen.
        </p>
        <h2>Frequently Asked Questions</h2>
        <div className="faq-box">
          <details>
            <summary>Is more FPS than my refresh rate wasted?</summary>
            <p>
              Not entirely. On a fixed-refresh display the extra frames are
              not each shown in full, but a newer frame is more likely to be
              ready when the screen refreshes, so the picture you see is
              slightly fresher. The benefit shrinks quickly once you are
              well past the refresh rate.
            </p>
          </details>
          <details>
            <summary>Why does 60 FPS sometimes feel uneven?</summary>
            <p>
              Because the average hides the spacing. If frames alternate
              between taking 8 ms and 25 ms, the average can still read
              60 FPS while motion judders. Consistent frame times matter as
              much as the headline number.
            </p>
          </details>
          <details>
            <summary>What frame time should I aim for?</summary>
            <p>
              Match your display: about 33.3 ms for 30 Hz, 16.7 ms for
              60 Hz, 8.3 ms for 120 Hz. Hitting the budget steadily beats
              beating it on average and missing it in every busy scene.
            </p>
          </details>
        </div>
        <ToolExtras slug="fps-frame-time-calculator" name="FPS & Frame Time Calculator" />
      </article>
    </div>
  );
}
