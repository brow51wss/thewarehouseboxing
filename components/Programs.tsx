import Image from 'next/image'
import PhotoPlaceholder from './PhotoPlaceholder'

const programs = [
  {
    num: '/ 01',
    title: 'Boxing',
    desc: 'Footwork, head movement, combinations and conditioning. Build the fundamentals that hold up in any sparring round.',
    image: '/program-boxing.png',
  },
  {
    num: '/ 02',
    title: 'Muay Thai',
    desc: 'The art of eight limbs. Elbows, knees, clinch and kicks — traditional technique trained in a modern format.',
    image: '/program-muaythai.png',
  },
  {
    num: '/ 03',
    title: 'Fitness',
    desc: 'High-intensity conditioning with bag work, strength circuits, and core. Built for fat loss and full-body power.',
    image: '/program-fitness.png',
  },
  {
    num: '/ 04',
    title: 'Personal Training',
    desc: 'One-on-one coaching tailored to your goal — weight loss, technique refinement, or competition prep.',
    image: '/program-personal.png',
  },
]

export default function Programs() {
  return (
    <section id="programs">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: '18px' }}>/ Programs</div>
            <h2 className="sec-title h-display">Our <span className="red">Programs</span></h2>
          </div>
          <p className="sub">
            Four ways to train. Mix them up, focus in, or start with whichever calls to you —
            every member moves at their own pace.
          </p>
        </div>
        <div className="programs-grid">
          {programs.map((p) => (
            <div className="program" key={p.num}>
              {'image' in p ? (
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'center' }}
                />
              ) : (
                <PhotoPlaceholder label={p.label} corners={['tl', 'br']} />
              )}
              <div className="gradient" />
              <div className="body">
                <div className="num">{p.num}</div>
                <h3>{p.title}</h3>
                <p className="desc">{p.desc}</p>
                <span className="more">Learn More</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
