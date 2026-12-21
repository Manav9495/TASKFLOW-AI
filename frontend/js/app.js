/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * Application bootstrap. Replaces src/main.tsx + src/App.tsx + the polyfill
 * bootstrap. Renders the shell, the active page, the global modals and toasts.
 */
import { actions, state, subscribe } from './state.js';
import { isAuthPage, pageFromHash, startRouter } from './router.js';
import { captureFocus, restoreFocus } from './utils.js';
import { createHeader } from './components/header.js';
import { createFooter } from './components/footer.js';
import { createToastHost } from './components/toast.js';
import { createModals } from './modals/index.js';
import { pageFactories } from './pages/index.js';
import { initPreloader } from './components/preloader.js';

const shell = document.getElementById('workspace-shell');
const headerRoot = document.getElementById('header-root');
const pageRoot = document.getElementById('page-root');
const footerRoot = document.getElementById('footer-root');
const authRoot = document.getElementById('auth-root');
const toastRoot = document.getElementById('toast-root');

const header = createHeader({ rerender: () => scheduleRender() });
header.bind(headerRoot);
const footer = createFooter();
const toastHost = createToastHost(toastRoot);
const modals = createModals();

/* React Bits LightTunnel backdrop (vanilla WebGL2 port) on the auth pages. */
const TUNNEL_OPTIONS = {
  cableColor: '#35e879',
  pulseColor: '#7ffc97',
  tunnelColor: '#0b2a1a',
  tunnelOpacity: 0.35,
  speed: 0.08,
  pulseSpeed: 1.6,
  pulseDensity: 0.45,
  cableCount: 48,
  thickness: 0.3,
  mouseInteraction: true,
  clickSurge: false,
  intro: true,
  colorVariance: true,
  grain: false,
  opacity: 0.85,
  dpr: Math.min(window.devicePixelRatio || 1, 1.5),
};

function syncTunnel(active) {
  document.body.classList.toggle('is-auth', active);
  const existing = document.querySelector('.tunnel-bg');
  if (active) {
    if (existing?.__lightTunnel) return;
    let host = existing;
    if (!host) {
      host = document.createElement('div');
      host.className = 'tunnel-bg';
      host.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(host, document.body.firstChild);
    }
    window.LightTunnel?.mount(host, TUNNEL_OPTIONS);
  } else if (existing) {
    existing.__lightTunnel?.destroy();
    existing.remove();
  }
}

let currentPage = null;
let currentPageId = null;

function getPage(id) {
  if (currentPageId === id && currentPage) return currentPage;
  currentPage?.destroy?.();
  const factory = pageFactories[id] ?? pageFactories.dashboard;
  currentPage = factory({ rerender: () => scheduleRender() });
  currentPageId = id;
  return currentPage;
}

function renderPageRoot(root, page) {
  const focus = captureFocus();
  root.innerHTML = page.render(state);
  restoreFocus(focus);
}

function renderAll() {
  const auth = isAuthPage(state.activePage);

  shell.hidden = auth;
  authRoot.hidden = !auth;
  syncTunnel(auth);

  if (auth) {
    const page = getPage(state.activePage);
    renderPageRoot(authRoot, page);
  } else {
    header.render(headerRoot, state);
    footer.render(footerRoot, state);
    const page = getPage(state.activePage);
    renderPageRoot(pageRoot, page);
    modals.update(state);
  }

  toastHost.render(state);
  syncFooterHeight(auth);
}

/**
 * The footer is fixed, so its real height is published as --footer-height for
 * the page padding, toast host and chamber dock to clear it.
 */
function syncFooterHeight(auth) {
  const footer = auth
    ? authRoot.querySelector('.auth-footer')
    : footerRoot.querySelector('.footer');
  if (!footer) return;
  const height = Math.ceil(footer.getBoundingClientRect().height);
  if (height > 0) document.documentElement.style.setProperty('--footer-height', `${height}px`);
}

window.addEventListener('resize', () => syncFooterHeight(isAuthPage(state.activePage)));

let renderPending = false;
function scheduleRender() {
  if (renderPending) return;
  renderPending = true;
  window.requestAnimationFrame(() => {
    renderPending = false;
    renderAll();
  });
}

/* ------------------------------------------------------------------ */
/* Delegated events - one listener per root, no per-element handlers.  */
/* ------------------------------------------------------------------ */

const DELEGATED_EVENTS = ['click', 'input', 'change', 'keydown', 'submit'];

function bindDelegation(root) {
  for (const type of DELEGATED_EVENTS) {
    root.addEventListener(type, (event) => {
      const auth = root === authRoot;
      const page = auth ? currentPage : currentPage;
      if (!page) return;
      const el = event.target.closest('[data-action]');
      if (!el || !root.contains(el)) return;
      const handler = page.actions?.[el.dataset.action];
      if (!handler) return;
      handler(el, event, el.dataset);
    });
  }
}

bindDelegation(pageRoot);
bindDelegation(authRoot);

/* Global Cmd/Ctrl+K command palette (mirrors WorkspaceContext effect). */
window.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    actions.setCommandPaletteOpen(!state.commandPaletteOpen);
  }
});

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */

subscribe(() => scheduleRender());

startRouter((page) => actions.applyRoute(page));

// Sync the initial URL with the initial page (the demo always starts at login).
if (!window.location.hash) {
  window.history.replaceState(null, '', '#/login');
}

actions.applyRoute(pageFromHash());
initPreloader();
renderAll();
