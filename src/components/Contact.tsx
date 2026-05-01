export default function Contact() {
  return (
    <section className="section section-alt" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Контакты</span>
          <h2 className="section-title">Контакты</h2>
          <p className="section-subtitle">Свяжитесь с нами для бронирования</p>
        </div>

        <div className="contact-top">
          <div className="contact-info">
            <div className="contact-item">
              <i className="fas fa-phone"></i>
              <div>
                <h3>Телефон</h3>
                <a href="tel:+79956751231">+7 (995) 675-12-31</a>
              </div>
            </div>
            <div className="contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <h3>Адрес</h3>
                <p>г. Екатеринбург, Полевской тракт, 22/155В</p>
              </div>
            </div>
            <div className="contact-item">
              <i className="fas fa-clock"></i>
              <div>
                <h3>Заезд / Выезд</h3>
                <p>Заезд: 16:00 · Выезд: до 12:00</p>
              </div>
            </div>
            <div className="contact-item">
              <i className="fas fa-shield-alt"></i>
              <div>
                <h3>Депозит</h3>
                <p>10 000 ₽ (возврат в течение 4 часов)</p>
              </div>
            </div>
          </div>

          <div className="contact-messengers">
            <h3>Написать нам</h3>
            <div className="messenger-buttons">
              <a
                href="https://wa.me/79956751231"
                className="messenger-btn whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-whatsapp"></i>
                <span>WhatsApp</span>
              </a>
              <a
                href="https://t.me/+79956751231"
                className="messenger-btn telegram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-telegram"></i>
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="contact-map">
          <iframe
            src="https://yandex.ru/map-widget/v1/?um=constructor%3A3dc1f00e7d75b2f5e87000e579e8a58a459d862a97e1e0f19f6b5778ebf3a2bb&source=constructor"
            width="100%"
            height="100%"
            frameBorder="0"
            title="Карта"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
