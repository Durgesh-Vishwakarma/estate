const DeveloperSection = ({ content }) => (
  <section className="developer" id="developer">
    <div className="section-head">
      <h2>{content.title}</h2>
      <p>{content.body}</p>
    </div>
    <div className="stats-grid">
      {content.stats.map((stat) => (
        <div className="stat-pill" key={stat.label}>
          <p className="stat-value">{stat.value}</p>
          <p className="stat-label">{stat.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default DeveloperSection;
