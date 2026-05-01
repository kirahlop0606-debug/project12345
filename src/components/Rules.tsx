const rules = [
  {
    icon: 'fa-clock',
    title: 'Время заезда/выезда',
    desc: 'Заезд: с 16:00 · Выезд: до 12:00',
  },
  {
    icon: 'fa-smoking-ban',
    title: 'Курение',
    desc: 'Запрещено в доме и бане. На улице — в специальных местах.',
    fine: 'Штраф 10 000 ₽',
  },
  {
    icon: 'fa-shoe-prints',
    title: 'Обувь',
    desc: 'Уличная обувь в доме и бане запрещена. Есть тапочки.',
    fine: 'Штраф 10 000 ₽',
  },
  {
    icon: 'fa-volume-mute',
    title: 'Тишина',
    desc: 'Запрещено шуметь вне дома после 22:00. Нарушение — выселение без возврата депозита.',
  },
  {
    icon: 'fa-paw',
    title: 'Питомцы',
    desc: 'Проживание с питомцами запрещено',
  },
  {
    icon: 'fa-shield-alt',
    title: 'Депозит',
    desc: '10 000 ₽ при заселении. Возврат в течение 4 часов при отсутствии повреждений.',
  },
  {
    icon: 'fa-file-contract',
    title: 'Договор',
    desc: 'Заключается при заселении. Иметь при себе паспорт РФ.',
  },
  {
    icon: 'fa-calendar-times',
    title: 'Отмена брони',
    desc: 'Бесплатная отмена или перенос за 7 дней до заезда.',
  },
];

export default function Rules() {
  return (
    <section className="section section-alt" id="rules">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Правила</span>
          <h2 className="section-title">Правила проживания</h2>
          <p className="section-subtitle">Для комфортного отдыха всех гостей</p>
        </div>

        <div className="rules-list">
          {rules.map((r) => (
            <div className="card-item" key={r.title}>
              <div className="card-item-icon">
                <i className={`fas ${r.icon}`}></i>
              </div>
              <div className="card-item-body">
                <h4>{r.title}</h4>
                {r.desc && <p>{r.desc}</p>}
                {r.fine && <span className="price-tag-danger">{r.fine}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
