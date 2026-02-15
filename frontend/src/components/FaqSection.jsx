const FaqSection = ({ content }) => (
  <section className="faq" id="contact">
    <div className="section-head">
      <h2>{content.title}</h2>
    </div>
    <div className="faq-list">
      {content.items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  </section>
);

export default FaqSection;
