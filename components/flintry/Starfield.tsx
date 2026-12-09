'use client'
import { useEffect, useRef } from 'react'

// Quiet twinkling starfield behind the Flintry page. Canvas 2D (no WebGL): ~150 stars on desktop,
// paused while the tab is hidden, static with prefers-reduced-motion.
type Star = { x: number; y: number; r: number; a: number; s: number; p: number }

export default function Starfield({ className = 'fl-stars', density = 7500 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0
    let onScreen = true
    let stars: Star[] = []

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = c.clientWidth; h = c.clientHeight
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(190, (w * h) / density))
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() < 0.1 ? 1.5 : Math.random() * 0.7 + 0.45,
        a: Math.random() * 0.55 + 0.3, s: Math.random() * 1.1 + 0.35, p: Math.random() * 6.28,
      }))
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#fff'
      for (const st of stars) {
        ctx.globalAlpha = st.a * (reduced ? 1 : 0.62 + 0.38 * Math.sin((t / 1000) * st.s + st.p))
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, 6.2832); ctx.fill()
      }
      if (!reduced && !document.hidden && onScreen) raf = requestAnimationFrame(draw)
    }

    const onVis = () => { if (!document.hidden && !reduced && onScreen) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw) } }
    const onResize = () => { build(); draw(performance.now()) }

    // stop drawing while the canvas is off screen (the hero and ribbon already use the GPU)
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen && !reduced) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw) } })
    io.observe(c)

    build(); raf = requestAnimationFrame(draw)
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVis)
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis) }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
