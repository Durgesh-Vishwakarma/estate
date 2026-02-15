const AmenitiesSection = ({ content, image }) => (
  <section className="amenities" id="amenities">
    <div className="section-head">
      <h2>{content.title}</h2>
      <p>{content.subtitle}</p>
    </div>
    <div className="amenities-grid">
      <div
        className="amenities-visual"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="amenities-cards">
        {content.items.map((item) => (
          <div className="amenity-card" key={item.title}>
            <div className="amenity-icon" />
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AmenitiesSection;
