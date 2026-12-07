import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Bookmark,
  EyeOff,
  ExternalLink,
  Flag,
  Lock,
  Sparkles,
} from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { roleAccent } from '@/data/offers'
import { openWebinarSignup, WEBINAR_REGISTER_URL } from '@/lib/webinar'

function MetaLabel({ children }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-muted)]">
      {children}
    </p>
  )
}

function Gate({ locked, children, className }) {
  return (
    <span className={cn(locked && 'blur-lock inline-block align-top', className)}>
      {children}
    </span>
  )
}

function WebinarGate({ onUnlock, locked }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [joined, setJoined] = useState(!locked)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    window.setTimeout(() => {
      onUnlock({ name, email })
      setJoined(true)
      setSubmitting(false)
    }, 400)
  }

  if (joined && !locked) {
    return (
      <div className="rounded-2xl border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 p-5">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[var(--color-gold)]">
          <Sparkles className="h-3.5 w-3.5" />
          Live class
        </div>
        <p className="headline text-xl text-[var(--color-cream)]">
          You&apos;re signed up
        </p>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Seat saved for the live class webinar. Full opportunity details are
          unlocked below.
        </p>
      </div>
    )
  }

  return (
    <div
      id="live-class-signup"
      className="rounded-2xl border border-[var(--color-gold)]/30 bg-[var(--color-night)]/95 p-5 shadow-2xl backdrop-blur-md"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[var(--color-gold)]">
        <Sparkles className="h-3.5 w-3.5" />
        Live class webinar
      </div>
      <p className="headline text-xl text-[var(--color-cream)]">
        Sign up to join
      </p>
      <p className="mt-2 text-sm text-[var(--color-muted)]">
        Register on Zoom for the live class webinar. After you sign up, unlock
        the board below to see full opportunity details.
      </p>
      <Button
        type="button"
        className="mt-4 w-full"
        size="lg"
        onClick={openWebinarSignup}
      >
        Join live class on Zoom
        <ExternalLink className="h-4 w-4" />
      </Button>
      <a
        href={WEBINAR_REGISTER_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 block truncate text-center text-[11px] text-[var(--color-gold)]/80 hover:underline"
      >
        Open Zoom registration
      </a>
      <form onSubmit={handleSubmit} className="mt-5 grid gap-3 border-t border-[var(--color-cream)]/10 pt-4">
        <p className="text-xs text-[var(--color-muted)]">
          Already registered? Unlock this board:
        </p>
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
        <Button type="submit" variant="secondary" className="w-full" disabled={submitting}>
          {submitting ? 'Unlocking…' : 'I’ve registered — unlock board'}
        </Button>
      </form>
    </div>
  )
}

export default function OfferDetail({
  offer,
  open,
  onOpenChange,
  locked = false,
  onUnlock,
}) {
  if (!offer) return null

  const accent = roleAccent[offer.roleFamily] || roleAccent.operator

  function guard(event) {
    if (!locked) return
    event.preventDefault()
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="overflow-y-auto p-0 sm:max-w-lg">
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex min-h-full flex-col"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--color-cream)]/10 px-4 py-3 pr-12 sm:px-5 sm:py-4 sm:pr-14">
            <Button type="button" size="sm" variant="danger" onClick={guard}>
              <Bookmark className="h-4 w-4" />
              <span className="hidden min-[380px]:inline">Save for Later</span>
              <span className="min-[380px]:hidden">Save</span>
            </Button>
            <div className="flex items-center gap-0.5 sm:gap-1">
              <Button type="button" variant="ghost" size="sm" onClick={guard}>
                <EyeOff className="h-4 w-4" />
                <span className="hidden sm:inline">Not Interested</span>
              </Button>
              <Button type="button" variant="ghost" size="sm" onClick={guard}>
                <Flag className="h-4 w-4" />
                <span className="hidden sm:inline">Report Issue</span>
              </Button>
            </div>
          </div>

          <div className="relative z-30 border-b border-[var(--color-gold)]/20 bg-[var(--color-night)]/40 px-3 py-3 sm:px-5 sm:py-4">
            <WebinarGate locked={locked} onUnlock={onUnlock} />
          </div>

          <SheetHeader className="border-b border-[var(--color-cream)]/10">
            <SheetTitle className="font-display text-2xl font-semibold tracking-tight text-[var(--color-cream)] normal-case">
              <Gate locked={locked}>{offer.offerName}</Gate>
            </SheetTitle>
            <SheetDescription>
              <Gate locked={locked}>{offer.contact}</Gate>
            </SheetDescription>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge className="border border-sky-500/35 bg-sky-500/15 text-sky-200">
                {offer.experience}
              </Badge>
              <Badge className="border border-indigo-500/35 bg-indigo-500/15 text-indigo-200">
                {offer.hours}
              </Badge>
              <Badge className="border border-emerald-500/35 bg-emerald-500/10 text-emerald-300">
                {offer.commitment}
              </Badge>
              <Badge variant="outline">{offer.niche}</Badge>
              <Badge variant="outline">{offer.offerType}</Badge>
            </div>
          </SheetHeader>

          <div
            className={cn(
              'flex flex-1 flex-col gap-5 p-5',
              locked && 'pointer-events-none select-none',
            )}
          >
            <div>
              <MetaLabel>Compensation</MetaLabel>
              <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-[var(--color-cream)]/10 bg-black/20 px-4 py-3.5">
                <span className={cn('text-sm font-medium', accent.text)}>
                  {offer.roles[0]}
                </span>
                <span className="text-right font-display text-xl font-semibold leading-none text-[var(--color-cream)]">
                  <Gate locked={locked}>
                    Up to {offer.payLabel}
                    <span className="ml-1 font-sans text-xs font-normal text-[var(--color-muted)]">
                      {offer.payNote}
                    </span>
                  </Gate>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-3">
                <div>
                  <MetaLabel>Business</MetaLabel>
                  <p className="mt-1.5 text-sm text-[var(--color-cream)]">
                    <Gate locked={locked}>{offer.business}</Gate>
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  <span className="font-medium text-[var(--color-cream)]">
                    Exp.{' '}
                  </span>
                  <Gate locked={locked}>{offer.experienceReq}</Gate>
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <MetaLabel>Contact</MetaLabel>
                  <p className="mt-1.5 text-sm text-[var(--color-cream)]">
                    <Gate locked={locked}>{offer.contact}</Gate>
                  </p>
                </div>
                <p className="inline-flex items-center gap-1.5 text-sm text-[var(--color-gold)]">
                  <Gate locked={locked}>{offer.contactLink}</Gate>
                  <Lock className={cn('h-3.5 w-3.5', !locked && 'hidden')} />
                  {!locked && <ExternalLink className="h-3.5 w-3.5" />}
                </p>
              </div>
            </div>

            <Separator className="bg-[var(--color-cream)]/10" />

            <div>
              <MetaLabel>Notes</MetaLabel>
              <p className="mt-1.5 text-sm text-[var(--color-cream)]">
                <Gate locked={locked}>{offer.notes}</Gate>
              </p>
            </div>
          </div>

          <div className="sticky bottom-0 border-t border-[var(--color-cream)]/10 bg-[var(--color-panel)]/95 p-5 backdrop-blur">
            <Button
              type="button"
              className="w-full"
              size="lg"
              onClick={openWebinarSignup}
            >
              Join live class on Zoom
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </SheetContent>
    </Sheet>
  )
}
