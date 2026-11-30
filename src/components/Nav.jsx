import { useEffect, useState } from 'react'
import { Monogram, ArrowUpRight } from './Icons.jsx'
import { useClock } from './ui.jsx'
import { site } from '../data/site.js'

const links = [
  ['Work', '#work'],
  ['Process', '#process'],
  ['Reviews', '#reviews'],
  ['About', '#about'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const time = useClock(site.timezone)

  // hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 240 && y > last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className={`nav ${hidden && !open ? 'is-hidden' : ''}`}>
        <a href="#top" className="nav-mark" aria-label="Tasnim Jabir — home">
          <Monogram />
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="roll">
              <span data-text={label}>{label}</span>
            </a>
          ))}
        </nav>

        <div className="nav-meta mono">
          <span>Dhaka {time}</span>
        </div>

        <button
          className="nav-burger"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </header>

      <div id="menu" className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {links.map(([label, href], i) => (
            <a key={href} href={href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} style={{ '--i': i }}>
              <span className="mono">0{i + 1}</span>
              {label}
            </a>
          ))}
        </nav>
        <div className="menu-foot mono">
          <a href={site.links.fiverr} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            Fiverr <ArrowUpRight />
          </a>
          <a href={site.links.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            GitHub <ArrowUpRight />
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            LinkedIn <ArrowUpRight />
          </a>
        </div>
      </div>
    </>
  )
}
