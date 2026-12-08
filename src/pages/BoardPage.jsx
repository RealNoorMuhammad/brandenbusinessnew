import { useMemo, useState } from 'react'
import BoardHeader from '@/components/BoardHeader'
import OfferCard from '@/components/OfferCard'
import SiteFooter from '@/components/SiteFooter'
import { Spotlight } from '@/components/aceternity/Spotlight'
import { offers } from '@/data/offers'
import { offerMatchesQuery } from '@/lib/searchOffers'
import { Button } from '@/components/ui/button'
import { FUNNEL_URL } from '@/lib/funnel'

export default function BoardPage() {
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

  return (
    <div className="relative min-h-dvh overflow-x-clip board-glow text-[var(--color-cream)]">
      <div className="pointer-events-none absolute inset-0 grid-fade" />
      <Spotlight
        className="pointer-events-none absolute -top-40 left-0 hidden opacity-70 sm:block md:-top-20 md:left-16"
        fill="#d4af63"
      />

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
        <section className="board-hero relative mb-8 sm:mb-10 lg:mb-12">
          <div className="relative max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-gold)] sm:text-xs">
              Opportunity board
            </p>

            <h1 className="headline mt-3 text-[clamp(1.85rem,6vw,3.35rem)] leading-[1.05] text-[var(--color-cream)]">
              Find your next{' '}
              <span className="text-[var(--color-gold)]">UGC Operator</span> role
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-[15px]">
              Apps & coaching offers for UGC Operators. Tap Apply to join the
              live class funnel.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                asChild
                className="h-11 rounded-full px-6 shadow-[0_10px_28px_rgba(212,175,99,0.22)]"
              >
                <a href={FUNNEL_URL}>Apply now</a>
              </Button>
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

        {filtered.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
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
      </main>

      <SiteFooter />
    </div>
  )
}
