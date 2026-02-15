const UpdatesSection = ({ content, images }) => (
  <section className="updates">
    <div className="section-head">
      <h2>{content.title}</h2>
    </div>
    <div className="updates-grid">
      {content.cards.map((card, index) => (
        <div className="update-card" key={card.title}>
          <div
            className="update-photo"
            style={{ backgroundImage: `url(${images[index]})` }}
          />
          <div className="update-meta">
            <p>{card.title}</p>
            <span>{card.status}</span>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default UpdatesSection;
