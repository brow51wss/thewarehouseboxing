const testimonials = [
  {
    quote: 'I came in to lose weight. I left with a stronger body and a sharper mind. The coaches actually care — that\'s rare.',
    initials: 'MR',
    name: 'Marco R.',
    role: 'Member · 2 yrs',
  },
  {
    quote: 'Walked in with zero experience. Within a month I was sparring and loving every round. The community here is everything.',
    initials: 'JL',
    name: 'Jamie L.',
    role: 'Member · 8 mo',
  },
  {
    quote: 'Authentic Muay Thai, real coaches, no ego at the door. The Warehouse is my second home now.',
    initials: 'AS',
    name: 'Alex S.',
    role: 'Member · 3 yrs',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: '18px' }}>/ Testimonials</div>
            <h2 className="sec-title h-display">
              What Our <span className="red">Fighters</span> Say
            </h2>
          </div>
          <p className="sub">
            Real members. Real stories. The community is what brings them in. The training is
            what keeps them.
          </p>
        </div>
        <div className="testi-grid">
          {testimonials.map((t) => (
            <div className="testi" key={t.name}>
              <div className="quotemark">&quot;</div>
              <div className="stars">★★★★★</div>
              <blockquote>{t.quote}</blockquote>
              <div className="who">
                <div className="avatar">{t.initials}</div>
                <div>
                  <div className="who-name">{t.name}</div>
                  <div className="who-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
