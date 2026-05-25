'use client'

import { useState } from 'react'
import { useModal } from '@/lib/modal-context'

export default function Modal() {
  const { isOpen, close } = useModal()
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  function handleBackdrop(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) close()
  }

  return (
    <div className={`modal${isOpen ? ' open' : ''}`} onClick={handleBackdrop}>
      <div className="modal-inner">
        <button className="modal-close" onClick={close}>✕</button>
        <h3>Book Your <span className="red">Trial</span></h3>
        <p className="sub">First class on us. We&apos;ll confirm by message within a few hours.</p>
        <form onSubmit={handleSubmit}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="m-name">Full Name</label>
              <input id="m-name" type="text" required placeholder="Your name" />
            </div>
            <div className="field">
              <label htmlFor="m-phone">Phone</label>
              <input id="m-phone" type="tel" required placeholder="+63 …" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="m-email">Email</label>
            <input id="m-email" type="email" required placeholder="you@email.com" />
          </div>
          <div className="field">
            <label htmlFor="m-program">Program of Interest</label>
            <select id="m-program">
              <option>Boxing</option>
              <option>Muay Thai</option>
              <option>Fitness</option>
              <option>Personal Training</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="m-day">Preferred Day</label>
            <select id="m-day">
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
              <option>Friday</option>
              <option>Saturday</option>
              <option>Sunday</option>
            </select>
          </div>
          <button
            type="submit"
            style={{
              width: '100%',
              background: 'var(--red)',
              color: '#fff',
              padding: '18px',
              fontWeight: 700,
              fontSize: '12px',
              letterSpacing: '.24em',
              textTransform: 'uppercase',
            }}
          >
            {submitted ? 'Booked ✓ See you soon' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  )
}
