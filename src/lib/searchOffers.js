const SYNONYMS = {
  ugc: ['ugc', 'operator', 'ugc operator', 'brand operator'],
  operator: ['ugc operator', 'operator', 'brand operator'],
  fba: ['amazon', 'fba', 'amazon fba'],
  amazon: ['amazon', 'fba'],
  fitness: ['fitness', 'health'],
  coach: ['coaching', 'coach'],
  coaching: ['coaching', 'coach'],
  app: ['app', 'apps', 'saas'],
  editor: ['editor', 'editors'],
  manager: ['manager', 'managers'],
  creator: ['creator', 'creators'],
}

function normalize(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9$%+./\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function offerSearchText(offer) {
  return normalize(
    [
      offer.title,
      offer.roleHighlight,
      offer.offerName,
      offer.offerType,
      offer.roles?.join(' '),
      offer.niche,
      offer.contact,
      offer.business,
      offer.notes,
      offer.experience,
      offer.hours,
      offer.commitment,
      offer.payLabel,
      offer.payNote,
      offer.revenue,
      offer.experienceReq,
      offer.contactLink,
    ].join(' '),
  )
}

function expandToken(token) {
  const related = SYNONYMS[token]
  return related ? [token, ...related] : [token]
}

function hasWord(haystack, token) {
  if (!token) return true
  // Short tokens need word boundaries so "ds" doesn't hit "days"
  if (token.length <= 2) {
    return new RegExp(`(^|\\s)${token}(?=\\s|$)`).test(haystack)
  }
  return haystack.includes(token)
}

function tokenMatches(haystack, token) {
  if (!token) return true
  if (hasWord(haystack, token)) return true

  // Allow compact matches like "fba" against "amazon fba coaching"
  if (token.length > 2) {
    const compact = haystack.replace(/\s+/g, '')
    if (compact.includes(token.replace(/\s+/g, ''))) return true
  }

  return expandToken(token).some((variant) => hasWord(haystack, variant))
}

/**
 * Returns true when the offer matches the free-text query.
 * Supports multi-word queries: every word must match somewhere.
 */
export function offerMatchesQuery(offer, rawQuery) {
  const query = normalize(rawQuery)
  if (!query) return true

  const haystack = offerSearchText(offer)
  const tokens = query.split(' ').filter(Boolean)

  // Multi-word phrase: prefer direct phrase match for longer queries
  if (query.length > 2 && haystack.includes(query)) return true

  return tokens.every((token) => tokenMatches(haystack, token))
}
