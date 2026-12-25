export function SectionSkeleton({ dark = false }) {
  return (
    <section
      className={`gr-section ${dark ? "gr-section--ink" : "gr-section--paper"}`}
      aria-busy="true"
      aria-label="Loading section"
    >
      <div className="gr-container gr-skeleton-section">
        <div className="gr-skeleton-col-lead">
          <div className={`gr-skeleton gr-skeleton-title ${dark ? "gr-skeleton--dark" : ""}`} />
          <div className={`gr-skeleton gr-skeleton-line ${dark ? "gr-skeleton--dark" : ""}`} />
          <div className={`gr-skeleton gr-skeleton-line gr-skeleton-line--short ${dark ? "gr-skeleton--dark" : ""}`} />
        </div>
        <div className="gr-skeleton-col-grid">
          <div className={`gr-skeleton gr-skeleton-block ${dark ? "gr-skeleton--dark" : ""}`} />
          <div className={`gr-skeleton gr-skeleton-block ${dark ? "gr-skeleton--dark" : ""}`} />
        </div>
      </div>
    </section>
  );
}
