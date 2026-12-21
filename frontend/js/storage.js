/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * localStorage persistence. Keeps the exact key prefix and data shapes used by
 * the React 2.4 implementation so existing workspaces survive the migration.
 */
export const STORAGE_KEY = 'taskflow_ai_local_vault_v24';

export function loadStored(key, fallback) {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}:${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveStored(key, value) {
  try {
    localStorage.setItem(`${STORAGE_KEY}:${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in ephemeral contexts (same as React app).
  }
}
