import { forwardRef } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]/50 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--color-gold)] text-[var(--color-night)] hover:bg-[var(--color-accent-2)]',
        secondary:
          'bg-[var(--color-operator)] text-[var(--color-cream)] border border-[var(--color-gold)]/25 hover:border-[var(--color-gold)]/50',
        ghost:
          'text-[var(--color-muted)] hover:bg-white/5 hover:text-[var(--color-cream)]',
        outline:
          'border border-[var(--color-gold)]/35 bg-transparent text-[var(--color-cream)] hover:bg-[var(--color-gold)]/10',
        soft: 'bg-[var(--color-cream)] text-[var(--color-night)] hover:bg-white',
        danger: 'bg-[#8b2e2e] text-[var(--color-cream)] hover:bg-[#a03838]',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-11 rounded-md px-6',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

const Button = forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
