/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * Hash router. The React app kept navigation in memory only; the vanilla app
 * mirrors it 1:1 while adding shareable #/page URLs.
 */
const VALID_PAGES = new Set([
  'dashboard',
  'projects',
  'my-tasks',
  'inbox',
  'meetings',
  'calendar',
  'documents',
  'ai-assistant',
  'settings',
  'profile',
  'login',
  'signup',
]);

export function pageFromHash() {
  const match = window.location.hash.match(/^#\/([a-z-]+)/);
  const page = match?.[1];
  return page && VALID_PAGES.has(page) ? page : 'login';
}

export function isAuthPage(page) {
  return page === 'login' || page === 'signup';
}

export function startRouter(onRoute) {
  window.addEventListener('hashchange', () => onRoute(pageFromHash()));
}
