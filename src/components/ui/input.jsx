import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

const Input = forwardRef(({ className, type = 'text', ...props }, ref) => (
  <input
    type={type}
    className={cn(
      'flex h-10 w-full rounded-md border border-[var(--color-cream)]/12 bg-[var(--color-night)]/60 px-3 py-2 text-sm text-[var(--color-cream)] placeholder:text-[var(--color-cream)]/35 outline-none transition focus-visible:border-[var(--color-gold)]/55 focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]/20 disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    ref={ref}
    {...props}
  />
))
Input.displayName = 'Input'

export { Input }
