const amenities = [
  { icon: 'fa-fire-alt', title: 'Русская баня', desc: 'На дровах, до 6 человек', price: '5 000 ₽' },
  { icon: 'fa-hot-tub', title: 'Сибирский чан', desc: 'На дровах, 5–6 человек', price: '5 000 ₽' },
  { icon: 'fa-swimming-pool', title: 'Бассейн с подогревом', desc: 'Март–октябрь', price: '5 000 ₽' },
  { icon: 'fa-fire', title: 'Мангальная зона', desc: 'С освещением, мангал, решётка' },
  { icon: 'fa-utensils', title: 'Казан', desc: 'Аренда', price: '1 000 ₽' },
  { icon: 'fa-fire-burner', title: 'Угли и розжиг', price: '500 ₽' },
  { icon: 'fa-wifi', title: 'Wi-Fi', desc: 'Высокоскоростной интернет' },
  { icon: 'fa-tv', title: 'Телевизор', desc: 'Smart TV, стриминг' },
  { icon: 'fa-child', title: 'Батут', desc: 'На территории участка' },
  { icon: 'fa-video', title: 'Видеонаблюдение', desc: 'Безопасность 24/7' },
];

export default function Amenities() {
  return (
    <section className="section" id="amenities">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Удобства</span>
          <h2 className="section-title">Удобства</h2>
          <p className="section-subtitle">Всё для вашего комфорта</p>
        </div>

        <div className="amenities-list">
          {amenities.map((a) => (
            <div className="card-item" key={a.title}>
              <div className="card-item-icon">
                <i className={`fas ${a.icon}`}></i>
              </div>
              <div className="card-item-body">
                <h4>{a.title}</h4>
                {a.desc && <p>{a.desc}</p>}
                {a.price && <span className="price-tag">{a.price}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
