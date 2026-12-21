/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Branded preloader lifecycle: hides once the app has loaded (min 650ms, max 2s). */
const MIN_VISIBLE_MS = 650;
const MAX_VISIBLE_MS = 2000;

export function initPreloader() {
  const el = document.getElementById('preloader');
  if (!el) return;

  const started = performance.now();
  let hiding = false;

  const hide = () => {
    if (hiding) return;
    hiding = true;
    const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - started));
    window.setTimeout(() => {
      el.classList.add('is-done');
      window.setTimeout(() => el.remove(), 500);
    }, wait);
  };

  if (document.readyState === 'complete') hide();
  else window.addEventListener('load', hide, { once: true });

  // Never let the overlay block the app if a resource stalls.
  window.setTimeout(hide, MAX_VISIBLE_MS);
}

const WELCOME_COPY = {
  back: { title: 'Welcome', accent: 'back', sub: 'Decrypting your local vault…', duration: 1100 },
  new: { title: 'Welcome', accent: 'new', sub: 'Provisioning your encrypted workspace…', duration: 1400 },
};

/**
 * Short welcome transition after the auth CTA.
 * Resolves once the overlay has faded out, so the caller can navigate after it.
 */
export function showWelcome(kind = 'back') {
  const copy = WELCOME_COPY[kind] ?? WELCOME_COPY.back;
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'welcome-preloader';
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-live', 'polite');
    overlay.innerHTML = `
      <div class="welcome-preloader__stage">
        <img class="welcome-preloader__mark" src="./frontend/assets/images/logo-mark.png" alt="" width="72" height="72" />
        <h2 class="welcome-preloader__title">${copy.title} <span>${copy.accent}</span></h2>
        <p class="welcome-preloader__sub">${copy.sub}</p>
        <div class="welcome-preloader__bar"><span></span></div>
      </div>
      <p class="welcome-preloader__owner">
        Property of <a href="https://manavportfolio.in">manavportfolio.in</a> ·
        <a href="mailto:contact@manavportfolio.in">contact@manavportfolio.in</a>
      </p>`;

    document.body.appendChild(overlay);
    window.requestAnimationFrame(() => overlay.classList.add('is-visible'));

    window.setTimeout(() => {
      overlay.classList.add('is-leaving');
      window.setTimeout(() => {
        overlay.remove();
        resolve();
      }, 420);
    }, copy.duration);
  });
}
