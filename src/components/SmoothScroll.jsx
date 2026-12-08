import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { registerSmoothScroll, scrollToTop } from '@/lib/smoothScroll'

export default function SmoothScroll({ children }) {
  const location = useLocation()

  useLayoutEffect(() => {
    registerSmoothScroll()

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return undefined

    const existing = ScrollSmoother.get()
    if (existing) existing.kill()

    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.4,
      effects: true,
      smoothTouch: 0.12,
      normalizeScroll: true,
      ignoreMobileResize: true,
    })

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      smoother.kill()
    }
  }, [])

  useLayoutEffect(() => {
    scrollToTop({ instant: true })
    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname])

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  )
}
