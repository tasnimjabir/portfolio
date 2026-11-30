import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site.js'
import { reviews } from '../data/reviews.js'
import { tools, toolGlyphs, steps, Star, Quote, ArrowUpRight, Monogram, FiverrLogo } from './Icons.jsx'
import { Reveal, SectionHead, SplitWords, Magnetic, asset, useClock } from './ui.jsx'
import { Motif } from './Covers.jsx'

/* ───────────────────────── Process ───────────────────────── */

const process = [
  {
    k: 'listen',
    t: 'Understand',
    d: 'Goals, users and constraints first. I map what people are trying to get done before deciding what any screen should look like.',
    o: 'Brief · Personas · Journeys',
  },
  {
    k: 'structure',
    t: 'Structure',
    d: 'User flows, information architecture and low-fidelity wireframes — tested early, so the foundations hold before the polish.',
    o: 'Flows · IA · Wireframes',
  },
  {
    k: 'craft',
    t: 'Craft',
    d: 'A visual system in Figma: type, colour, spacing, components and every state. Each pixel has a reason to be there.',
    o: 'UI · Components · Design system',
  },
  {
    k: 'motion',
    t: 'Prototype & motion',
    d: 'Interactive prototypes, micro-interactions and 3D moments in Figma and Spline — so ideas are felt, not just seen.',
    o: 'Prototypes · Motion · Spline',
  },
  {
    k: 'ship',
    t: 'Hand-off',
    d: 'Clean, developer-ready files. With a CSE background I design what can actually be built — and I can build it in React too.',
    o: 'Specs · Assets · Front-end',
  },
]

export function Process() {
  return (
    <section id="process" className="section process">
      <Motif kind="wire" />
      <SectionHead
        index="03"
        title="How I design"
        aside={
          <p>
            Years of 3D taught me form, light and timing. I bring that same depth to interfaces —
            and a computer-science brain that keeps it buildable.
          </p>
        }
      />
      <ol className="steps">
        {process.map((s, i) => {
          const Icon = steps[s.k]
          return (
            <Reveal as="li" className="step" key={s.k} delay={i * 60}>
              <span className="step-n mono">0{i + 1}</span>
              <span className="step-icon">
                <Icon />
              </span>
              <h3 className="step-t">{s.t}</h3>
              <p className="step-d">{s.d}</p>
              <p className="step-o mono">{s.o}</p>
            </Reveal>
          )
        })}
      </ol>
    </section>
  )
}

/* ───────────────────────── Toolkit ───────────────────────── */

const design = [
  ['Figma', 'UI, systems, prototypes'],
  ['Spline', 'Interactive 3D for web'],
  ['Blender', 'Modelling, lighting, renders'],
  ['After Effects', 'Motion & UI animation'],
  ['Premiere Pro', 'Edit & storytelling'],
  ['Photoshop', 'Compositing, retouch'],
  ['Illustrator', 'Vector, icons, brand'],
  ['AutoCAD', 'Precise technical drawing'],
]
const build = [
  ['HTML', 'Semantic structure'],
  ['CSS', 'Layout, motion, responsive'],
  ['JavaScript', 'Interaction logic'],
  ['React', 'Component thinking'],
  ['Three.js', 'Real-time 3D on the web'],
  ['Bootstrap', 'Fast, consistent grids'],
]

function ToolGrid({ items, offset = 0, onHover }) {
  return (
    <ul className="tools">
      {items.map(([name, use], i) => {
        const Icon = tools[name]
        const Glyph = toolGlyphs[name]
        return (
          <Reveal
            as="li"
            className="tool"
            key={name}
            delay={(i + offset) * 40}
            onMouseEnter={() => onHover(name)}
            onMouseLeave={() => onHover(null)}
          >
            <span className="tool-icon">{Icon && <Icon />}</span>
            <span className="tool-glyph">{Glyph && <Glyph />}</span>
            <span className="tool-name">{name}</span>
            <span className="tool-use mono">{use}</span>
          </Reveal>
        )
      })}
    </ul>
  )
}

