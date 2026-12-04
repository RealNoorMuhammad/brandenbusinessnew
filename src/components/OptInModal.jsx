import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function OptInModal({ open, onOpenChange, onUnlock }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    window.setTimeout(() => {
      onUnlock({ name, email })
      setSubmitting(false)
      setName('')
      setEmail('')
    }, 450)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[var(--color-gold)]">
            <Sparkles className="h-3.5 w-3.5" />
            Free webinar
          </div>
          <DialogHeader>
            <DialogTitle>Unlock the operator board</DialogTitle>
            <DialogDescription>
              Public preview keeps contacts and offer details blurred. Join the
              Brand Operator Academy webinar opt-in to unlock member access on
              this device.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="mt-5 grid gap-3">
            <label className="grid gap-1.5 text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">
              Name
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                required
                autoComplete="name"
              />
            </label>
            <label className="grid gap-1.5 text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">
              Email
              <Input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@studio.com"
                required
                autoComplete="email"
              />
            </label>
            <Button type="submit" className="mt-2 w-full" disabled={submitting}>
              {submitting ? 'Unlocking…' : 'Save my seat & unlock'}
            </Button>
            <p className="text-center text-[11px] text-[var(--color-muted)]">
              Demo only — nothing is emailed. Access is stored in this browser.
            </p>
          </form>
        </motion.div>
      </DialogContent>
    </Dialog>
  )
}
