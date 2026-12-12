import Logo from "@/components/Logo";

export default function Loading() {
  return (
    <div className="container">
      <section className="section" aria-live="polite" style={{ textAlign: "center" }}>
        <div className="splash-ring" aria-hidden="true">
          <Logo size={84} className="splash-logo" />
        </div>
        <p className="muted">Loading Leonida HQ...</p>
        <div className="splash-bar" aria-hidden="true">
          <span className="splash-bar-fill" />
        </div>
      </section>
    </div>
  );
}
