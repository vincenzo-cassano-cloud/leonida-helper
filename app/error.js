"use client";

import Link from "next/link";

export default function ErrorPage({ reset }) {
  return (
    <div className="container">
      <section className="hero">
        <span className="hero-badge">Something went wrong</span>
        <h1>
          A Bump in the <span className="gradient-text">Road</span>
        </h1>
        <p className="lead">
          This page hit an unexpected error. Try again, or return to the home
          page and continue from there.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={() => reset()}>
            Try Again
          </button>
          <Link className="btn btn-ghost" href="/">
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  );
}
