import { useEffect, useRef } from 'react'

// Scroll and pointer effects. Everything here is progressive: without
// JavaScript, or with "reduce motion" switched on, content is simply shown.

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Calls `update` on scroll and resize, at most once per frame.
function useScrollFrame(update) {
  useEffect(() => {
    let frame = 0
    const run = () => { frame = 0; update() }
    const queue = () => { if (!frame) frame = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [update])
}

// A thin line down the page with a glowing head that travels as you scroll.
// Must sit inside a position: relative wrapper that spans the page content.
export function LightStream() {
  const ref = useRef(null)
  useScrollFrame(() => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const p = Math.min(1, Math.max(0, (window.innerHeight * 0.42 - r.top) / r.height))
    el.style.setProperty('--p', p.toFixed(4))
  })
  return <div className="stream" ref={ref} aria-hidden="true"><i /></div>
}

// Unfolds its children as the block scrolls into the middle of the screen
// and folds them away again as it leaves. Exposes progress as --o (0 to 1).
export function FoldPlate({ children, className = '' }) {
  const ref = useRef(null)
  useScrollFrame(() => {
    const el = ref.current
    if (!el) return
    if (reducedMotion()) { el.style.setProperty('--o', '1'); return }
    const r = el.getBoundingClientRect()
    const vh = window.innerHeight
    const opening = (vh * 0.86 - r.top) / (vh * 0.42)
    const closing = (r.bottom - vh * 0.12) / (vh * 0.3)
    el.style.setProperty('--o', Math.min(1, Math.max(0, Math.min(opening, closing))).toFixed(3))
  })
  return <div className={`fold ${className}`} ref={ref}>{children}</div>
}

// Tilts its child towards the mouse pointer. Still for touch and reduced motion.
export function TiltGlass({ children, className = '' }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse' || reducedMotion()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`)
    el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`)
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    for (const v of ['--ry', '--rx', '--gx', '--gy']) el.style.removeProperty(v)
  }
  return (
    <div className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="tilt-inner" ref={ref}>{children}</div>
    </div>
  )
}
