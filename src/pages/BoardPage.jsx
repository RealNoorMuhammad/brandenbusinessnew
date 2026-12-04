import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import BoardHeader from '@/components/BoardHeader'
import OfferCard from '@/components/OfferCard'
import OfferDetail from '@/components/OfferDetail'
import SiteFooter from '@/components/SiteFooter'
import { offers } from '@/data/offers'
import { grantAccess, hasAccess, resetAccess } from '@/lib/access'
import { offerMatchesQuery } from '@/lib/searchOffers'
import { Button } from '@/components/ui/button'

export default function BoardPage() {
  const rootRef = useRef(null)
  const [unlocked, setUnlocked] = useState(() => hasAccess())
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('match')
  const [roles, setRoles] = useState([])
  const [offerTypes, setOfferTypes] = useState([])
  const [experiences, setExperiences] = useState([])
  const [selected, setSelected] = useState(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const filtered = useMemo(() => {
    let next = offers.filter((offer) => {
      if (roles.length && !roles.some((role) => offer.roles.includes(role))) {
        return false
      }
      if (offerTypes.length && !offerTypes.includes(offer.offerType)) {
        return false
      }
      if (experiences.length && !experiences.includes(offer.experience)) {
        return false
      }
      return offerMatchesQuery(offer, search)
    })

    next = [...next].sort((a, b) => {
      const featuredDelta = Number(Boolean(b.featured)) - Number(Boolean(a.featured))
      if (featuredDelta) return featuredDelta
      if (sort === 'pay') return b.pay - a.pay
      if (sort === 'newest') {
        return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
      }
      const rank = { 'High Match': 0, 'Fair Match': 1, 'Low Match': 2 }
      return rank[a.match] - rank[b.match] || b.pay - a.pay
    })

    return next
  }, [search, sort, roles, offerTypes, experiences])

  function clearSearchAndFilters() {
    setSearch('')
    setRoles([])
    setOfferTypes([])
    setExperiences([])
  }

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return undefined

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.board-header', { y: -24, opacity: 0, duration: 0.7 })
        .from(
          '.board-hero > *',
          { y: 18, opacity: 0, duration: 0.65, stagger: 0.08 },
          '-=0.35',
        )
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const prevUnlocked = useRef(unlocked)

  useEffect(() => {
    const justUnlocked = unlocked && !prevUnlocked.current
    prevUnlocked.current = unlocked
    if (!justUnlocked) return undefined

    const cards = rootRef.current?.querySelectorAll('.offer-card')
    if (!cards?.length) return undefined

    gsap.fromTo(
      cards,
      { filter: 'blur(8px)' },
      {
        filter: 'blur(0px)',
        duration: 0.7,
        stagger: 0.03,
        ease: 'power2.out',
        clearProps: 'filter',
      },
    )
  }, [unlocked])

  function handleOpen(offer) {
    setSelected(offer)
    setDetailOpen(true)
  }

  function handleUnlock(profile) {
    grantAccess(profile)
    setUnlocked(true)
    setDetailOpen(true)
  }

  function handleReset() {
    resetAccess()
    setUnlocked(false)
    setDetailOpen(false)
    setSelected(null)
  }

  return (
    <div
      ref={rootRef}
      className="relative min-h-dvh board-glow text-[var(--color-cream)]"
    >
      <div className="pointer-events-none absolute inset-0 grid-fade" />

      <BoardHeader
        unlocked={unlocked}
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        roles={roles}
        setRoles={setRoles}
        offerTypes={offerTypes}
        setOfferTypes={setOfferTypes}
        experiences={experiences}
        setExperiences={setExperiences}
        resultCount={filtered.length}
        totalCount={offers.length}
        onResetAccess={handleReset}
      />

      <main className="relative mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <section className="board-hero mb-5 flex flex-col gap-4 sm:mb-7 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-gold)] sm:text-xs">
              Opportunity board
            </p>
            <h1 className="headline mt-1.5 text-[1.7rem] leading-[1.1] text-[var(--color-cream)] sm:mt-2 sm:text-4xl lg:text-[2.75rem]">
              Find your next app or coaching offer
            </h1>
            <p className="mt-2 hidden max-w-xl text-sm leading-relaxed text-[var(--color-muted)] sm:mt-3 sm:block">
              Training & placing top Brand Operators across SaaS, info offers &
              brands. Public preview keeps contacts locked until webinar opt-in.
            </p>
          </div>
          <div className="hidden shrink-0 items-center gap-4 text-xs text-[var(--color-muted)] lg:flex">
            <p>
              {filtered.length}{' '}
              {filtered.length === 1 ? 'offer' : 'offers'}
              {search.trim() ? (
                <>
                  {' '}
                  for{' '}
                  <span className="text-[var(--color-cream)]">
                    '{search.trim()}'
                  </span>
                </>
              ) : null}
            </p>
            <span className="h-3 w-px bg-[var(--color-cream)]/15" />
            <p>Demo pay figures · not typical</p>
          </div>
        </section>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--color-muted)] sm:text-xs lg:hidden">
          <p>
            {filtered.length}{' '}
            {filtered.length === 1 ? 'offer' : 'offers'}
            {search.trim() ? (
              <>
                {' '}
                for <span className="text-[var(--color-cream)]">'{search.trim()}'</span>
              </>
            ) : null}
          </p>
          <p className="hidden sm:block">Demo pay figures · not typical</p>
        </div>

        <AnimatePresence mode="popLayout">
          {filtered.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((offer, index) => (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                  unlocked={unlocked}
                  index={index}
                  onOpen={handleOpen}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--color-cream)]/12 bg-[var(--color-cream)] px-6 py-14 text-center text-[var(--color-operator)] shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
              <p className="font-display text-2xl font-semibold tracking-tight">
                No offers match{search.trim() ? ` '${search.trim()}'` : ''}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-operator)]/70">
                Try operator, editor, fitness, amazon, fba, app, or coaching.
              </p>
              <Button
                type="button"
                variant="secondary"
                className="mt-6 border-[var(--color-operator)]/15 bg-[var(--color-operator)]/8 text-[var(--color-operator)] hover:bg-[var(--color-operator)]/15"
                onClick={clearSearchAndFilters}
              >
                Clear search
              </Button>
            </div>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter />

      <OfferDetail
        offer={selected}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        locked={!unlocked}
        onUnlock={handleUnlock}
      />
    </div>
  )
}
