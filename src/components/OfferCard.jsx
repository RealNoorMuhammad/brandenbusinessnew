import { useEffect, useState } from 'react'
import { Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { matchTone } from '@/data/offers'
import { goToFunnel } from '@/lib/funnel'

export default function OfferCard({ offer }) {
  const [covered, setCovered] = useState(false)

  const offerInfo =
    offer.offerType === 'Coaching'
      ? `Coaching offer · ${offer.offerName.replace(/ Coaching$/, '')}`
      : `App · ${offer.offerName.replace(/ App$/, '')}`

  useEffect(() => {
    if (!covered) return undefined

    function onPointerDown(event) {
      if (!event.target.closest?.(`[data-offer-id="${offer.id}"]`)) {
        setCovered(false)
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [covered, offer.id])

  function handleApply(event) {
    event.preventDefault()
    event.stopPropagation()
    goToFunnel()
  }

  function handleCardTap(event) {
    // Mobile / touch: first tap covers the card with Apply
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return
    }
    if (event.target.closest('button')) return
    setCovered(true)
  }

  return (
    <div
      data-offer-id={offer.id}
      onClick={handleCardTap}
      className={cn(
        'offer-card group relative w-full overflow-hidden rounded-2xl border border-[var(--color-cream)]/12 bg-[linear-gradient(160deg,rgba(19,38,29,0.96),rgba(14,21,18,0.92))] text-left shadow-[0_14px_36px_rgba(0,0,0,0.32)]',
        'sm:transition sm:duration-200 sm:hover:border-[var(--color-gold)]/35 sm:hover:shadow-[0_22px_50px_rgba(212,175,99,0.12)]',
        offer.featured && 'ring-1 ring-[var(--color-gold)]/25',
      )}
    >
      <span className="absolute inset-y-0 left-0 z-[1] w-[3px] bg-gradient-to-b from-[#d4af63] via-[#c4a05a] to-[#17402f]" />

      <div className="relative z-[2] flex flex-col gap-4 p-4 pl-5 sm:gap-5 sm:p-5 sm:pl-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            {offer.featured ? (
              <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[var(--color-gold)]">
                Featured
              </p>
            ) : null}
            <h3 className="font-display text-[1.35rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-gold)] sm:text-[1.5rem]">
              {offer.roleHighlight}
            </h3>
            <p className="mt-2 text-sm leading-snug text-[var(--color-cream)]/90">
              {offerInfo}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
              {offer.revenue}
            </p>
            <div className="mt-2 space-y-1 select-none">
              <p className="max-w-[85%] text-xs text-[var(--color-muted)] blur-[6px]">
                {offer.contact}
              </p>
              <p className="max-w-[90%] text-xs text-[var(--color-gold)]/80 blur-[6px]">
                {offer.contactLink}
              </p>
            </div>
          </div>

          <div className="w-[8.5rem] shrink-0 text-right sm:w-[9.5rem]">
            <p className="font-display text-[1.85rem] font-semibold leading-none tracking-tight text-[var(--color-cream)] sm:text-[2rem]">
              {offer.payLabel}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-[var(--color-muted)]">
              {offer.payNote}
            </p>
            <div className="mt-2.5 flex items-center justify-end gap-1.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5 text-[var(--color-gold)]">
                <Lock className="h-3 w-3" />
              </span>
              <span
                className={cn(
                  'inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-medium',
                  matchTone(offer.match),
                )}
              >
                {offer.match}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[var(--color-cream)]/10 pt-3">
          <p className="text-xs text-[var(--color-muted)]">{offer.postedLabel}</p>
        </div>
      </div>

      {/* Apply only when covered: hover (desktop) or tap (mobile) */}
      <div
        className={cn(
          'absolute inset-0 z-10 flex items-center justify-center bg-[var(--color-night)]/70 backdrop-blur-[2px]',
          covered
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
          'sm:transition sm:duration-200 sm:group-hover:pointer-events-auto sm:group-hover:opacity-100',
        )}
      >
        <button
          type="button"
          onClick={handleApply}
          className="rounded-full bg-[var(--color-gold)] px-8 py-3 text-sm font-semibold tracking-wide text-[var(--color-night)] shadow-[0_12px_40px_rgba(212,175,99,0.35)]"
        >
          Apply
        </button>
      </div>
    </div>
  )
}
