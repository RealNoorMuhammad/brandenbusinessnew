import { useEffect } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SiteFooter from '@/components/SiteFooter'
import { Button } from '@/components/ui/button'
import { legalPages } from '@/data/legalPages'

export default function LegalPage() {
  const { pathname } = useLocation()
  const slug = pathname.replace(/^\//, '')
  const page = legalPages[slug]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [slug])

  if (!page) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="min-h-dvh bg-[var(--color-cream)] text-[var(--color-operator)]">
      <header className="border-b border-[var(--color-operator)]/10 bg-[var(--color-cream)]">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-[var(--color-operator)]/70 transition hover:text-[var(--color-operator)]">
            <ArrowLeft className="h-4 w-4" />
            Back to board
          </Link>
          <div className="flex items-baseline gap-1.5">
            <span className="headline text-sm tracking-[0.06em]">Brand Operator</span>
            <span className="font-script text-lg leading-none text-[var(--color-gold)]">
              Academy
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-operator)]/55">
          Updated {page.updated}
        </p>
        <h1 className="headline mt-3 text-3xl text-[var(--color-operator)] sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--color-operator)]/75 sm:text-base">
          Brand Operator Academy | The UGC Network
        </p>

        <div className="mt-10 space-y-8">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-semibold tracking-tight text-[var(--color-operator)]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--color-operator)]/80 sm:text-[15px]">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12">
          <Button asChild>
            <Link to="/">Return to opportunity board</Link>
          </Button>
        </div>
      </main>

      <SiteFooter compact />
    </div>
  )
}
