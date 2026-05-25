export default function Pillars() {
  return (
    <section className="pillars" id="why">
      <div className="container">
        <div className="pillars-head">
          <div className="eyebrow" style={{ marginBottom: '14px' }}>— Why The Warehouse —</div>
          <h2 className="h-display">
            Built in the Warehouse. <span className="red">Built for Warriors.</span>
          </h2>
        </div>
        <div className="pillars-grid">
          <div className="pillar">
            <div className="num">/ 01</div>
            <div className="ico">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <h3>Expert Coaches</h3>
            <p>Train with experienced coaches who care about your technique, your pace, and your progress.</p>
          </div>
          <div className="pillar">
            <div className="num">/ 02</div>
            <div className="ico">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
              </svg>
            </div>
            <h3>All Levels Welcome</h3>
            <p>From zero experience to seasoned fighter — every program scales to where you are right now.</p>
          </div>
          <div className="pillar">
            <div className="num">/ 03</div>
            <div className="ico">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="9" cy="8" r="3" /><circle cx="17" cy="10" r="2.5" />
                <path d="M3 20c0-3 2.5-5 6-5s6 2 6 5" />
                <path d="M14 19c0-2 2-3.5 4.5-3.5s3.5 1.5 3.5 3.5" />
              </svg>
            </div>
            <h3>Strong Community</h3>
            <p>You&apos;ll never train alone. A tight-knit team that shows up early, stays late, and lifts each other up.</p>
          </div>
          <div className="pillar">
            <div className="num">/ 04</div>
            <div className="ico">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 21V8l7-5 7 5v13" />
                <path d="M9 21v-8h6v8" />
              </svg>
            </div>
            <h3>Real Results</h3>
            <p>Fitness, confidence, self-defense — measurable progress that follows you out of the gym.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
