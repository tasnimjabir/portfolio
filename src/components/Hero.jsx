import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Star, Spark, FiverrMark, Diamond, GradCap } from './Icons.jsx'
import { Magnetic, asset } from './ui.jsx'
import { site } from '../data/site.js'

const HeroScene = lazy(() => import('./HeroScene.jsx'))

export default function Hero() {
  // let the text paint first, then pull in three.js
  const [load3d, setLoad3d] = useState(false)
  useEffect(() => {
    const go = () => setLoad3d(true)
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(go, { timeout: 900 })
      return () => cancelIdleCallback(id)
    }
    const t = setTimeout(go, 250)
    return () => clearTimeout(t)
  }, [])

  // perspective tilt of the portrait on mouse move
  const photo = useRef(null)
  const tilt = (e) => {
    const el = photo.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`)
    el.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -16}deg`)
  }
  const untilt = () => {
    photo.current?.style.setProperty('--rx', '0deg')
    photo.current?.style.setProperty('--ry', '0deg')
  }

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero-stage" aria-hidden="true">
        <div className="hero-fallback" />
        {load3d && (
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        )}
      </div>

      <div className="hero-top" />

      <div className="hero-main">
      <div className="hero-copy">
        <p className="hero-line load-in" style={{ '--d': '320ms' }}>
          I design interfaces with the <em>depth</em> of a 3D artist.
        </p>
        <p className="hero-sub load-in" style={{ '--d': '420ms' }}>
          Clear flows, crafted visuals and motion that makes products feel alive —
          from the first wireframe to the final render.
        </p>
        <div className="hero-cta load-in" style={{ '--d': '520ms' }}>
          <Magnetic>
            <a href="#work" className="btn btn-ink">
              <span>See the work</span>
              <ArrowDown />
            </a>
          </Magnetic>
          <a href="#contact" className="link-arrow">
            Get in touch <ArrowUpRight />
          </a>
        </div>
        <div className="hero-facts load-in" style={{ '--d': '620ms' }}>
          <a href={site.links.fiverr} target="_blank" rel="noreferrer" className="fact-cell fact-fiverr">
            <FiverrMark />
            <span className="fact-text">
              <span className="fact-rating">
                <span className="rating-stack">
                  <span className="rating-row">
                    {site.fiverr.rating}
                    <span className="mono fact-label">Rating</span>
                  </span>
                  <span className="stars" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} />
                    ))}
                  </span>
                </span>
              </span>
              <span className="mono fact-level">
                {site.fiverr.level}
                <span className="level-gems" aria-hidden="true">
                  <Diamond className="on" />
                  <Diamond />
                  <Diamond />
                </span>
              </span>
            </span>
          </a>
          <div className="fact-cell fact-study">
            <GradCap className="fact-icon" />
            <span className="fact-text">
              <span className="mono fact-label">Studying</span>
              <span className="fact-value">
                CSE at {site.education.school}
              </span>
            </span>
          </div>
        </div>
      </div>

      <figure
        className="hero-portrait load-in"
        style={{ '--d': '380ms' }}
        data-orb-anchor
        onPointerMove={tilt}
        onPointerLeave={untilt}
      >
        <span className="hero-photo" ref={photo}>
          <svg className="hero-wire" viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M1 499V200A199 199 0 0 1 399 200V499Z" />
            <path pathLength="1" d="M1 499L399 1M399 499L1 1" />
            <path pathLength="1" d="M133 0V500M267 0V500M0 167H400M0 333H400" />
            <circle pathLength="1" cx="200" cy="215" r="92" />
          </svg>
          <span className="hero-wire-label mono" aria-hidden="true">
            <span>Frame · Portrait</span>
            <span>560 × 700</span>
          </span>
          <img
            src={asset(site.photo)}
            alt={`Portrait of ${site.name}`}
            width="560"
            height="700"
            decoding="async"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        </span>
        <p className="mono hero-status">
          <span className="live-dot" aria-hidden="true" /> Open to Work
        </p>
        <figcaption className="hero-tag mono">
          <span>{site.role}</span>
          <span>{site.location}</span>
        </figcaption>
      </figure>
      </div>

      <h1 className="hero-name">
        <span className="sr-only">{site.name}</span>
        <span className="hero-name-row" aria-hidden="true">
          {site.first.split('').map((c, i) => (
            <span key={i} className="ch" style={{ '--i': i }}>
              {c}
            </span>
          ))}
        </span>
        <span className="hero-name-row" aria-hidden="true">
          {site.last.split('').map((c, i) => (
            <span key={i} className="ch" style={{ '--i': i + site.first.length }}>
              {c}
            </span>
          ))}
        </span>
      </h1>

      <div className="hero-foot mono">
        <span>UI/UX · 3D · Motion</span>
        <span className="hero-foot-mid">{site.location}</span>
        <a href="#work" className="hero-scroll" aria-label="Scroll to work">
          Scroll <ArrowDown />
        </a>
      </div>
    </section>
  )
}

export function Marquee() {
  const items = [
    'Interface Design',
    'User Flows',
    '3D Product Animation',
    'Prototyping',
    'Motion Graphics',
    'Design Systems',
    'Product Visualisation',
    'Interactive 3D',
  ]
  const row = (
    <div className="marquee-row">
      {items.map((t) => (
        <span key={t} className="marquee-item">
          {t}
          <Spark />
        </span>
      ))}
    </div>
  )
  return (
    <div className="marquee" aria-label={items.join(', ')}>
      <div className="marquee-track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  )
}
