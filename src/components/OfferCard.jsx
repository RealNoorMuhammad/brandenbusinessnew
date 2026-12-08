import { useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { Lock } from 'lucide-react'
import GlowingEffect from '@/components/aceternity/GlowingEffect'
import { cn } from '@/lib/utils'
import { matchTone } from '@/data/offers'
import { goToFunnel } from '@/lib/funnel'

export default function OfferCard({ offer, index }) {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(0, { stiffness: 180, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 180, damping: 18 })

  const offerInfo =
    offer.offerType === 'Coaching'
      ? `Coaching offer · ${offer.offerName.replace(/ Coaching$/, '')}`
      : `App · ${offer.offerName.replace(/ App$/, '')}`

  const spotlightBackground = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(212,175,99,0.18), transparent 55%)`

  function handleApply(event) {
    event.preventDefault()
    event.stopPropagation()
    goToFunnel()
  }

  function handleMouseMove(event) {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    mouseX.set(x)
    mouseY.set(y)
    const px = (x / rect.width) * 2 - 1
    const py = (y / rect.height) * 2 - 1
    rotateX.set(py * -4.5)
    rotateY.set(px * 5.5)
  }

  function handleMouseLeave() {
    setHovered(false)
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10, scale: 0.98 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.24) }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 1000,
      }}
      className={cn(
        'offer-card group relative w-full overflow-hidden rounded-2xl border border-[var(--color-cream)]/12 bg-[linear-gradient(160deg,rgba(19,38,29,0.96),rgba(14,21,18,0.92))] text-left shadow-[0_18px_50px_rgba(0,0,0,0.38)] transition duration-300',
        'hover:border-[var(--color-gold)]/35 hover:shadow-[0_30px_80px_rgba(212,175,99,0.16)]',
        offer.featured && 'ring-1 ring-[var(--color-gold)]/25',
      )}
    >
      <GlowingEffect
        disabled={false}
        glow
        proximity={72}
        inactiveZone={0.01}
        spread={36}
        borderWidth={1.5}
        movementDuration={1.6}
      />

      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBackground }}
      />

      <div
        className={cn(
          'pointer-events-none absolute inset-0 opacity-0 transition duration-500',
          'bg-[radial-gradient(520px_220px_at_10%_0%,rgba(212,175,99,0.14),transparent_55%)]',
          hovered && 'opacity-100',
        )}
        aria-hidden="true"
      />

      <span className="absolute inset-y-0 left-0 z-[1] w-[3px] bg-gradient-to-b from-[#d4af63] via-[#c4a05a] to-[#17402f]" />

      <div
        className="relative z-[2] flex flex-col gap-5 p-4 pl-5 sm:p-5 sm:pl-6"
        style={{ transform: 'translateZ(18px)' }}
      >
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
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5 text-[var(--color-gold)] shadow-[0_0_18px_rgba(212,175,99,0.25)]">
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
          <button
            type="button"
            onClick={handleApply}
            className="inline-flex items-center rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)] px-3 py-1.5 text-xs font-semibold text-[var(--color-night)] transition hover:bg-[var(--color-accent-2)] sm:hidden"
          >
            Apply
          </button>
          <span className="hidden text-xs font-medium text-[var(--color-cream)]/50 sm:inline">
            Hover to apply
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center bg-[var(--color-night)]/70 opacity-0 backdrop-blur-[3px] transition duration-300 group-hover:pointer-events-auto group-hover:opacity-100 sm:flex">
        <button
          type="button"
          onClick={handleApply}
          className="rounded-full bg-[var(--color-gold)] px-8 py-3 text-sm font-semibold tracking-wide text-[var(--color-night)] shadow-[0_12px_40px_rgba(212,175,99,0.45)] transition hover:scale-[1.04] hover:bg-[var(--color-accent-2)]"
        >
          Apply
        </button>
      </div>
    </motion.div>
  )
}
