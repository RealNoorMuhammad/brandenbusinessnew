import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { footerLinks } from '@/data/legalPages'
import { FUNNEL_URL } from '@/lib/funnel'
import { scrollToTop } from '@/lib/smoothScroll'

const linkClass =
  'w-fit text-sm text-[var(--color-cream)]/78 underline decoration-transparent underline-offset-[5px] transition hover:text-[var(--color-gold)] hover:decoration-[var(--color-gold)]/70 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]/50'

const signals = ['Apps', 'Coaching', 'Member listings']

function FooterLink({ to, children }) {
  const { pathname } = useLocation()
  const current = pathname === to

  return (
    <Link
      to={to}
      aria-current={current ? 'page' : undefined}
      className={cn(
        linkClass,
        current && 'text-[var(--color-gold)] decoration-[var(--color-gold)]/50',
      )}
    >
      {children}
    </Link>
  )
}

export default function SiteFooter({ compact = false }) {
  const primaryLinks = footerLinks.filter((link) => !link.stacked)
  const stackedLinks = footerLinks.filter((link) => link.stacked)

  return (
    <footer
      className={cn(
        'relative z-10 overflow-hidden text-[var(--color-cream)]',
        compact ? 'mt-0' : 'mt-16 sm:mt-24',
      )}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(880px_420px_at_0%_0%,rgba(23,64,47,0.92),transparent_58%),radial-gradient(520px_320px_at_100%_110%,rgba(212,175,99,0.14),transparent_52%),linear-gradient(180deg,#101916_0%,#090e0c_100%)]"
        aria-hidden="true"
      />
      <p
        className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[28vw] font-semibold uppercase leading-none tracking-[-0.04em] text-[var(--color-cream)]/[0.035] sm:text-[18vw]"
        aria-hidden="true"
      >
        Operator
      </p>

      <div
        className={cn(
          'relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8',
          compact ? 'py-12 sm:py-14' : 'py-14 sm:py-20',
        )}
      >
        <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--color-gold)]">
          The UGC Network
        </p>

        <h2 className="mt-8 max-w-full sm:mt-10">
          <span className="headline block whitespace-nowrap text-[clamp(1.7rem,8.4vw,5rem)] leading-[0.9] text-[var(--color-cream)]">
            Brand Operator
          </span>
          <span className="mt-2 block pl-1 font-script text-[clamp(3.2rem,10vw,7.75rem)] leading-none text-[var(--color-gold)] sm:pl-2">
            Academy
          </span>
        </h2>

        <div className="mt-8 grid gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="max-w-sm font-display text-[1.35rem] font-medium leading-snug text-[var(--color-cream)] sm:text-[1.6rem]">
              Training & placing top-producing Brand Operators.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-cream)]/68">
              App and coaching roles for UGC Operators. Full listings and hiring
              contacts are for members.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {signals.map((signal) => (
                <li
                  key={signal}
                  className="rounded-full border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/[0.06] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[var(--color-gold)]"
                >
                  {signal}
                </li>
              ))}
            </ul>

            <Button
              asChild
              className="mt-7 h-11 rounded-full px-6 shadow-[0_10px_28px_rgba(212,175,99,0.22)]"
            >
              <a href={FUNNEL_URL}>
                Apply
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          </div>

          <nav aria-label="Board" className="lg:col-span-3 lg:pt-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
              The board
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <FooterLink to="/">Opportunity board</FooterLink>
              </li>
              <li>
                <a href={FUNNEL_URL} className={cn(linkClass, 'inline-flex items-center gap-1.5')}>
                  Live class
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal" className="lg:col-span-4 lg:pt-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Policies
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              {primaryLinks.map((link) => (
                <li key={link.to}>
                  <FooterLink to={link.to}>{link.label}</FooterLink>
                </li>
              ))}
              {stackedLinks.map((link) => (
                <li key={link.to} className="pt-1">
                  <FooterLink to={link.to}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {!compact && (
          <div className="mt-12 rounded-2xl border border-[var(--color-cream)]/10 bg-[var(--color-cream)]/[0.035] p-5 sm:p-6">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-gold)]">
              Earnings notice
            </p>
            <div className="mt-3 grid gap-3 text-xs leading-relaxed text-[var(--color-cream)]/72 md:grid-cols-2 md:gap-8">
              <p>
                Brand Operator Academy does not promise or guarantee your financial
                success, nor warrant any earning claims made for our products or
                partner offers. Your results will vary and depend on many factors
                that are unique to you including work ethic, commitment, and
                consistency. All business entails risk as well as consistent effort
                and action.
              </p>
              <p>
                Compensation figures stated or implied reflect reported offer
                structures and examples of what is possible when you commit and
                take consistent action. We do not guarantee any earnings because
                your results will vary and depend on many factors, including but
                not limited to your background, experience, and work ethic.
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--color-cream)]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--color-cream)]/55">
            © {new Date().getFullYear()} Brand Operator Academy. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => scrollToTop()}
            className="w-fit text-xs uppercase tracking-[0.16em] text-[var(--color-cream)]/55 underline decoration-transparent underline-offset-4 transition hover:text-[var(--color-gold)] hover:decoration-[var(--color-gold)]/70 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]/50"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
