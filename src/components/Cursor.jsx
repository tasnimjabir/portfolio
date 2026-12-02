import { useEffect, useRef } from 'react'
import { Play } from './Icons.jsx'
import { overText } from './Sketch.jsx'

/*
  Two-part cursor: a precise dot + a lagging ring (blend: difference, so it
  reads on paper and on ink). Elements can set:
    data-cursor="play" | "drag" | "link" | "hide"
    data-cursor-label="Text"
  Only active on devices with a fine pointer that can hover.
*/
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const pill = useRef(null)
  const pillText = useRef(null)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!mq.matches) return
    const root = document.documentElement
    root.classList.add('has-cursor')

    let x = -100, y = -100, rx = -100, ry = -100, px = -100, py = -100
    let raf = 0
    let mode = ''

    const setMode = (m, label) => {
      if (m === mode && !label) return
      mode = m
      ring.current.dataset.mode = m
      dot.current.dataset.mode = m
      pill.current.dataset.mode = m
      if (pillText.current) pillText.current.textContent = label || (m === 'drag' ? 'Drag' : 'Play')
    }

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return root.classList.add('cursor-out')
      x = e.clientX
      y = e.clientY
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      root.classList.remove('cursor-out')
      root.classList.toggle('cursor-text', !mode && !root.classList.contains('is-sketching') && overText(x, y))
    }
    const onOver = (e) => {
      if (e.pointerType !== 'mouse') return
      const el = e.target.closest?.('[data-cursor], a, button, [role="tab"]')
      if (!el) return setMode('')
      setMode(el.dataset.cursor || 'link', el.dataset.cursorLabel)
    }
    const onDown = () => root.classList.add('cursor-down')
    const onUp = () => root.classList.remove('cursor-down')
    const onLeave = () => root.classList.add('cursor-out')
    // pointer went into an iframe (video player): hide, it can't be tracked there
    const onOut = (e) => !e.relatedTarget && root.classList.add('cursor-out')

    const tick = () => {
      rx += (x - rx) * 0.2
      ry += (y - ry) * 0.2
      px += (x - px) * 0.14
      py += (y - py) * 0.14
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      pill.current.style.transform = `translate3d(${px}px, ${py}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('pointerout', onOut, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-cursor', 'cursor-text')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onOut)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor-blend">
        <div ref={ring} className="cursor-ring" />
        <div ref={dot} className="cursor-dot">
          <svg className="cursor-pen" viewBox="0 0 24 24" fill="#fff">
            <path d="M2 22l1.6-6.2L16.4 3a2.5 2.5 0 0 1 3.6 3.6L7.2 19.4z" />
          </svg>
        </div>
      </div>
      <div ref={pill} className="cursor-pill">
        <span className="cursor-pill-inner">
          <Play />
          <span ref={pillText}>Play</span>
        </span>
      </div>
    </div>
  )
}
