const OverviewSection = ({ content, image }) => (
  <section className="overview" id="overview">
    <div className="overview-grid">
      <div className="overview-visual">
        <div className="overview-circle large" />
        <div className="overview-circle small" />
        <div
          className="overview-photo main"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div
          className="overview-photo mini left"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div
          className="overview-photo mini right"
          style={{ backgroundImage: `url(${image})` }}
        />
      </div>
      <div className="overview-copy">
        <h2>{content.title}</h2>
        <p>{content.body}</p>
        <button type="button" className="pill">
          {content.cta}
        </button>
      </div>
    </div>
  </section>
);

export default OverviewSection;
