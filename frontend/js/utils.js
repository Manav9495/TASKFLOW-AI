/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * Small dependency-free helpers shared by every module.
 */

/** Escape a value for safe interpolation into an HTML template. */
export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

let counter = 0;
/** Unique id with a readable prefix. */
export function uid(prefix = 'id') {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter}`;
}

/** Two-letter initials from a display name. */
export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

/** Material Symbols icon markup. */
export function icon(name, className = '') {
  return `<span class="material-symbols-outlined ${className}" aria-hidden="true">${name}</span>`;
}

/** Material Symbols filled icon markup. */
export function iconFilled(name, className = '') {
  return `<span class="material-symbols-outlined material-symbols-filled ${className}" aria-hidden="true">${name}</span>`;
}

/** 12-hour clock label for a fractional hour (9.5 -> 09:30 AM). */
export function formatHour(hour) {
  const whole = Math.floor(hour);
  const minutes = Math.round((hour - whole) * 60);
  const suffix = whole >= 12 ? 'PM' : 'AM';
  const h12 = whole > 12 ? whole - 12 : whole === 0 ? 12 : whole;
  return `${String(h12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

/** hh:mm:ss call timer. */
export function formatDuration(totalSeconds) {
  return [
    String(Math.floor(totalSeconds / 3600)).padStart(2, '0'),
    String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0'),
    String(totalSeconds % 60).padStart(2, '0'),
  ].join(':');
}

/** Local time label used by the AI transcript. */
export function nowLabel() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/** Avatar markup with graceful initials fallback (mirrors the React Avatar). */
export function avatarHtml({
  src,
  alt,
  initials: fallbackInitials,
  className = 'avatar avatar--sm',
  fallbackClassName = '',
} = {}) {
  if (!src) {
    return `<span class="${className} ${fallbackClassName} avatar--fallback" role="img" aria-label="${escapeHtml(
      alt,
    )}">${escapeHtml(fallbackInitials)}</span>`;
  }
  return `<img class="${className}" src="${escapeHtml(src)}" alt="${escapeHtml(
    alt,
  )}" loading="lazy" decoding="async" onerror="this.outerHTML='<span class=\\'${className} ${fallbackClassName} avatar--fallback\\' role=\\'img\\' aria-label=\\'${escapeHtml(
    alt,
  )}\\'>${escapeHtml(fallbackInitials)}</span>'" />`;
}

/** Restore focus + caret around a re-render. */
export function captureFocus() {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const id = el.id;
  if (!id) return null;
  const selection =
    typeof el.selectionStart === 'number'
      ? { start: el.selectionStart, end: el.selectionEnd }
      : null;
  return { id, selection };
}

export function restoreFocus(snapshot) {
  if (!snapshot) return;
  const el = document.getElementById(snapshot.id);
  if (!el) return;
  el.focus({ preventScroll: true });
  if (snapshot.selection && typeof el.setSelectionRange === 'function') {
    try {
      el.setSelectionRange(snapshot.selection.start, snapshot.selection.end);
    } catch {
      /* not a text input */
    }
  }
}

/** Clamp a number between min and max. */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** Debounce a callback. */
export function debounce(fn, wait = 150) {
  let timer = 0;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), wait);
  };
}

/** Stable class list helper: cls('a', cond && 'b'). */
export function cls(...parts) {
  return parts.filter(Boolean).join(' ');
}
