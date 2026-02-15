const FooterSection = ({ content }) => (
  <footer className="footer">
    <div>
      <p>{content.note}</p>
    </div>
    <div className="footer-meta">
      <p>{content.address}</p>
      <p>{content.phone}</p>
      <p>{content.email}</p>
    </div>
    <a className="admin-link" href="#/admin">
      Admin Panel
    </a>
  </footer>
);

export default FooterSection;
