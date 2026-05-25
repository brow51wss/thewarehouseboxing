const cards = [
  {
    title: 'Experienced Coaches',
    desc: 'Decades of combined fight and coaching experience in one room.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    title: 'Authentic Training',
    desc: 'No watered-down classes — proper technique from day one.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
      </svg>
    ),
  },
  {
    title: 'Safe & Supportive',
    desc: 'An environment that builds confidence — not egos.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" />
      </svg>
    ),
  },
  {
    title: 'Discipline That Builds Life',
    desc: 'The habits you build in here change everything out there.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
]

const stats = [
  { n: '100+', l: 'Active Members' },
  { n: '5+', l: 'Expert Coaches' },
  { n: '10+', l: 'Classes Weekly' },
  { n: '1000+', l: 'Lives Changed' },
]

export default function WhyUs() {
  return (
    <section id="why-us">
      <div className="container">
        <h2 className="why-banner h-display">
          <span className="dim">Train.</span> <span className="red">Improve.</span> Transform.
        </h2>
        <div className="why-grid">
          {cards.map((c) => (
            <div className="why-card" key={c.title}>
              <div className="ico">{c.icon}</div>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.l}>
              <div className="n">{s.n}</div>
              <div className="l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
