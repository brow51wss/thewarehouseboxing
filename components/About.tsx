import Image from 'next/image'
import ModalTrigger from './ModalTrigger'

const values = [
  { v: 'Discipline', l: '/ 01' },
  { v: 'Focus', l: '/ 02' },
  { v: 'Respect', l: '/ 03' },
  { v: 'Consistency', l: '/ 04' },
  { v: 'Community', l: '/ 05' },
  { v: 'Victory', l: '/ 06' },
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-photo">
            <Image
              src="/about-gym.png"
              alt="The Warehouse gym interior"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
            <div className="quote">
              More than a gym. It&apos;s a lifestyle.{' '}
              <small>— The Warehouse</small>
            </div>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: '18px' }}>/ About Us</div>
            <h2 className="h-display">
              More Than a Gym. <span className="red">We Build People.</span>
            </h2>
            <p>
              The Warehouse Boxing and Muay Thai Gym is a community-driven gym that empowers
              individuals through authentic training, discipline, and respect. Whether you&apos;re
              here to get fit, learn self-defense, or compete — we&apos;re here to help you become
              the strongest version of yourself.
            </p>
            <p>
              From your first wrap to your hundredth round — every member matters. We&apos;re not
              a chain. We&apos;re a team.
            </p>
            <div className="values">
              {values.map((val) => (
                <div className="val" key={val.l}>
                  <div className="v">{val.v}</div>
                  <div className="l">{val.l}</div>
                </div>
              ))}
            </div>
            <ModalTrigger className="btn btn-red">
              Join Us <span className="arrow" />
            </ModalTrigger>
          </div>
        </div>
      </div>
    </section>
  )
}
