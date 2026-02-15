const ExploreSection = ({ content, images }) => (
  <section className="explore">
    <div className="section-head">
      <h2>{content.title}</h2>
    </div>
    <div className="explore-grid">
      {content.cards.map((item, index) => (
        <div className="explore-card" key={item.title}>
          <div
            className="explore-photo"
            style={{ backgroundImage: `url(${images[index]})` }}
          />
          <div>
            <h4>{item.title}</h4>
            <p>{item.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ExploreSection;
