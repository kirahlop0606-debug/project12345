export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-label">О нас</span>
          <h2 className="section-title">О проекте</h2>
          <p className="section-subtitle">Загородный отдых в Горном Щите</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>Glamphouse — это пространство для спокойного отдыха, праздников в небольшой компании, выездных практик на открытом воздухе и романтических встреч.</p>
            <p>Новый дом 90 кв.м со вторым светом более 4 метров, большой террасой 30 кв.м и просторным участком 10 соток с закрытым по периметру забором. Территория под видеонаблюдением.</p>
            <p>На территории — мангальная зона с освещением, веранда, бассейн с подогревом, русская баня на дровах, сибирский банный чан, батут и многое другое.</p>
            <p><strong>Адрес:</strong> г. Екатеринбург, Полевской тракт, 22/155В</p>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-num">90 м²</div>
              <div className="stat-label">Площадь дома</div>
              <div className="stat-desc">+ терраса 30 м² и участок 10 соток</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">до 6</div>
              <div className="stat-label">Гостей</div>
              <div className="stat-desc">2 спальни, гостиная, кухня</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">3 в 1</div>
              <div className="stat-label">Баня, чан, бассейн</div>
              <div className="stat-desc">Всё на одном участке</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
