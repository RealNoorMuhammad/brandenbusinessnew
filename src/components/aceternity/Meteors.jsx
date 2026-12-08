import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function Meteors({ number = 14, className }) {
  const meteors = useMemo(
    () =>
      Array.from({ length: number }, (_, index) => {
        const meteorCount = number
        const position = index * (900 / meteorCount) - 450
        return {
          id: index,
          left: position,
          delay: (index % 7) * 0.55,
          duration: 5 + (index % 5),
        }
      }),
    [number],
  )

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {meteors.map((meteor) => (
        <span
          key={meteor.id}
          className={cn(
            'animate-meteor-effect absolute h-0.5 w-0.5 rotate-[215deg] rounded-full bg-[var(--color-gold)] shadow-[0_0_0_1px_rgba(243,234,215,0.08)]',
            'before:absolute before:top-1/2 before:h-px before:w-[55px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-[var(--color-gold)] before:to-transparent before:content-[""]',
            className,
          )}
          style={{
            top: '-40px',
            left: `${meteor.left}px`,
            animationDelay: `${meteor.delay}s`,
            animationDuration: `${meteor.duration}s`,
          }}
        />
      ))}
    </motion.div>
  )
}
