import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { usePrefersReducedMotion } from '../hooks'

// Slowly shifting contour lines, like a topographic map breathing behind the page.
export default function AmbientField() {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const css = getComputedStyle(document.documentElement)
    const lineA = css.getPropertyValue('--field-line').trim()
    const lineB = css.getPropertyValue('--field-line-2').trim() || lineA

    const CELL = 18
    const LEVELS = d3.range(-2.6, 2.7, 0.42)
    let w = 0
    let h = 0
    let gw = 0
    let gh = 0
    let values = new Float64Array(0)
    let timer
    const contours = d3.contours()
    const path = d3.geoPath(null, ctx)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      gw = Math.ceil(w / CELL) + 2
      gh = Math.ceil(h / CELL) + 2
      values = new Float64Array(gw * gh)
      contours.size([gw, gh]).thresholds(LEVELS)
      ctx.setTransform(dpr * CELL, 0, 0, dpr * CELL, -CELL * dpr, -CELL * dpr)
    }

    const field = (t) => {
      for (let j = 0; j < gh; j++) {
        for (let i = 0; i < gw; i++) {
          const x = i * 0.11
          const y = j * 0.11
          values[j * gw + i] =
            Math.sin(x * 0.9 + t) +
            Math.sin(y * 1.1 - t * 0.7) +
            0.8 * Math.sin((x + y) * 0.6 + t * 0.4) +
            0.6 * Math.sin(Math.hypot(x - gw * 0.07, y - gh * 0.05) * 0.8 - t * 0.9)
        }
      }
    }

    const draw = (t) => {
      field(t)
      ctx.save()
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.restore()
      const sets = contours(values)
      const lw = 1 / CELL
      sets.forEach((c, k) => {
        ctx.beginPath()
        path(c)
        ctx.lineWidth = k % 4 === 0 ? lw * 1.4 : lw
        ctx.strokeStyle = k % 4 === 0 ? lineB : lineA
        ctx.stroke()
      })
    }

    const start = () => {
      timer?.stop()
      if (reduced) {
        draw(0)
        return
      }
      // ~20 fps is plenty for motion this slow.
      timer = d3.interval((elapsed) => draw(elapsed / 9000), 50)
    }

    const onVisibility = () => {
      if (document.hidden) timer?.stop()
      else start()
    }

    resize()
    draw(0)
    start()
    const onResize = () => {
      resize()
      draw(0)
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      timer?.stop()
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduced])

  return <canvas ref={ref} className="ambient" aria-hidden="true" />
}
