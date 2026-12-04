import { motion } from 'framer-motion'
import { ChevronDown, Lock, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { matchTone, roleAccent } from '@/data/offers'

export default function OfferCard({ offer, unlocked, index, onOpen }) {
  const accent = roleAccent[offer.roleFamily]
  const restTitle = offer.title.replace(offer.roleHighlight, '').trim()

  return (
    <motion.button
      type="button"
      layout
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.24) }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      onClick={() => onOpen(offer)}
      className="offer-card group relative w-full overflow-hidden rounded-2xl border border-[var(--color-cream)]/10 bg-[linear-gradient(165deg,rgba(23,64,47,0.7)_0%,rgba(14,21,18,0.96)_52%,rgba(19,38,29,1)_100%)] text-left shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition duration-300 hover:border-[var(--color-gold)]/45 hover:shadow-[0_26px_70px_rgba(212,175,99,0.16)]"
    >
      <span
        className={cn(
          'absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b',
          accent.rail,
        )}
      />
      <span className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-[var(--color-gold)]/12 blur-3xl transition duration-500 group-hover:bg-[var(--color-gold)]/22" />
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)]/40 to-transparent opacity-70" />

      <div className="relative flex flex-col gap-4 p-4 sm:gap-5 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                {offer.offerType}
              </p>
              <span
                className={cn(
                  'rounded-full border px-2 py-0.5 text-[10px] font-medium',
                  matchTone(offer.match),
                )}
              >
                {offer.match}
              </span>
            </div>
            <h3 className="mt-2 font-display text-[1.45rem] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--color-cream)] sm:text-[1.65rem]">
              <span className={accent.text}>{offer.roleHighlight}</span>
            </h3>
            <p
              className={cn(
                'mt-2 text-sm leading-snug text-[var(--color-muted)]',
                !unlocked && 'max-w-[85%] blur-[6px] select-none',
              )}
            >
              {restTitle}
            </p>
          </div>

          <div className="shrink-0 text-right">
            <p className="font-display text-[1.85rem] font-semibold leading-none tracking-tight text-[var(--color-gold)] sm:text-[2.1rem]">
              {offer.payLabel}
            </p>
            <p className="mt-1 text-[11px] text-[var(--color-muted)]">
              {offer.payNote}
            </p>
          </div>
        </div>

        <div
          className={cn(
            'relative min-h-[76px] overflow-hidden rounded-xl border px-3.5 py-3',
            unlocked
              ? 'border-[var(--color-cream)]/10 bg-black/25'
              : 'offer-frost border-[var(--color-gold)]/20 bg-[var(--color-night)]/45',
          )}
        >
          {!unlocked && <div className="pointer-events-none absolute inset-0 offer-shimmer" />}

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
            <p className="mt-1 text-xs text-[var(--color-muted)]">{offer.revenue}</p>
          </div>

          {!unlocked && (
            <div className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-night)]/85 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-gold)] shadow-lg backdrop-blur-md">
                <Lock className="h-3 w-3" />
                Unlock to view
              </span>
            </div>
          )}

          {unlocked && (
            <div className="pointer-events-none absolute right-3 top-3 z-[2]">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-emerald-300">
                <Sparkles className="h-3 w-3" />
                Open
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
