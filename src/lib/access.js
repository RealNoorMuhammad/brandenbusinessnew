const ACCESS_KEY = 'uga-access'

export function hasAccess() {
  try {
    return localStorage.getItem(ACCESS_KEY) === '1'
  } catch {
    return false
  }
}

export function grantAccess(profile = {}) {
  try {
    localStorage.setItem(ACCESS_KEY, '1')
    if (profile.name || profile.email) {
      localStorage.setItem(
        'uga-profile',
        JSON.stringify({
          name: profile.name || '',
          email: profile.email || '',
          unlockedAt: new Date().toISOString(),
        }),
      )
    }
  } catch {
    // Demo mode — ignore storage failures
  }
}

export function resetAccess() {
  try {
    localStorage.removeItem(ACCESS_KEY)
    localStorage.removeItem('uga-profile')
  } catch {
    // Demo mode — ignore storage failures
  }
}
