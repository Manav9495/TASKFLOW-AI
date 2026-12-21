/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Native <dialog> helpers shared by every modal (port of ModalDialog.tsx). */

export function syncDialog(dialog, open) {
  if (!dialog) return;
  if (open && !dialog.open) {
    dialog.showModal();
  } else if (!open && dialog.open) {
    dialog.close();
  }
}

function isOutside(dialog, event) {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

/** Light dismiss on backdrop click, matching the React closedby fallback. */
export function bindLightDismiss(dialog, onDismiss) {
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (event) => {
    pressedOutside = isOutside(dialog, event);
  });
  dialog.addEventListener('pointerup', (event) => {
    if (pressedOutside && isOutside(dialog, event)) onDismiss();
    pressedOutside = false;
  });
}

/** Delegate events for a dialog root. */
export function bindDialogEvents(dialog, handlers) {
  for (const type of ['click', 'input', 'change', 'keydown', 'submit']) {
    dialog.addEventListener(type, (event) => {
      const el = event.target.closest('[data-action]');
      if (!el || !dialog.contains(el)) return;
      handlers[el.dataset.action]?.(el, event);
    });
  }
}
