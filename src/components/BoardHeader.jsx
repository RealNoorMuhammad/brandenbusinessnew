import { useState } from 'react'
import {
  Briefcase,
  ChevronDown,
  Search,
  ShieldCheck,
  ShieldOff,
  SlidersHorizontal,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import SortMenu from '@/components/SortMenu'
import { cn } from '@/lib/utils'
import {
  EXPERIENCE_FILTERS,
  OFFER_TYPE_FILTERS,
  ROLE_FILTERS,
} from '@/data/offers'

function Chip({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition',
        active
          ? 'border-[var(--color-gold)]/55 bg-[var(--color-gold)]/15 text-[var(--color-gold)] shadow-[0_0_0_1px_rgba(212,175,99,0.12)]'
          : 'border-[var(--color-cream)]/12 bg-[var(--color-cream)]/[0.03] text-[var(--color-muted)] hover:border-[var(--color-cream)]/25 hover:text-[var(--color-cream)]',
      )}
    >
      {children}
    </button>
  )
}

function ChipRow({ label, children, className }) {
  return (
    <div className={cn('flex min-w-0 items-center gap-3', className)}>
      {label ? (
        <span className="hidden w-14 shrink-0 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)] lg:block">
          {label}
        </span>
      ) : null}
      <div className="-mx-1 flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:overflow-visible">
        {children}
      </div>
    </div>
  )
}