export function Toolkit() {
  const [active, setActive] = useState(null)
  const Glyph = active && toolGlyphs[active]
  return (
    <section id="toolkit" className="section toolkit" data-cursor="pen">
      <Motif kind="bars" />
      <SectionHead
        index="02"
        title="Toolkit"
        after={
          <span className="toolkit-glyph" aria-hidden="true">
            {Glyph && <Glyph key={active} />}
          </span>
        }
        aside={<p>The tools I think with. Design on the left, the code that brings it to life on the right.</p>}
      />
      <div className="toolkit-cols">
        <div>
          <Reveal as="h3" className="toolkit-h mono">
            Design · 3D · Motion
          </Reveal>
          <ToolGrid items={design} onHover={setActive} />
        </div>
        <div>
          <Reveal as="h3" className="toolkit-h mono">
            Build
          </Reveal>
          <ToolGrid items={build} offset={3} onHover={setActive} />
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Reviews ───────────────────────── */

export function Reviews() {
  const track = useRef(null)

  // drag-to-scroll on desktop (touch scrolls natively)
  useEffect(() => {
    const el = track.current
    if (!el) return
    let down = false, sx = 0, sl = 0, moved = false
    const d = (e) => {
      if (e.pointerType !== 'mouse') return
      down = true
      moved = false
      sx = e.clientX
      sl = el.scrollLeft
      el.classList.add('is-drag')
    }
    const m = (e) => {
      if (!down) return
      const dx = e.clientX - sx
      if (Math.abs(dx) > 3) moved = true
      el.scrollLeft = sl - dx
    }
    const u = () => {
      down = false
      el.classList.remove('is-drag')
    }
    const c = (e) => moved && e.preventDefault()
    let hover = false
    const enter = () => (hover = true)
    const leave = () => (hover = false)
    // when not hovered, nudge one card to the left every few seconds, then loop
    const auto = setInterval(() => {
      if (hover || down) return
      const card = el.querySelector('.review')
      if (!card) return
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 2) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: card.offsetWidth + 14, behavior: 'smooth' })
    }, 3500)
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('pointerdown', d)
    window.addEventListener('pointermove', m)
    window.addEventListener('pointerup', u)
    el.addEventListener('click', c, true)
    return () => {
      el.removeEventListener('pointerdown', d)
      window.removeEventListener('pointermove', m)
      window.removeEventListener('pointerup', u)
      el.removeEventListener('click', c, true)
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointerleave', leave)
      clearInterval(auto)
    }
  }, [])

  return (
    <section id="reviews" className="section reviews">
      <Motif kind="orbit" />
      <div className="reviews-top">
        <Reveal className="section-index mono">
          <span>(04)</span>
        </Reveal>
        <div className="score">
          <Reveal className="score-num">{site.fiverr.rating}</Reveal>
          <Reveal className="score-side" delay={120}>
            <span className="stars stars-lg" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} />
              ))}
            </span>
            <p>
              Every review, five stars.
              <br />
              <span className="mono">
                {site.fiverr.reviews} reviews · {site.fiverr.level} · <FiverrLogo />
              </span>
            </p>
            <a className="link-arrow on-ink" href={site.links.fiverr} target="_blank" rel="noreferrer">
              Read them on Fiverr <ArrowUpRight />
            </a>
          </Reveal>
        </div>
      </div>

      <div className="reviews-track" ref={track} data-cursor="drag" data-cursor-label="Drag">
        {reviews.map((r, i) => (
          <Reveal as="figure" className="review" key={i} delay={i * 70}>
            <Quote className="review-q" />
            <blockquote>{r.text}</blockquote>
            <figcaption>
              <span className="review-avatar" aria-hidden="true">
                {r.name[0].toUpperCase()}
              </span>
              <span className="review-who">
                <strong>{r.name}</strong>
                <span className="mono">
                  {r.country} · {r.when}
                </span>
              </span>
              <span className="review-tag mono">{r.tag}</span>
            </figcaption>
          </Reveal>
        ))}
        <div className="review review-end">
          <p>Clients from Croatia, France and Bangladesh — and one who came back three times.</p>
          <a className="link-arrow on-ink" href={site.links.fiverr} target="_blank" rel="noreferrer">
            Hire me on Fiverr <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── About ───────────────────────── */

