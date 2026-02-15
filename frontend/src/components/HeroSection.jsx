const HeroSection = ({ content, image }) => (
  <section className="hero" id="home">
    <div className="hero-grid">
      <div className="hero-visual">
        <div
          className="hero-building"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="hero-badge">Smart 1 & 2 BHK</div>
      </div>
      <div className="hero-copy">
        <span className="tag">{content.kicker}</span>
        <h1>{content.title}</h1>
        <p className="hero-subtitle">{content.subtitle}</p>
        <div className="hero-price">
          <div>
            <p className="price-label">{content.priceLeftLabel}</p>
            <p className="price-old">@ 74.99 Lacs</p>
            <p className="price-value">{content.priceLeft}</p>
            <p className="price-note">onwards</p>
          </div>
          <div>
            <p className="price-label">{content.priceRightLabel}</p>
            <p className="price-old">@ 1.05 CR</p>
            <p className="price-value">{content.priceRight}</p>
            <p className="price-note">onwards</p>
          </div>
        </div>
        <p className="hero-location">{content.location}</p>
      </div>
    </div>
  </section>
);

export default HeroSection;
