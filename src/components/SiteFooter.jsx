import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { footerLinks } from '@/data/legalPages'

export default function SiteFooter({ compact = false }) {
  const primaryLinks = footerLinks.filter((link) => !link.stacked)
  const stackedLinks = footerLinks.filter((link) => link.stacked)

  return (
    <footer
      className={cn(
        'relative z-10 border-t border-[var(--color-operator)]/10 bg-[var(--color-cream)] text-[var(--color-operator)]',
        compact ? 'mt-0' : 'mt-10',
      )}
    >
      <div
        className={cn(
          'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8',
          compact ? 'py-8 sm:py-10' : 'py-10 sm:py-14',
        )}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-operator)] text-[var(--color-gold)]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
                <rect x="2" y="9" width="2.5" height="5" rx="0.5" />
                <rect x="6.75" y="5" width="2.5" height="9" rx="0.5" />
                <rect x="11.5" y="2" width="2.5" height="12" rx="0.5" />
              </svg>
            </span>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="headline text-base tracking-[0.06em]">
                  Brand Operator
                </span>
                <span className="font-script text-xl leading-none text-[var(--color-gold)]">
                  Academy
                </span>
              </div>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[var(--color-operator)]/55">
                The UGC Network
              </p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--color-operator)]/70 sm:text-right">
            Training & placing top-producing Brand Operators.
          </p>
        </div>

        {!compact && (
          <div className="mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-[var(--color-operator)]/80">
            <p>
              Brand Operator Academy | The UGC Network lists app and coaching
              offer roles for Brand Operators. Full listings and hiring contacts
              are for members.
            </p>
            <p>
              Brand Operator Academy does not promise or guarantee your financial
              success, nor warrant any earning claims made for our products or
              partner offers. Your results will vary and depend on many factors
              that are unique to you including work ethic, commitment, and
              consistency. All business entails risk as well as consistent effort
              and action.
            </p>
            <p>
              Compensation figures stated or implied are examples from demo
              listings or reported offer structures. Please understand these
              results are not typical. We are using these as examples of what is
              possible when you commit and take consistent action. We do not
              guarantee any earnings because your results will vary and depend on
              many factors, including but not limited to your background,
              experience, and work ethic.
            </p>
          </div>
        )}

        <div className="mt-8 border-t border-[var(--color-operator)]/10 pt-6">
          <nav
            aria-label="Legal"
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2"
          >
            {primaryLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm underline decoration-[var(--color-operator)]/25 underline-offset-4 transition hover:decoration-[var(--color-gold)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 sm:mt-4">
            {stackedLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm underline decoration-[var(--color-operator)]/25 underline-offset-4 transition hover:decoration-[var(--color-gold)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs text-[var(--color-operator)]/60">
            © {new Date().getFullYear()} Brand Operator Academy. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
