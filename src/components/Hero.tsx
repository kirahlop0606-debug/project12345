import { useEffect, useState } from 'react';

interface HeroProps {
  onBookingOpen: () => void;
}

export default function Hero({ onBookingOpen }: HeroProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.pageYOffset > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-eyebrow">Горный Щит · Екатеринбург</span>
        <h1 className="hero-title-big">Отдых начинается здесь</h1>
        <p className="hero-description">
          Новый дом 90 кв.м. Русская баня на дровах, сибирский чан, бассейн с подогревом — для компании до 6 человек.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={onBookingOpen}>
            Забронировать
          </button>
          <a href="tel:+79956751231" className="btn btn-secondary">Позвонить</a>
        </div>
      </div>

      <div
        className="scroll-indicator"
        style={{ opacity: scrolled ? 0 : 1 }}
      >
        <span>Смотреть</span>
        <i className="fas fa-chevron-down"></i>
      </div>
    </section>
  );
}
