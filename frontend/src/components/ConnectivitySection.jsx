const ConnectivitySection = ({ content }) => (
  <section className="connectivity" id="connectivity">
    <div className="section-head">
      <h2>{content.title}</h2>
    </div>
    <div className="connectivity-grid">
      {content.items.map((item) => (
        <div className="chip" key={item}>
          {item}
        </div>
      ))}
    </div>
  </section>
);

export default ConnectivitySection;
