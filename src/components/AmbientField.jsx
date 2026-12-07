import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks'

// A sober night sky: sparse, fine white stars with a barely-there drift and twinkle.
export default function AmbientField() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')

    let w = 0
    let h = 0
    let stars = []
    let raf = 0
    let last = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(140, (w * h) / 13000))
      stars = Array.from({ length: count }, () => {
        const depth = Math.random()
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.3 + depth * depth * 0.7,
          speed: 0.004 + depth * 0.012,
          base: 0.12 + depth * 0.38,
          tw: Math.random() * Math.PI * 2,
          twSpeed: 0.0003 + Math.random() * 0.0006,
        }
      })
    }

    const drawStar = (s, t) => {
      ctx.globalAlpha = reduced ? s.base : s.base * (0.85 + 0.15 * Math.sin(t * s.twSpeed + s.tw))
      ctx.fillStyle = '#ffffff'
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      ctx.fill()
    }

    const frame = (now) => {
      const dt = Math.min(48, now - last) / 16
      last = now
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        s.x -= s.speed * dt
        s.y -= s.speed * 0.35 * dt
        if (s.x < -4) s.x = w + 4
        if (s.y < -4) s.y = h + 4
        drawStar(s, now)
      }

      ctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }

    const drawStatic = () => {
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) drawStar(s, 0)
      ctx.globalAlpha = 1
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduced) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }
    const onResize = () => {
      resize()
      if (reduced) drawStatic()
    }

    resize()
    if (reduced) drawStatic()
    else raf = requestAnimationFrame(frame)
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduced])

  return <canvas ref={ref} className="ambient" aria-hidden="true" />
}
