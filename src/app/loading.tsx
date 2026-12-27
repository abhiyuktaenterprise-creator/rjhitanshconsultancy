export default function Loading() {
  return (
    <section className="section section--light" aria-busy="true" aria-label="Loading page content">
      <div className="container">
        <div className="skeleton skeleton--eyebrow" />
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--lead" />
        <div className="grid-3" style={{ marginTop: 32 }}>
          <div className="skeleton skeleton--card" />
          <div className="skeleton skeleton--card" />
          <div className="skeleton skeleton--card" />
        </div>
      </div>
    </section>
  );
}