export function About() {
  const onErr = (e) => e.currentTarget.parentElement.classList.add('no-photo')
  return (
    <section id="about" className="section about">
      <Motif kind="dots" />
      <SectionHead index="05" title="About" />
      <div className="about-grid">
        <Reveal className="portrait">
          <img src={asset(site.photo)} alt={`Portrait of ${site.name}`} loading="lazy" decoding="async" onError={onErr} />
          <span className="portrait-fallback" aria-hidden="true">
            <Monogram />
          </span>
          <span className="portrait-tag mono">Dhaka, BD — 23.8°N 90.4°E</span>
        </Reveal>

        <div className="about-copy">
          <SplitWords
            as="p"
            className="about-lead"
            text="I'm Tasnim — a designer who thinks in three dimensions and builds with logic."
          />
          <Reveal as="p" delay={100}>
            I design digital products end to end: research, flows, interfaces and the motion that
            ties them together. My roots are in graphic design and 3D animation, so I care about
            form, light and timing in a way most screens never get.
          </Reveal>
          <Reveal as="p" delay={160}>
            I study Computer Science &amp; Engineering at East West University, and I build with
            code too — from React front-ends to machine-learning and computer-vision projects. That
            means I know what happens behind the interface, and my designs respect it.
          </Reveal>
          <Reveal as="p" delay={220}>
            As a Fiverr seller I've delivered 3D product animation, models and visuals to clients
            across Europe and South Asia, with a perfect 5.0 rating.
          </Reveal>

          <Reveal as="dl" className="facts" delay={260}>
            <div>
              <dt className="mono">Focus</dt>
              <dd>UI/UX · 3D · Motion</dd>
            </div>
            <div>
              <dt className="mono">Study</dt>
              <dd>
                {site.education.degree}, {site.education.school}
              </dd>
            </div>
            <div>
              <dt className="mono">Freelance</dt>
              <dd>
                Fiverr {site.fiverr.level} · {site.fiverr.rating}★
              </dd>
            </div>
            <div>
              <dt className="mono">Languages</dt>
              <dd>{site.languages}</dd>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Contact + Footer ───────────────────────── */

export function Contact() {
  const rows = [
    site.email && ['Email', `mailto:${site.email}`, site.email],
    ['Fiverr', site.links.fiverr, '@tasnimjabir360'],
    ['LinkedIn', site.links.linkedin, 'in/tasnimjabir'],
    ['GitHub', site.links.github, '@tasnimjabir'],
  ].filter(Boolean)

  return (
    <section id="contact" className="section contact">
      <Motif kind="rings" />
      <Reveal className="section-index mono">
        <span>(06)</span>
      </Reveal>
      <h2 className="contact-title">
        <SplitWords text="Let's make it" />
        <br />
        <SplitWords text="feel real." className="accent-word" delay={120} />
      </h2>
      <Reveal className="contact-cta" delay={160}>
        <Magnetic strength={0.35}>
          <a
            className="btn btn-accent btn-xl"
            href={site.email ? `mailto:${site.email}` : site.links.linkedin}
            target={site.email ? undefined : '_blank'}
            rel="noreferrer"
          >
            <span>Start a conversation</span>
            <ArrowUpRight />
          </a>
        </Magnetic>
      </Reveal>

      <ul className="contact-rows">
        {rows.map(([label, href, handle], i) => (
          <Reveal as="li" key={label} delay={i * 60}>
            <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className="contact-row">
              <span className="mono">{label}</span>
              <span className="contact-handle">{handle}</span>
              <ArrowUpRight className="contact-arrow" />
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

export function Footer() {
  const time = useClock(site.timezone)
  return (
    <footer className="footer mono">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span>Designed &amp; built by me — React + Three.js</span>
      <span>
        Dhaka {time} <span className="live-dot" aria-hidden="true" />
      </span>
      <a href="#top">Back to top ↑</a>
    </footer>
  )
}
