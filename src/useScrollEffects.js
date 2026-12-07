import { useEffect, useRef, useState } from 'react'
import { roles } from './data'
import { useMediaQuery, usePrefersReducedMotion } from './hooks'

// Drives the page by scroll: the career timeline step and the hero's depth on the way out.
export default function useScrollEffects() {
  const reduced = usePrefersReducedMotion()
  const roomy = useMediaQuery('(min-width: 560px) and (min-height: 600px)')
  const scrolly = roomy && !reduced
  const careerRef = useRef(null)
  const [step, setStep] = useState(0)

  // Career timeline step from scroll position inside the tall section.
  useEffect(() => {
    if (!scrolly) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = careerRef.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const travel = r.height - window.innerHeight
        // Reach the last role a little before the section ends so it can be read.
        const p = Math.min(1, Math.max(0, -r.top / (travel * 0.9)))
        setStep(Math.min(roles.length - 1, Math.floor(p * roles.length)))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [scrolly])

  // Hero depth: the map trails the scroll and the text lifts and fades.
  useEffect(() => {
    if (reduced) return
    const map = document.querySelector('.map')
    const text = document.querySelector('.hero-text')
    const wide = window.matchMedia('(min-width: 900px)')
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        const h = window.innerHeight
        if (y > h * 1.2) return
        if (wide.matches && map) map.style.transform = `translate3d(0, ${y * 0.35}px, 0)`
        if (text) {
          text.style.transform = `translate3d(0, ${-y * 0.12}px, 0)`
          text.style.opacity = String(Math.max(0, 1 - y / (h * 0.75)))
        }
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      if (map) map.style.transform = ''
      if (text) {
        text.style.transform = ''
        text.style.opacity = ''
      }
    }
  }, [reduced])

  return { scrolly, step, careerRef }
}
