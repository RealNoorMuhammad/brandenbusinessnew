import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Briefcase, ChevronDown, Search, SlidersHorizontal } from 'lucide-react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import SortMenu from '@/components/SortMenu'
import { MovingBorder } from '@/components/aceternity/MovingBorder'
import GlowingEffect from '@/components/aceternity/GlowingEffect'
import { cn } from '@/lib/utils'
import { EXPERIENCE_FILTERS, OFFER_TYPE_FILTERS } from '@/data/offers'
import { FUNNEL_URL } from '@/lib/funnel'
import { getScrollY, registerSmoothScroll } from '@/lib/smoothScroll'

function Chip({ active, children, onClick, compact }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'shrink-0 rounded-full border font-medium whitespace-nowrap transition',
        compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs',
        active
          ? 'border-[var(--color-gold)]/55 bg-[var(--color-gold)]/15 text-[var(--color-gold)] shadow-[0_0_0_1px_rgba(212,175,99,0.12)]'
          : 'border-[var(--color-cream)]/12 bg-[var(--color-cream)]/[0.03] text-[var(--color-muted)] hover:border-[var(--color-cream)]/25 hover:text-[var(--color-cream)]',
      )}
    >
      {children}
    </button>
  )
}

function ChipRow({ label, children, className, compact }) {
  return (
    <div className={cn('flex min-w-0 items-center gap-3', className)}>
      {label ? (
        <span
          className={cn(
            'hidden shrink-0 font-medium uppercase tracking-[0.14em] text-[var(--color-muted)] lg:block',
            compact ? 'w-12 text-[9px]' : 'w-14 text-[10px]',
          )}
        >
          {label}
        </span>
      ) : null}
      <div className="-mx-1 flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:overflow-visible">
        {children}
      </div>
    </div>
  )
}

