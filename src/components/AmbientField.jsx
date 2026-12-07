import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks'

// Night sky behind the page: three depths of stars drifting slowly, a soft
// twinkle, and a rare shooting star.
export default function AmbientField() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const css = getComputedStyle(document.documentElement)
    const tints = ['#ffffff', '#ffffff', '#ffffff', css.getPropertyValue('--amber').trim(), css.getPropertyValue('--teal').trim()]

    let w = 0
    let h = 0
    let stars = []
    let shooting = null
    let nextShoot = 0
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
      const count = Math.round(Math.min(320, (w * h) / 5200))
      stars = Array.from({ length: count }, () => {
        const depth = Math.random()
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.35 + depth * depth * 1.5,
          speed: 0.02 + depth * 0.07,
          base: 0.25 + depth * 0.6,
          tw: Math.random() * Math.PI * 2,
          twSpeed: 0.0006 + Math.random() * 0.0016,
          c: tints[Math.floor(Math.random() * tints.length)],
        }
      })
    }

    const drawStar = (s, t) => {
      const a = reduced ? s.base : s.base * (0.65 + 0.35 * Math.sin(t * s.twSpeed + s.tw))
      ctx.globalAlpha = a
      ctx.fillStyle = s.c
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      ctx.fill()
      if (s.r > 1.4) {
        // A faint halo on the brightest stars.
        ctx.globalAlpha = a * 0.18
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r * 3.2, 0, Math.PI * 2)
        ctx.fill()
      }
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

      if (!shooting && now > nextShoot) {
        shooting = {
          x: w * (0.3 + Math.random() * 0.7),
          y: h * Math.random() * 0.4,
          vx: -(6 + Math.random() * 3),
          vy: 2.2 + Math.random() * 1.2,
          life: 0,
        }
      }
      if (shooting) {
        const s = shooting
        s.life += dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        const fade = Math.max(0, 1 - s.life / 55)
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12)
        grad.addColorStop(0, `rgba(255, 255, 255, ${0.8 * fade})`)
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
        ctx.globalAlpha = 1
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(s.x - s.vx * 12, s.y - s.vy * 12)
        ctx.stroke()
        if (fade === 0 || s.x < -200 || s.y > h + 200) {
          shooting = null
          nextShoot = now + 9000 + Math.random() * 9000
        }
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
    nextShoot = performance.now() + 4000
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
