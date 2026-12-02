import { useEffect, useRef } from 'react'

/*
  Temporary ink: click + drag (mouse) anywhere that isn't interactive draws a
  stroke that fades out. Canvas is fixed and pointer-events: none.
*/
const LIFE = 900 // ms a point stays visible
const SKIP = 'a, button, input, textarea, select, label, iframe, video, [contenteditable], [role="tab"], [data-cursor="drag"], [data-cursor="play"]'

// true when (x, y) sits on actual rendered text, so the press should select it instead
export function overText(x, y) {
  let node
  if (document.caretPositionFromPoint) node = document.caretPositionFromPoint(x, y)?.offsetNode
  else if (document.caretRangeFromPoint) node = document.caretRangeFromPoint(x, y)?.startContainer
  if (!node || node.nodeType !== 3 || !node.textContent.trim()) return false
  const r = document.createRange()
  r.selectNodeContents(node)
  for (const b of r.getClientRects()) {
    if (x >= b.left && x <= b.right && y >= b.top && y <= b.bottom) return true
  }
  return false
}

export default function Sketch() {
  const canvas = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const cv = canvas.current
    const ctx = cv.getContext('2d')
    const root = document.documentElement
    const color = getComputedStyle(root).getPropertyValue('--acc').trim() || '#ff4a1c'

    let strokes = []
    let pending = null // pointerdown point, before the drag threshold
    let live = null // stroke being drawn
    let raf = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = innerWidth * dpr
      cv.height = innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const draw = () => {
      const now = performance.now()
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      ctx.lineCap = 'round'
      ctx.strokeStyle = color
      strokes = strokes.filter((s) => {
        s.pts = s.pts.filter((p) => now - p.t < LIFE)
        for (let i = 1; i < s.pts.length; i++) {
          const a = s.pts[i - 1], b = s.pts[i]
          const k = 1 - (now - b.t) / LIFE
          ctx.globalAlpha = k
          ctx.lineWidth = 1 + 2.5 * k
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
        return s.pts.length || s === live
      })
      raf = strokes.length ? requestAnimationFrame(draw) : 0
    }
    const wake = () => raf || (raf = requestAnimationFrame(draw))

    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest?.(SKIP) || overText(e.clientX, e.clientY)) return
      pending = { x: e.clientX, y: e.clientY, t: performance.now() }
    }
    const onMove = (e) => {
      if (!pending && !live) return
      const p = { x: e.clientX, y: e.clientY, t: performance.now() }
      if (!live) {
        if (Math.hypot(p.x - pending.x, p.y - pending.y) < 4) return
        live = { pts: [pending] }
        strokes.push(live)
        root.classList.add('is-sketching')
        window.getSelection()?.removeAllRanges()
      }
      live.pts.push(p)
      wake()
    }
    const onUp = () => {
      pending = live = null
      root.classList.remove('is-sketching')
    }
    const onDragStart = (e) => pending && e.preventDefault()

    window.addEventListener('resize', resize)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    window.addEventListener('dragstart', onDragStart)
    return () => {
      cancelAnimationFrame(raf)
      onUp()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('dragstart', onDragStart)
    }
  }, [])

  return <canvas ref={canvas} className="sketch" aria-hidden="true" />
}
