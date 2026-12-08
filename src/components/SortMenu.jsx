import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SORT_OPTIONS } from '@/data/offers'

export default function SortMenu({ value, onChange, className }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const selected = SORT_OPTIONS.find((option) => option.value === value) || SORT_OPTIONS[0]

  useEffect(() => {
    if (!open) return undefined

    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }

    function onKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className={cn('relative min-w-0', className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          'inline-flex h-10 w-full items-center justify-between gap-2 rounded-full border px-3 text-sm transition sm:px-4',
          open
            ? 'border-[var(--color-gold)]/50 bg-[var(--color-gold)]/10 text-[var(--color-cream)]'
            : 'border-[var(--color-cream)]/12 bg-[var(--color-night)]/60 text-[var(--color-cream)] hover:border-[var(--color-cream)]/25',
        )}
      >
        <span className="truncate">{selected.label}</span>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-[var(--color-gold)] transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 z-[80] mt-2 min-w-[180px] overflow-hidden rounded-2xl border border-[var(--color-gold)]/20 bg-[var(--color-panel)] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:left-auto sm:right-0"
          >
            {SORT_OPTIONS.map((option) => {
              const active = option.value === value
              return (
                <li key={option.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChange(option.value)
                      setOpen(false)
                    }}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition',
                      active
                        ? 'bg-[var(--color-operator)] text-[var(--color-gold)]'
                        : 'text-[var(--color-cream)] hover:bg-[var(--color-cream)]/5',
                    )}
                  >
                    {option.label}
                    {active && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
