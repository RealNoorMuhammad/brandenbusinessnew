import { motion } from 'framer-motion'
import { ChevronDown, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { matchTone } from '@/data/offers'

export default function OfferCard({ offer, unlocked, index, onOpen }) {
  const offerInfo =
    offer.offerType === 'Coaching'
      ? `Coaching offer · ${offer.offerName.replace(/ Coaching$/, '')}`
      : `App · ${offer.offerName.replace(/ App$/, '')}`

  return (
    <motion.button
      type="button"
      layout
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.24) }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      onClick={() => onOpen(offer)}
      className="offer-card group relative w-full overflow-hidden rounded-2xl border border-[var(--color-cream)]/10 bg-[var(--color-panel)] text-left shadow-[0_14px_36px_rgba(0,0,0,0.32)] transition duration-300 hover:border-[var(--color-gold)]/40 hover:shadow-[0_22px_55px_rgba(212,175,99,0.14)]"
    >
      <span className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#d4af63] via-[#c4a05a] to-[#17402f]" />

      <div className="relative flex flex-col gap-5 p-4 pl-5 sm:p-5 sm:pl-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-[1.35rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-gold)] sm:text-[1.5rem]">
              {offer.roleHighlight}
            </h3>
            {/* Branden: show offer info under the role */}
            <p className="mt-2 text-sm leading-snug text-[var(--color-cream)]/90">
              {offerInfo}
            </p>
            <p
              className={cn(
                'mt-2 text-xs leading-relaxed text-[var(--color-muted)]',
                !unlocked && 'select-none blur-[6px]',
              )}
            >
              {offer.revenue}
            </p>
          </div>

          <div className="w-[8.5rem] shrink-0 text-right sm:w-[9.5rem]">
            <p className="font-display text-[1.85rem] font-semibold leading-none tracking-tight text-[var(--color-cream)] sm:text-[2rem]">
              {offer.payLabel}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-[var(--color-muted)]">
              {offer.payNote}
            </p>
            <div className="mt-2.5 flex items-center justify-end gap-1.5">
              {!unlocked && (
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--color-gold)]/30 text-[var(--color-gold)]">
                  <Lock className="h-3 w-3" />
                </span>
              )}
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
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-cream)]/85 transition group-hover:text-[var(--color-gold)]">
            More info
            <ChevronDown className="h-3.5 w-3.5 transition group-hover:translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.button>
  )
}
