import { Fragment, useEffect, useRef, useState } from 'react'

/* ── Reveal: one shared IntersectionObserver for every animated block ── */
let io
const getIO = () => {
  if (io || typeof window === 'undefined') return io
  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  )
  return io
}

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = getIO()
    obs.observe(el)
    return () => obs.unobserve(el)
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/* ── Split headline into words that rise in, line by line ── */
export function SplitWords({ text, className = '', as: Tag = 'span', delay = 0, children }) {
  return (
    <Reveal as={Tag} className={`split ${className}`} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ transitionDelay: `${delay + i * 45}ms` }}>{w}</span>
          </span>{' '}
        </Fragment>
      ))}
      {children}
    </Reveal>
  )
}

/* ── Magnetic: pulls the child toward the pointer on hover ── */
export function Magnetic({ children, strength = 0.28, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let raf = 0
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - (r.left + r.width / 2)) * strength
      const y = (e.clientY - (r.top + r.height / 2)) * strength
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => (el.style.transform = `translate3d(${x}px, ${y}px, 0)`))
    }
    const leave = () => {
      cancelAnimationFrame(raf)
      el.style.transform = ''
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [strength])
  return (
    <span ref={ref} className={`magnetic ${className}`}>
      {children}
    </span>
  )
}

/* ── Section head: index · title · aside ── */
export function SectionHead({ index, title, aside, id, after }) {
  return (
    <div className="section-head">
      <Reveal className="section-index mono">
        <span>({index})</span>
      </Reveal>
      <SplitWords as="h2" text={title} className="section-title">
        {after}
      </SplitWords>
      {aside && (
        <Reveal className="section-aside" delay={120}>
          {aside}
        </Reveal>
      )}
    </div>
  )
}

/* ── Live clock in a given time zone ── */
export function useClock(timeZone) {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone])
  return time
}

export const asset = (p) => {
  if (!p) return ''
  if (/^(https?:|data:|blob:)/.test(p)) return p
  return import.meta.env.BASE_URL + p.replace(/^\//, '')
}

// Accepts a Drive file ID or a full Drive share link.
const driveIdOf = (v = '') => (v.match(/\/d\/([\w-]+)|[?&]id=([\w-]+)/) || []).slice(1).find(Boolean) || v.trim()
export const driveThumb = (id, w = 1400) => `https://drive.google.com/thumbnail?id=${driveIdOf(id)}&sz=w${w}`
export const drivePreview = (id) => `https://drive.google.com/file/d/${driveIdOf(id)}/preview`

// Accepts a YouTube ID or a full link (watch, youtu.be, shorts).
const ytIdOf = (v = '') => (v.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/) || [])[1] || v.trim()
export const ytThumb = (id) => `https://i.ytimg.com/vi/${ytIdOf(id)}/hqdefault.jpg`
export const ytEmbed = (id) => `https://www.youtube-nocookie.com/embed/${ytIdOf(id)}?rel=0&playsinline=1`
export const isShort = (v = '') => /shorts\//.test(v)
