const FloorPlansSection = ({ content, image, video }) => (
  <section className="floor-plans" id="floor-plans">
    <div className="floor-grid">
      <div
        className="floor-visual"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="floor-info">
        <h2>{content.title}</h2>
        <div className="floor-tabs">
          {content.tabs.map((tab, index) => (
            <span
              className={index === 0 ? "floor-tab active" : "floor-tab"}
              key={tab}
            >
              {tab}
            </span>
          ))}
        </div>
        <p>{content.details}</p>
        <button type="button" className="pill">
          {content.cta}
        </button>
      </div>
    </div>
    <div className="video-panel" style={{ backgroundImage: `url(${video})` }}>
      <div className="video-play">Play</div>
    </div>
  </section>
);

export default FloorPlansSection;
