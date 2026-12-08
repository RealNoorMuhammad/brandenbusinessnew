import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'

let registered = false

export function registerSmoothScroll() {
  if (registered) return
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
  registered = true
}

export function getSmoother() {
  return ScrollSmoother.get()
}

export function getScrollY() {
  return getSmoother()?.scrollTop() ?? window.scrollY ?? 0
}

export function scrollToTop({ instant = false } = {}) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const smoother = getSmoother()

  if (smoother) {
    smoother.scrollTo(0, !(instant || reduce))
    return
  }

  window.scrollTo({
    top: 0,
    behavior: instant || reduce ? 'auto' : 'smooth',
  })
}
