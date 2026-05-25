import PhotoPlaceholder from './PhotoPlaceholder'
import ModalTrigger from './ModalTrigger'

export default function Trial() {
  return (
    <section className="trial" id="trial">
      <PhotoPlaceholder label="cta / wrapped-fists.jpg" corners={['tl', 'br']} />
      <div className="container trial-inner">
        <div className="eyebrow" style={{ marginBottom: '20px' }}>— Ready to start? —</div>
        <h2 className="h-display">
          Ready to Get Started?<br />
          <span className="red">Book Your Trial Today.</span>
        </h2>
        <p>
          Your first class is on the house. No commitment, no pressure — just show up and find
          out what training in the Warehouse feels like.
        </p>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <ModalTrigger className="btn btn-red">
            Book a Trial <span className="arrow" />
          </ModalTrigger>
          <a href="#contact" className="btn btn-ghost">Talk to a Coach</a>
        </div>
      </div>
    </section>
  )
}
