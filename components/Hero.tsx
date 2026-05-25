import Image from 'next/image'
import ModalTrigger from './ModalTrigger'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-photo">
        <Image
          src="/hero-desktop.png"
          alt="Boxer training at The Warehouse"
          fill
          priority
          className="hero-img-desktop"
          style={{ objectFit: 'cover', objectPosition: 'right center' }}
        />
        <Image
          src="/hero-mobile.png"
          alt="Boxer training at The Warehouse"
          fill
          priority
          className="hero-img-mobile"
          style={{ objectFit: 'cover', objectPosition: 'left top', transform: 'scaleX(-1)' }}
        />
      </div>
      <div className="hero-inner">
        <div>
          <div className="hero-eyebrow">
            <span className="bar" />
            <span className="eyebrow">Boxing · Muay Thai · Fitness</span>
          </div>
          <h1 className="h-display">
            Train Hard.<br />
            <span className="red">Fight Strong.</span><br />
            Live Better.
          </h1>
          <p className="lede">
            Boxing and Muay Thai training for all levels — beginners welcome. Build discipline,
            sharpen self-defense, and become the strongest version of yourself.
          </p>
          <div className="actions">
            <ModalTrigger className="btn btn-red">
              Book a Trial <span className="arrow" />
            </ModalTrigger>
            <a href="#programs" className="btn btn-ghost">Explore Programs</a>
          </div>
        </div>
        <div className="hero-side">
          <div className="hero-tag">
            <div className="icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
              </svg>
            </div>
            <div>
              <h4>Authentic Training</h4>
              <p>Real coaches. Real technique. No gimmicks.</p>
            </div>
          </div>
          <div className="hero-tag">
            <div className="icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="9" cy="8" r="3" /><circle cx="17" cy="10" r="2.5" />
                <path d="M3 20c0-3 2.5-5 6-5s6 2 6 5" />
                <path d="M14 19c0-2 2-3.5 4.5-3.5s3.5 1.5 3.5 3.5" />
              </svg>
            </div>
            <div>
              <h4>Built for Community</h4>
              <p>A team that pushes you on every round.</p>
            </div>
          </div>
          <div className="hero-tag">
            <div className="icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 12h4l2-7 4 14 2-7h6" />
              </svg>
            </div>
            <div>
              <h4>All Levels Welcome</h4>
              <p>Zero experience required. Start day one.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll">
        <span className="line" /><span>Scroll</span>
      </div>
      <div className="hero-stats">
        <div>
          <div className="num">100<span className="red">+</span></div>
          <div className="lbl">Members</div>
        </div>
        <div>
          <div className="num">5<span className="red">+</span></div>
          <div className="lbl">Coaches</div>
        </div>
        <div>
          <div className="num">10<span className="red">+</span></div>
          <div className="lbl">Classes / wk</div>
        </div>
      </div>
    </section>
  )
}
