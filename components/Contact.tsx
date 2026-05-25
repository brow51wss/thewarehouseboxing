'use client'

import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div>
            <div className="eyebrow" style={{ marginBottom: '18px' }}>/ Get in Touch</div>
            <h2 className="h-display">
              Step Into the <span className="red">Warehouse.</span>
            </h2>
            <p className="lede">
              Have a question, want to book a private session, or ready to start training? Reach
              out — we typically respond within a few hours.
            </p>
            <div className="contact-list">
              <div className="contact-item">
                <div className="ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 22s-8-7-8-13a8 8 0 0 1 16 0c0 6-8 13-8 13z" />
                    <circle cx="12" cy="9" r="3" />
                  </svg>
                </div>
                <div>
                  <div className="lbl">Visit Us</div>
                  <div className="val">Address coming soon</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7a2 2 0 0 1 1.72 2.03z" />
                  </svg>
                </div>
                <div>
                  <div className="lbl">Call Us</div>
                  <div className="val">+63 · contact for number</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </div>
                <div>
                  <div className="lbl">Message Us</div>
                  <div className="val">FB Messenger</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="2" y="4" width="20" height="16" rx="1" />
                    <path d="m22 6-10 7L2 6" />
                  </svg>
                </div>
                <div>
                  <div className="lbl">Email Us</div>
                  <div className="val">hello@thewarehousegym.ph</div>
                </div>
              </div>
            </div>
            <div className="social">
              <a href="#" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" />
                </svg>
              </a>
              <a href="#" aria-label="TikTok">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.5 6.5a5.5 5.5 0 0 1-4-1.7V15a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V2h3a5.5 5.5 0 0 0 4 4.5z" />
                </svg>
              </a>
              <a href="#" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 1 12a31 31 0 0 0 0 4.5 3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4A3 3 0 0 0 23 16.5 31 31 0 0 0 23 12a31 31 0 0 0 0-4.5zM10 15V9l5 3-5 3z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <form className="form" onSubmit={handleSubmit}>
              <h3>Send a Message</h3>
              <p className="form-sub">Or book a trial directly — we&apos;ll reply with a slot.</p>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="c-fname">First Name</label>
                  <input id="c-fname" type="text" placeholder="Your name" required />
                </div>
                <div className="field">
                  <label htmlFor="c-lname">Last Name</label>
                  <input id="c-lname" type="text" placeholder="Surname" />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" type="email" placeholder="you@email.com" required />
                </div>
                <div className="field">
                  <label htmlFor="c-phone">Phone</label>
                  <input id="c-phone" type="tel" placeholder="+63 …" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="c-interest">Interest</label>
                <select id="c-interest">
                  <option>Book a trial class</option>
                  <option>Boxing program</option>
                  <option>Muay Thai program</option>
                  <option>Fitness conditioning</option>
                  <option>Personal training</option>
                  <option>General question</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="c-msg">Message</label>
                <textarea id="c-msg" rows={3} placeholder="Tell us a bit about your goals…" />
              </div>
              <button type="submit">
                {submitted ? 'Message Sent ✓' : 'Send Inquiry'}
              </button>
            </form>
          </div>
        </div>
        <div className="map">
          <div className="ph">
            <div className="lbl">embed / google-maps.iframe</div>
          </div>
          <svg viewBox="0 0 600 200" preserveAspectRatio="none">
            <g stroke="#ffffff" fill="none" strokeWidth="1">
              <path d="M0 60 L600 80" /><path d="M0 130 L600 110" />
              <path d="M120 0 L140 200" /><path d="M380 0 L360 200" /><path d="M520 0 L500 200" />
              <path d="M0 30 L600 30" strokeDasharray="4 4" />
              <path d="M0 170 L600 170" strokeDasharray="4 4" />
            </g>
          </svg>
          <div className="pulse" />
          <div className="pin">
            <div className="pin-dot" />
            <div className="pin-inner" />
            <div className="pin-tip" />
          </div>
        </div>
      </div>
    </section>
  )
}
