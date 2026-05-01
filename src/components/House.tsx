const features = [
  { icon: 'fa-users', title: 'До 6 гостей', desc: 'Максимальная вместимость дома' },
  { icon: 'fa-hot-tub', title: 'Сибирский чан', desc: 'На дровах, вместимость 5–6 человек' },
  { icon: 'fa-fire-alt', title: 'Русская баня', desc: 'Отдельно стоящая баня на дровах' },
  { icon: 'fa-swimming-pool', title: 'Бассейн', desc: 'С подогревом (март–октябрь)' },
];

export default function House() {
  return (
    <section className="section section-alt" id="house">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Дом</span>
          <h2 className="section-title">Дом</h2>
          <p className="section-subtitle">Новый дом 90 кв.м для отдыха до 6 человек</p>
        </div>

        <div className="house-info-block">
          <div className="house-main-info">
            <h3>Glamphouse</h3>
            <p>2 спальни, гостиная, кухня, терраса 30 кв.м. Участок 10 соток с баней, чаном, бассейном.</p>
          </div>

          <div className="house-features-list">
            {features.map((f) => (
              <div className="card-item" key={f.title}>
                <div className="card-item-icon">
                  <i className={`fas ${f.icon}`}></i>
                </div>
                <div className="card-item-body">
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
