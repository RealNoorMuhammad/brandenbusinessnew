import { motion } from 'framer-motion'
import { ChevronDown, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { matchTone } from '@/data/offers'

function Metric({ label, value, emphasize = false }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-muted)]">
        {label}
      </p>
      <p
        className={cn(
          'mt-1 truncate text-sm font-medium',
          emphasize ? 'text-[var(--color-gold)]' : 'text-[var(--color-cream)]',
        )}
      >
        {value}
      </p>
    </div>
  )
}

export default function OfferCard({ offer, unlocked, index, onOpen }) {
  return (
    <motion.button
      type="button"
      layout
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.24) }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.985 }}
      onClick={() => onOpen(offer)}
      className="offer-card group relative w-full overflow-hidden rounded-[1.35rem] border border-[var(--color-cream)]/10 bg-[linear-gradient(165deg,rgba(23,64,47,0.78)_0%,rgba(14,21,18,0.97)_48%,rgba(19,38,29,1)_100%)] text-left shadow-[0_18px_44px_rgba(0,0,0,0.38)] transition duration-300 hover:border-[var(--color-gold)]/45 hover:shadow-[0_28px_70px_rgba(212,175,99,0.18)]"
    >
      <span className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#d4af63] via-[#c4a05a] to-[#17402f]" />
      <span className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[var(--color-gold)]/14 blur-3xl transition duration-500 group-hover:bg-[var(--color-gold)]/24" />
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/45 to-transparent" />

      <div className="relative flex flex-col gap-4 p-4 sm:p-5">
        {/* Top: type + match + lock */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[var(--color-cream)]/12 bg-black/20 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
              {offer.offerType}
            </span>
            <span
              className={cn(
                'rounded-full border px-2.5 py-0.5 text-[10px] font-medium',
                matchTone(offer.match),
              )}
            >
              {offer.match}
            </span>
          </div>
          {!unlocked && (
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-gold)]/35 bg-[var(--color-night)]/70 text-[var(--color-gold)]">
              <Lock className="h-3.5 w-3.5" />
            </span>
          )}
        </div>

        {/* Tranchi-style hero price */}
        <div>
          <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--color-muted)]">
            Operator pay
          </p>
          <div className="mt-1 flex flex-wrap items-end gap-x-2 gap-y-1">
            <p className="font-display text-[2.35rem] font-semibold leading-none tracking-tight text-[var(--color-gold)] sm:text-[2.6rem]">
              {offer.payLabel}
            </p>
            <p className="pb-1 text-sm text-[var(--color-muted)]">{offer.payNote}</p>
          </div>
          <h3 className="mt-3 font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--color-cream)] sm:text-[1.45rem]">
            {offer.roleHighlight}
            <span className="font-sans text-[0.7em] font-normal tracking-normal text-[var(--color-muted)]">
              {' '}
              · {offer.niche}
            </span>
          </h3>
        </div>

        {/* Metric strip like Tranchi rent / cashflow */}
        <div className="grid grid-cols-3 gap-3 rounded-xl border border-[var(--color-cream)]/10 bg-black/25 px-3 py-3">
          <Metric label="Revenue" value={offer.revenue} emphasize />
          <Metric label="Hours" value={offer.hours} />
          <Metric label="Type" value={offer.commitment} />
        </div>

        {/* Locked opportunity block */}
        <div
          className={cn(
            'relative min-h-[72px] overflow-hidden rounded-xl border px-3.5 py-3',
            unlocked
              ? 'border-[var(--color-cream)]/10 bg-black/20'
              : 'offer-frost border-[var(--color-gold)]/20 bg-[var(--color-night)]/50',
          )}
        >
          {!unlocked && (
            <div className="pointer-events-none absolute inset-0 offer-shimmer" />
          )}

          <div
            className={cn(
              'relative z-[1]',
              !unlocked && 'select-none blur-[9px]',
            )}
          >
            <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--color-muted)]">
              Opportunity
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--color-cream)]">
              {offer.offerName}
            </p>
            <p className="mt-1 text-xs text-[var(--color-muted)]">{offer.business}</p>
          </div>

          {!unlocked && (
            <div className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-night)]/88 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-gold)] shadow-lg backdrop-blur-md">
                <Lock className="h-3 w-3" />
                Unlock to view
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[var(--color-cream)]/10 pt-3">
          <p className="text-xs text-[var(--color-muted)]">{offer.postedLabel}</p>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-cream)]/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-[var(--color-cream)]/85 transition group-hover:border-[var(--color-gold)]/35 group-hover:text-[var(--color-gold)]">
            Details & apply
            <ChevronDown className="h-3.5 w-3.5 transition group-hover:translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.button>
  )
}
