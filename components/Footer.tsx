export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot-top">
          <div className="foot-brand">
            <a href="#top" className="brand">
              <span className="brand-mark"><span>W</span></span>
              <span className="brand-name">The Warehouse<small>BOXING · MUAY THAI</small></span>
            </a>
            <p>
              Strong. Authentic. Disciplined. Community-driven. Built for all levels. More than a
              gym — it&apos;s a lifestyle.
            </p>
          </div>
          <div className="foot-col">
            <h5>Explore</h5>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#programs">Programs</a></li>
              <li><a href="#schedule">Schedule</a></li>
              <li><a href="#why-us">Why Us</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h5>Programs</h5>
            <ul>
              <li><a href="#programs">Boxing</a></li>
              <li><a href="#programs">Muay Thai</a></li>
              <li><a href="#programs">Fitness</a></li>
              <li><a href="#programs">Personal Training</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h5>Hours</h5>
            <ul>
              <li><a>Mon–Fri · 6 AM – 9 PM</a></li>
              <li><a>Sat · 7 AM – 6 PM</a></li>
              <li><a>Sun · 8 AM – 2 PM</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <div>© 2026 The Warehouse Gym</div>
          <div>Built for Warriors · MNL</div>
        </div>
      </div>
    </footer>
  )
}