export default function BoardHeader({
  search,
  setSearch,
  sort,
  setSort,
  offerTypes,
  setOfferTypes,
  experiences,
  setExperiences,
  resultCount,
  totalCount,
}) {
  const headerRef = useRef(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const [headerHeight, setHeaderHeight] = useState(0)
  const activeFilterCount = offerTypes.length + experiences.length

  function toggle(list, value, setter) {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value],
    )
  }

  useEffect(() => {
    registerSmoothScroll()
    let frame = 0

    function onScroll() {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        setCompact(getScrollY() > 28)
      })
    }

    onScroll()
    ScrollTrigger.addEventListener('scroll', onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ScrollTrigger.removeEventListener('scroll', onScroll)
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const node = headerRef.current
    if (!node) return undefined

    function measure() {
      setHeaderHeight(node.getBoundingClientRect().height)
    }

    measure()
    const observer = new ResizeObserver(() => {
      measure()
      ScrollTrigger.refresh()
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [compact, filtersOpen])

  const header = (
      <header
        ref={headerRef}
        className={cn(
          'board-header fixed inset-x-0 top-0 z-40 border-b transition-[padding,background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out',
          compact
            ? 'border-[var(--color-cream)]/12 bg-[var(--color-night)]/92 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl'
            : 'border-[var(--color-cream)]/10 bg-[var(--color-night)]/78 backdrop-blur-xl',
        )}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/70 to-transparent"
          aria-hidden="true"
        />
        <div
          className={cn(
            'relative mx-auto w-full max-w-7xl px-4 transition-[padding] duration-300 ease-out sm:px-6 lg:px-8',
            compact ? 'py-2 sm:py-2.5' : 'py-3 sm:py-4',
          )}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-baseline gap-x-1.5 sm:gap-x-2">
                <p
                  className={cn(
                    'headline leading-none text-[var(--color-cream)] transition-[font-size] duration-300',
                    compact ? 'text-[13px] sm:text-base' : 'text-[15px] sm:text-xl',
                  )}
                >
                  Brand Operator
                </p>
                <p
                  className={cn(
                    'font-script leading-none text-[var(--color-gold)] transition-[font-size] duration-300',
                    compact
                      ? 'text-[1.15rem] sm:text-[1.4rem]'
                      : 'text-[1.35rem] sm:text-[1.75rem]',
                  )}
                >
                  Academy
                </p>
              </div>
              <p
                className={cn(
                  'overflow-hidden uppercase tracking-[0.16em] text-[var(--color-gold)]/70 transition-all duration-300 sm:tracking-[0.2em]',
                  compact
                    ? 'mt-0 max-h-0 opacity-0'
                    : 'mt-1 max-h-6 text-[10px] opacity-100 sm:text-[11px]',
                )}
              >
                The UGC Network
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <MovingBorder
                as="button"
                type="button"
                duration={2600}
                borderRadius="9999px"
                containerClassName={cn(
                  'w-auto transition-[height] duration-300',
                  compact ? 'h-8' : 'h-9',
                )}
                className={cn(
                  'h-full gap-2 bg-[var(--color-gold)] text-[var(--color-night)] hover:bg-[var(--color-accent-2)]',
                  compact ? 'px-3 text-xs' : 'px-4 text-sm',
                )}
                onClick={() => window.location.assign(FUNNEL_URL)}
              >
                Apply
              </MovingBorder>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className={cn(
                  'hidden rounded-full sm:inline-flex transition-[height,padding] duration-300',
                  compact ? 'h-8 px-3 text-xs' : 'h-9 px-4',
                )}
              >
                <Briefcase className={cn(compact ? 'h-3.5 w-3.5' : 'h-4 w-4')} />
                {compact ? 'Post' : 'Post an offer'}
              </Button>
            </div>
          </div>

          <div
            className={cn(
              'hidden lg:block transition-[margin] duration-300',
              compact ? 'mt-2.5' : 'mt-4',
            )}
          >
            <div
              className={cn(
                'relative border border-[var(--color-gold)]/25 bg-[linear-gradient(145deg,rgba(19,38,29,0.95),rgba(14,21,18,0.88))] shadow-[0_22px_60px_rgba(0,0,0,0.34)] ring-1 ring-[var(--color-cream)]/[0.05] backdrop-blur-xl transition-all duration-300',
                compact ? 'rounded-xl p-2.5' : 'rounded-2xl p-4',
              )}
            >
              <div
                className={cn(
                  'pointer-events-none absolute inset-0 overflow-hidden',
                  compact ? 'rounded-xl' : 'rounded-2xl',
                )}
                aria-hidden="true"
              >
                {!compact ? (
                  <GlowingEffect
                    disabled={false}
                    glow
                    proximity={80}
                    inactiveZone={0.05}
                    spread={40}
                    borderWidth={1.2}
                    movementDuration={1.8}
                  />
                ) : null}
                <div className="absolute -right-16 -top-20 h-44 w-44 rounded-full bg-[var(--color-gold)]/18 blur-3xl" />
                <div className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-[var(--color-operator)]/50 blur-3xl" />
              </div>
              <div className="relative z-10 flex items-center gap-3">
                <div className="relative min-w-0 flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-gold)]/70" />
                  <Input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search apps, coaching, niches..."
                    className={cn(
                      'rounded-full border-[var(--color-cream)]/12 bg-[var(--color-night)]/60 pl-10 pr-4 shadow-inner focus-visible:border-[var(--color-gold)]/45 transition-[height] duration-300',
                      compact ? 'h-9' : 'h-11',
                    )}
                  />
                </div>
                <SortMenu
                  value={sort}
                  onChange={setSort}
                  className="relative z-50 w-[180px] shrink-0"
                />
                <div className="h-8 w-px shrink-0 bg-[var(--color-cream)]/10" />
                <p className="shrink-0 text-xs text-[var(--color-muted)]">
                  <span className="font-medium text-[var(--color-cream)]">
                    {resultCount}
                  </span>{' '}
                  of {totalCount} offers
                </p>
              </div>

              <div
                className={cn(
                  'relative overflow-hidden transition-all duration-300 ease-out',
                  compact
                    ? 'mt-0 max-h-0 space-y-0 border-0 pt-0 opacity-0'
                    : 'mt-3.5 max-h-40 space-y-2.5 border-t border-[var(--color-cream)]/8 pt-3.5 opacity-100',
                )}
              >
                <ChipRow label="Role" compact={compact}>
                  <span className="inline-flex shrink-0 items-center rounded-full border border-[var(--color-gold)]/55 bg-[var(--color-gold)]/15 px-3 py-1.5 text-xs font-medium text-[var(--color-gold)] shadow-[0_0_0_1px_rgba(212,175,99,0.12)]">
                    UGC Operator
                  </span>
                </ChipRow>
                <ChipRow label="Type" compact={compact}>
                  {OFFER_TYPE_FILTERS.map((type) => (
                    <Chip
                      key={type}
                      compact={compact}
                      active={offerTypes.includes(type)}
                      onClick={() => toggle(offerTypes, type, setOfferTypes)}
                    >
                      {type}
                    </Chip>
                  ))}
                  {EXPERIENCE_FILTERS.map((exp) => (
                    <Chip
                      key={exp}
                      compact={compact}
                      active={experiences.includes(exp)}
                      onClick={() => toggle(experiences, exp, setExperiences)}
                    >
                      {exp}
                    </Chip>
                  ))}
                </ChipRow>
              </div>
            </div>
          </div>

          <div
            className={cn(
              'flex flex-col lg:hidden transition-[gap,margin] duration-300',
              compact ? 'mt-2 gap-2' : 'mt-3 gap-2.5',
            )}
          >
            <div className="relative min-w-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search apps, coaching, niches..."
                className={cn(
                  'rounded-full pl-9 transition-[height] duration-300',
                  compact ? 'h-9' : 'h-11 sm:h-10',
                )}
              />
            </div>

            <div
              className={cn(
                'overflow-hidden transition-all duration-300',
                compact
                  ? 'max-h-0 opacity-0'
                  : 'max-h-10 opacity-100',
              )}
            >
              <div className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <span className="inline-flex shrink-0 items-center rounded-full border border-[var(--color-gold)]/55 bg-[var(--color-gold)]/15 px-3 py-1.5 text-xs font-medium text-[var(--color-gold)]">
                  UGC Operator
                </span>
              </div>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
              <SortMenu value={sort} onChange={setSort} className="w-full" />
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className={cn(
                  'rounded-full px-3 transition-[height] duration-300',
                  compact ? 'h-9' : 'h-10',
                )}
                onClick={() => setFiltersOpen((open) => !open)}
                aria-expanded={filtersOpen}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span className="hidden sm:inline">Filters</span>
                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-[var(--color-gold)] px-1.5 text-[10px] font-semibold text-[var(--color-night)]">
                    {activeFilterCount}
                  </span>
                )}
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition',
                    filtersOpen && 'rotate-180',
                  )}
                />
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className={cn(
                  'hidden rounded-full px-3 sm:inline-flex transition-[height] duration-300',
                  compact ? 'h-9' : 'h-10',
                )}
              >
                <Briefcase className="h-4 w-4" />
                Post
              </Button>
            </div>

            <div
              className={cn(
                'flex-col gap-2.5 rounded-2xl border border-[var(--color-cream)]/10 bg-[var(--color-panel)]/50 p-3',
                filtersOpen ? 'flex' : 'hidden',
              )}
            >
              <ChipRow>
                {OFFER_TYPE_FILTERS.map((type) => (
                  <Chip
                    key={type}
                    active={offerTypes.includes(type)}
                    onClick={() => toggle(offerTypes, type, setOfferTypes)}
                  >
                    {type}
                  </Chip>
                ))}
                {EXPERIENCE_FILTERS.map((exp) => (
                  <Chip
                    key={exp}
                    active={experiences.includes(exp)}
                    onClick={() => toggle(experiences, exp, setExperiences)}
                  >
                    {exp}
                  </Chip>
                ))}
              </ChipRow>
            </div>

            <p
              className={cn(
                'overflow-hidden text-[11px] leading-relaxed text-[var(--color-muted)] transition-all duration-300 sm:text-xs',
                compact ? 'max-h-0 opacity-0' : 'max-h-8 opacity-100',
              )}
            >
              {resultCount} of {totalCount} offers · hover Apply → live class funnel
            </p>
          </div>
        </div>
      </header>
  )

  return (
    <>
      {typeof document !== 'undefined'
        ? createPortal(header, document.body)
        : header}
      <div
        aria-hidden="true"
        style={{ height: headerHeight || undefined }}
        className="shrink-0"
      />
    </>
  )
}
