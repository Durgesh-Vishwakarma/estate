const Topbar = ({ brand, menu, cta }) => (
  <header className="topbar">
    <div className="logo-mark">
      <span className="logo-circle" />
      <div>
        <p className="brand-title">{brand}</p>
        <p className="brand-sub">Luxury Residences</p>
      </div>
    </div>
    <nav className="nav-links">
      {menu.map((item) => (
        <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}>
          {item}
        </a>
      ))}
    </nav>
    <a className="cta" href="#contact">
      {cta}
    </a>
  </header>
);

export default Topbar;
