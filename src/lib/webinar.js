/** Live class webinar registration (Zoom) — Branden */
export const WEBINAR_REGISTER_URL =
  'https://us06web.zoom.us/webinar/register/WN_UYKL57ZMTd-awBaN2UfA9Q'

export function openWebinarSignup() {
  window.open(WEBINAR_REGISTER_URL, '_blank', 'noopener,noreferrer')
}
