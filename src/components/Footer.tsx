const LOGO_URL = 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1775771929/%D0%BB%D0%BE%D0%B3%D0%BE_u14urt.jpg';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <img src={LOGO_URL} alt="Glamphouse Logo" className="logo-img" />
            <span>Glamphouse</span>
          </div>
          <p>&copy; 2026 Glamphouse. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
