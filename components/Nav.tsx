'use client'

import { useEffect, useRef, useState } from 'react'
import ModalTrigger from './ModalTrigger'

const NAV_ITEMS = [
  { href: '#about',    label: 'About',    ids: ['about'] },
  { href: '#programs', label: 'Programs', ids: ['programs'] },
  { href: '#schedule', label: 'Schedule', ids: ['schedule'] },
  { href: '#why',      label: 'Why Us',   ids: ['why', 'why-us'] },
  { href: '#contact',  label: 'Contact',  ids: ['contact', 'testimonials', 'trial'] },
]

const ALL_SECTION_IDS = ['top', 'why', 'programs', 'about', 'why-us', 'schedule', 'trial', 'testimonials', 'contact']

export default function Nav() {
  const [scrolled, setScrolled]           = useState(false)
  const [menuOpen, setMenuOpen]           = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const lockedRef  = useRef(false)
  const timerRef   = useRef<ReturnType<typeof setTimeout> | null>(null)

  function handleNavClick(primaryId: string) {
    setActiveSection(primaryId)
    lockedRef.current = true
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => { lockedRef.current = false }, 900)
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 30)
      if (lockedRef.current) return

      let current = ''
      for (const id of ALL_SECTION_IDS) {
        const el = document.getElementById(id)
        if (el && el.offsetTop - 140 <= y) current = id
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark"><span>W</span></span>
            <span className="brand-name">The Warehouse<small>BOXING · MUAY THAI</small></span>
          </a>
          <nav className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={item.ids.includes(activeSection) ? 'active' : ''}
                onClick={() => handleNavClick(item.ids[0])}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ModalTrigger className="nav-cta">Book a Trial</ModalTrigger>
          <button className="nav-burger" aria-label="Menu" onClick={() => setMenuOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <div className="menu-top">
          <a href="#top" className="brand" onClick={closeMenu}>
            <span className="brand-mark"><span>W</span></span>
            <span className="brand-name">The Warehouse<small>BOXING · MUAY THAI</small></span>
          </a>
          <button className="menu-close" onClick={closeMenu}>✕</button>
        </div>
        <nav>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => { handleNavClick(item.ids[0]); closeMenu() }}
            >
              {item.label}
            </a>
          ))}
          <a href="#trial" onClick={closeMenu} style={{ color: 'var(--red)' }}>
            Book a Trial →
          </a>
        </nav>
      </div>

      <div className="mobile-cta">
        <ModalTrigger>Book a Trial</ModalTrigger>
      </div>
    </>
  )
}
