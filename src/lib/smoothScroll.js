export function scrollToTop({ instant = false } = {}) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: 0,
    behavior: instant || reduce ? 'auto' : 'smooth',
  })
}
