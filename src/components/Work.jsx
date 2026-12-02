import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects, categories } from '../data/projects.js'
import { covers, Motif } from './Covers.jsx'
import { ArrowUpRight, Close, Play, DriveLogo } from './Icons.jsx'
import { Reveal, SectionHead, Magnetic, asset, driveThumb, drivePreview, driveView, ytThumb, ytEmbed, isShort } from './ui.jsx'

function Cover({ p, eager }) {
  const [failed, setFailed] = useState(false)
  const vid = useRef(null)
  const Art = covers[p.art] || covers.orbit
  const src = p.cover ? asset(p.cover) : p.driveId ? driveThumb(p.driveId) : p.youtube ? ytThumb(p.youtube) : ''

  return (
    <div className="cover">
      {src && !failed ? (
        <img
          src={src}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          referrerPolicy="no-referrer"
        />
      ) : (
        <Art />
      )}
      {p.preview && (
        <video
          ref={vid}
          className="cover-preview"
          src={asset(p.preview)}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
      )}
    </div>
  )
}

function Card({ p, i, onOpen }) {
  const ref = useRef(null)
  const hasMedia = Boolean(p.driveId || p.video || p.youtube)

  const hover = (on) => {
    const v = ref.current?.querySelector('.cover-preview')
    if (!v) return
    if (on) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <Reveal as="article" className={`card card-${i % 6}`} delay={(i % 2) * 90}>
      <button
        ref={ref}
        className="card-hit"
        onClick={() => onOpen(p)}
        onPointerEnter={() => hover(true)}
        onPointerLeave={() => hover(false)}
        data-cursor="play"
        data-cursor-label={hasMedia ? 'Play' : 'View'}
        aria-label={`Open ${p.title}`}
      >
        <Cover p={p} eager={i < 2} />
        <span className="card-badge mono">
          {hasMedia ? <Play /> : null}
          {p.category}
        </span>
      </button>
      <div className="card-meta">
        <span className="mono card-num">{String(i + 1).padStart(2, '0')}</span>
        <h3 className="card-title">{p.title}</h3>
        <span className="mono card-year">{p.year}</span>
        <p className="card-tools mono">{p.tools.join(' / ')}</p>
      </div>
    </Reveal>
  )
}

function Modal({ p, onClose }) {
  const closeRef = useRef(null)
  const [play, setPlay] = useState(false)
  useEffect(() => setPlay(false), [p])

  // Drive's control bar has a fixed width and overflows narrow (mobile) frames:
  // render the player at a desktop width and scale it down to fit the box
  const mediaRef = useRef(null)
  useLayoutEffect(() => {
    const el = mediaRef.current
    if (!el || !el.classList.contains('is-drive')) return
    const fit = () => {
      const w = el.clientWidth
      const vw = Math.max(w, 640)
      el.style.setProperty('--vw', `${vw}px`)
      el.style.setProperty('--s', w / vw)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [p])

  useEffect(() => {
    if (!p) return
    const prev = document.activeElement
    document.documentElement.classList.add('lock')
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('lock')
      window.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [p, onClose])

  if (!p) return null
  const Art = covers[p.art] || covers.orbit
  const imgs = (p.images || []).map((im) => (typeof im === 'object' && im.drive ? driveThumb(im.drive, 2000) : asset(im)))

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={p.title} onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <header className="modal-head">
          <div>
            <p className="mono modal-cat">
              {p.category} · {p.year}
            </p>
            <h3>{p.title}</h3>
          </div>
          <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Close">
            <Close />
          </button>
        </header>

        <div ref={mediaRef} className={`modal-media ${isShort(p.youtube) ? 'is-short' : ''} ${!p.youtube && p.driveId ? 'is-drive' : ''}`}>
          {p.youtube ? (
            <iframe
              src={ytEmbed(p.youtube)}
              title={p.title}
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : p.driveId && !play ? (
            <button className="modal-poster" onClick={() => setPlay(true)} data-cursor="play" aria-label={`Play ${p.title}`}>
              <img src={p.cover ? asset(p.cover) : driveThumb(p.driveId, 1600)} alt="" referrerPolicy="no-referrer" />
              <span className="modal-poster-btn">
                <Play />
              </span>
            </button>
          ) : p.driveId ? (
            <iframe
              src={`${drivePreview(p.driveId)}?autoplay=1`}
              title={p.title}
              allow="autoplay; fullscreen; encrypted-media"
              allowFullScreen
            />
          ) : p.video ? (
            <video src={asset(p.video)} controls playsInline autoPlay />
          ) : (
            <div className="modal-art">
              <Art />
            </div>
          )}
        </div>

        {!p.youtube && p.driveId && (
          <p className="modal-drive mono">
            <span>Not playing?</span>
            <a href={driveView(p.driveId)} target="_blank" rel="noreferrer" className="link-arrow">
              <DriveLogo /> Watch on Google Drive <ArrowUpRight />
            </a>
          </p>
        )}

        {p.more?.length > 0 && (
          <div className="modal-more">
            <p className="mono modal-cat">More videos on this YouTube channel</p>
            <div className="modal-more-grid">
              {p.more.map((url) => (
                <a key={url} href={url} target="_blank" rel="noreferrer" data-cursor="play" data-cursor-label="Play">
                  <img src={ytThumb(url)} alt={`${p.title} — video`} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                  <Play />
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="modal-body">
          <p className="modal-summary">{p.summary}</p>
          <dl className="modal-facts">
            <div>
              <dt className="mono">Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt className="mono">Tools</dt>
              <dd>{p.tools.join(', ')}</dd>
            </div>
            {p.links?.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link-arrow">
                {l.label} <ArrowUpRight />
              </a>
            ))}
          </dl>
        </div>

        {imgs.length > 0 && (
          <div className="modal-gallery">
            {imgs.map((src, k) => (
              <img key={k} src={src} alt={`${p.title} — image ${k + 1}`} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="work" className="section work">
      <Motif kind="orbit" />
      <SectionHead
        index="01"
        title="Selected work"
        aside={
          <p>
            Interfaces, product animation and visual design. Click any piece to watch it in
            full.
          </p>
        }
      />

      <Reveal className="filters" role="tablist" aria-label="Filter projects">
        {categories.map((c) => {
          const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length
          return (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              className={`chip ${filter === c ? 'is-on' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
              <sup className="mono">{count}</sup>
            </button>
          )
        })}
      </Reveal>

      <div className="work-grid" key={filter}>
        {list.map((p, i) => (
          <Card key={p.id} p={p} i={i} onOpen={setOpen} />
        ))}
      </div>

      <Reveal className="work-more">
        <Magnetic>
          <a
            href="https://drive.google.com/drive/folders/1S3z_xDCCMo2SJFn4OaFuZdnImiwqjBBI?usp=drive_link"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ink"
          >
            <DriveLogo />
            <span>Browse the full archive on Drive</span>
            <ArrowUpRight />
          </a>
        </Magnetic>
        <a href="#contact" className="link-arrow">
          More work on request — let's talk <ArrowUpRight />
        </a>
      </Reveal>

      <Modal p={open} onClose={close} />
    </section>
  )
}
