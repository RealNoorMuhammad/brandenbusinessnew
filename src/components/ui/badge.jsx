import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-[var(--color-cream)]/10 text-[var(--color-cream)]',
        outline: 'border-[var(--color-cream)]/15 text-[var(--color-muted)]',
        accent:
          'border-[var(--color-gold)]/35 bg-[var(--color-gold)]/15 text-[var(--color-gold)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