export default function BoardHeader({
  unlocked,
  search,
  setSearch,
  sort,
  setSort,
  roles,
  setRoles,
  offerTypes,
  setOfferTypes,
  experiences,
  setExperiences,
  resultCount,
  totalCount,
  onResetAccess,
}) {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const activeFilterCount = roles.length + offerTypes.length + experiences.length

  function toggle(list, value, setter) {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value],
    )
  }

  return (
    <header className="board-header sticky top-0 z-30 border-b border-[var(--color-cream)]/10 bg-[var(--color-night)]/92 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-7xl px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        {/* Brand + actions */}
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-baseline gap-x-1.5 sm:gap-x-2">
              <p className="headline text-[15px] leading-none text-[var(--color-cream)] sm:text-xl">
                Brand Operator
              </p>
              <p className="font-script text-[1.35rem] leading-none text-[var(--color-gold)] sm:text-[1.75rem]">
                Academy
              </p>
            </div>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[var(--color-gold)]/70 sm:text-[11px] sm:tracking-[0.2em]">
              The UGC Network
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                'gap-1.5 px-2.5 py-1',
                unlocked
                  ? 'border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 text-[var(--color-gold)]'
                  : 'border-[var(--color-cream)]/15 text-[var(--color-muted)]',
              )}
            >
              {unlocked ? (
                <ShieldCheck className="h-3.5 w-3.5" />
              ) : (
                <ShieldOff className="h-3.5 w-3.5" />
              )}
              <span className="sm:hidden">{unlocked ? 'Member' : 'Public'}</span>
              <span className="hidden sm:inline">
                {unlocked ? 'Member access' : 'Public preview'}
              </span>
            </Badge>
            {unlocked && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onResetAccess}
                className="h-8 px-2 text-[11px] text-[var(--color-muted)]"
              >
                Reset
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              className="hidden h-9 rounded-full px-4 shadow-[0_8px_24px_rgba(212,175,99,0.22)] sm:inline-flex"
            >
              <Briefcase className="h-4 w-4" />
              Post an offer
            </Button>
          </div>
        </div>

        {/* Desktop control deck */}
        <div className="mt-4 hidden lg:block">
          <div className="rounded-2xl border border-[var(--color-gold)]/15 bg-gradient-to-br from-[var(--color-panel)]/90 via-[var(--color-operator)]/35 to-[var(--color-night)]/80 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.28)] ring-1 ring-[var(--color-cream)]/[0.04]">
            <div className="flex items-center gap-3">
              <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-gold)]/70" />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search apps, coaching, roles..."
                  className="h-11 rounded-full border-[var(--color-cream)]/10 bg-[var(--color-night)]/55 pl-10 pr-4 shadow-inner focus-visible:border-[var(--color-gold)]/45"
                />
              </div>
              <SortMenu value={sort} onChange={setSort} className="w-[180px] shrink-0" />
              <div className="h-8 w-px shrink-0 bg-[var(--color-cream)]/10" />
              <p className="shrink-0 text-xs text-[var(--color-muted)]">
                <span className="font-medium text-[var(--color-cream)]">
                  {resultCount}
                </span>{' '}
                of {totalCount}
                {!unlocked ? ' · webinar unlock' : ' offers'}
              </p>
            </div>

            <div className="mt-3.5 space-y-2.5 border-t border-[var(--color-cream)]/8 pt-3.5">
              <ChipRow label="Roles">
                {ROLE_FILTERS.map((role) => (
                  <Chip
                    key={role}
                    active={roles.includes(role)}
                    onClick={() => toggle(roles, role, setRoles)}
                  >
                    {role}
                  </Chip>
                ))}
              </ChipRow>
              <ChipRow label="Type">
                {OFFER_TYPE_FILTERS.map((type) => (
                  <Chip
                    key={type}
                    active={offerTypes.includes(type)}
                    onClick={() => toggle(offerTypes, type, setOfferTypes)}
                  >
                    {type}
                  </Chip>
                ))}
                {EXPERIENCE_FILTERS.map((exp) => (
                  <Chip
                    key={exp}
                    active={experiences.includes(exp)}
                    onClick={() => toggle(experiences, exp, setExperiences)}
                  >
                    {exp}
                  </Chip>
                ))}
              </ChipRow>
            </div>
          </div>
        </div>

        {/* Mobile / tablet controls */}
        <div className="mt-3 flex flex-col gap-2.5 lg:hidden">
          <div className="relative min-w-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search apps, coaching, roles..."
              className="h-11 rounded-full pl-9 sm:h-10"
            />
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
            <SortMenu value={sort} onChange={setSort} className="w-full" />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="h-10 rounded-full px-3"
              onClick={() => setFiltersOpen((open) => !open)}
              aria-expanded={filtersOpen}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span className="hidden sm:inline">Filters</span>
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-[var(--color-gold)] px-1.5 text-[10px] font-semibold text-[var(--color-night)]">
                  {activeFilterCount}
                </span>
              )}
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition',
                  filtersOpen && 'rotate-180',
                )}
              />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="hidden h-10 rounded-full px-3 sm:inline-flex"
            >
              <Briefcase className="h-4 w-4" />
              Post
            </Button>
          </div>

          <div
            className={cn(
              'flex-col gap-2.5 rounded-2xl border border-[var(--color-cream)]/10 bg-[var(--color-panel)]/50 p-3',
              filtersOpen ? 'flex' : 'hidden',
            )}
          >
            <ChipRow>
              {ROLE_FILTERS.map((role) => (
                <Chip
                  key={role}
                  active={roles.includes(role)}
                  onClick={() => toggle(roles, role, setRoles)}
                >
                  {role}
                </Chip>
              ))}
            </ChipRow>
            <ChipRow>
              {OFFER_TYPE_FILTERS.map((type) => (
                <Chip
                  key={type}
                  active={offerTypes.includes(type)}
                  onClick={() => toggle(offerTypes, type, setOfferTypes)}
                >
                  {type}
                </Chip>
              ))}
              {EXPERIENCE_FILTERS.map((exp) => (
                <Chip
                  key={exp}
                  active={experiences.includes(exp)}
                  onClick={() => toggle(experiences, exp, setExperiences)}
                >
                  {exp}
                </Chip>
              ))}
            </ChipRow>
          </div>

          <p className="text-[11px] leading-relaxed text-[var(--color-muted)] sm:text-xs">
            {resultCount} of {totalCount}
            {!unlocked ? ' · unlock details via webinar opt-in' : ' offers'}
          </p>
        </div>
      </div>
    </header>
  )
}
