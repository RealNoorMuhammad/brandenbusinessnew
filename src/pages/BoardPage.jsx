import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import BoardHeader from '@/components/BoardHeader'
import OfferCard from '@/components/OfferCard'
import SiteFooter from '@/components/SiteFooter'
import { BackgroundBeams } from '@/components/aceternity/BackgroundBeams'
import { Meteors } from '@/components/aceternity/Meteors'
import { Spotlight } from '@/components/aceternity/Spotlight'
import { SpotlightNew } from '@/components/aceternity/SpotlightNew'
import { TextGenerateEffect } from '@/components/aceternity/TextGenerateEffect'
import { MovingBorder } from '@/components/aceternity/MovingBorder'
import { offers } from '@/data/offers'
import { offerMatchesQuery } from '@/lib/searchOffers'
import { Button } from '@/components/ui/button'
import { FUNNEL_URL } from '@/lib/funnel'

export default function BoardPage() {
  const rootRef = useRef(null)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('match')
  const [offerTypes, setOfferTypes] = useState([])
  const [experiences, setExperiences] = useState([])

  const filtered = useMemo(() => {
    let next = offers.filter((offer) => {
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
  }, [search, sort, offerTypes, experiences])

  function clearSearchAndFilters() {
    setSearch('')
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
        .from(
          '.offer-card',
          { y: 28, opacity: 0, duration: 0.55, stagger: 0.05 },
          '-=0.3',
        )
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={rootRef}
      className="relative min-h-dvh overflow-x-clip board-glow text-[var(--color-cream)]"
    >
      <div className="pointer-events-none absolute inset-0 grid-fade" />
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-[0.035]" />
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-16" fill="#d4af63" />
      <Spotlight
        className="-top-10 left-40 hidden md:block md:left-[42%]"
        fill="#17402f"
      />
      <SpotlightNew className="opacity-70" />
      <BackgroundBeams className="opacity-55" />

      <BoardHeader
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        offerTypes={offerTypes}
        setOfferTypes={setOfferTypes}
        experiences={experiences}
        setExperiences={setExperiences}
        resultCount={filtered.length}
        totalCount={offers.length}
      />

      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-10">
        <section className="board-hero relative mb-8 overflow-hidden sm:mb-10 lg:mb-12">
          <div className="pointer-events-none absolute inset-x-0 -top-24 h-[420px]">
            <Meteors number={12} />
          </div>

          <div className="relative max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-gold)] sm:text-xs"
            >
              Opportunity board
            </motion.p>

            <h1 className="mt-3">
              <TextGenerateEffect
                words="Find your next UGC Operator role"
                className="headline text-[clamp(1.85rem,6vw,3.35rem)] leading-[1.05]"
                wordClassName="headline text-[clamp(1.85rem,6vw,3.35rem)] leading-[1.05]"
                highlightWords={['UGC', 'Operator']}
                duration={0.4}
              />
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-[15px]">
              Apps & coaching offers for UGC Operators. Hover any card and hit
              Apply to join the live class funnel.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <MovingBorder
                as="a"
                href={FUNNEL_URL}
                duration={2800}
                borderRadius="9999px"
                containerClassName="h-11 w-auto"
                className="h-full gap-2 bg-[var(--color-gold)] px-6 font-semibold text-[var(--color-night)] hover:bg-[var(--color-accent-2)]"
              >
                Apply now
              </MovingBorder>
              <p className="text-xs text-[var(--color-muted)]">
                {filtered.length}{' '}
                {filtered.length === 1 ? 'offer' : 'offers'} live
              </p>
            </div>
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
        </div>

        <AnimatePresence mode="popLayout">
          {filtered.length ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 [perspective:1200px]">
              {filtered.map((offer, index) => (
                <OfferCard key={offer.id} offer={offer} index={index} />
              ))}
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-2xl border border-[var(--color-cream)]/12 bg-[var(--color-cream)] px-6 py-14 text-center text-[var(--color-operator)] shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
              <p className="font-display text-2xl font-semibold tracking-tight">
                No offers match{search.trim() ? ` '${search.trim()}'` : ''}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-operator)]/70">
                Try fitness, amazon, fba, app, or coaching.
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
    </div>
  )
}
