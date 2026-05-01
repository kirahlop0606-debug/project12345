import { useEffect, useRef, useState } from 'react';

const LOGO_URL = 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1775771929/%D0%BB%D0%BE%D0%B3%D0%BE_u14urt.jpg';

interface HeaderProps {
  isDark: boolean;
  onThemeToggle: () => void;
}

export default function Header({ isDark, onThemeToggle }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.pageYOffset > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? 'hidden' : '';
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { href: '#about', label: 'О проекте' },
    { href: '#house', label: 'Дом' },
    { href: '#amenities', label: 'Удобства' },
    { href: '#rules', label: 'Правила' },
    { href: '#gallery', label: 'Галерея' },
    { href: '#contact', label: 'Контакты' },
  ];

  return (
    <>
      <header
        ref={headerRef}
        style={{ boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.35)' : 'none' }}
      >
        <div className="container">
          <div className="header-content">
            <a href="#" className="logo" onClick={scrollToTop}>
              <img src={LOGO_URL} alt="Glamphouse Logo" className="logo-img" />
              <span>Glamphouse</span>
            </a>

            <nav className="nav-desktop">
              {navLinks.map(link => (
                <a key={link.href} href={link.href}>{link.label}</a>
              ))}
            </nav>

            <button className="theme-toggle" onClick={onThemeToggle} aria-label="Переключить тему">
              <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>

            <button
              className={`burger ${menuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label="Меню"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`mobile-menu-overlay ${menuOpen ? 'active' : ''}`}
        onClick={closeMenu}
      />

      {/* Mobile Menu */}
      <nav className={`mobile-menu ${menuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-header">
          <img src={LOGO_URL} alt="Glamphouse Logo" className="mobile-menu-logo" />
          <span className="mobile-menu-title">Glamphouse</span>
        </div>

        <div className="mobile-menu-links">
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
        </div>

        <div className="mobile-menu-footer">
          <p className="mobile-menu-subtitle">Отдых начинается здесь...</p>
          <div className="mobile-menu-social">
            <a href="https://wa.me/79956751231" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i className="fab fa-whatsapp"></i>
            </a>
            <a href="https://t.me/+79956751231" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <i className="fab fa-telegram"></i>
            </a>
          </div>
          <a href="tel:+79956751231" className="mobile-menu-btn">Забронировать</a>
        </div>
      </nav>
    </>
  );
}
