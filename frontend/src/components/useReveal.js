import { useEffect } from 'react'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Marks [data-reveal] elements as they scroll into view, so CSS can bring
// them from blurred to sharp. Re-runs when `key` (the route) changes.
export function useReveal(key) {
  useEffect(() => {
    document.documentElement.classList.add('app-ready')
    const items = document.querySelectorAll('[data-reveal]:not(.is-in)')
    if (!('IntersectionObserver' in window) || reducedMotion()) {
      items.forEach(el => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-in')
        io.unobserve(e.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    items.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [key])
}
