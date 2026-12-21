/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Non-blocking toast host - port of src/components/common/ToastHost.tsx. */
import { actions } from '../state.js';
import { escapeHtml, icon } from '../utils.js';

export function createToastHost(root) {
  root.addEventListener('click', (event) => {
    const el = event.target.closest('[data-action]');
    if (!el) return;
    if (el.dataset.action === 'dismiss-toast') actions.dismissToast(el.dataset.id);
  });

  return {
    render(state) {
      if (state.toasts.length === 0) {
        root.innerHTML = '';
        return;
      }
      root.innerHTML = `
        <div class="toast-host">
          ${state.toasts
            .map(
              (toast) => `
              <div class="toast toast--${toast.tone ?? 'success'}" role="status">
                <span class="toast__dot"></span>
                <span class="toast__message">${escapeHtml(toast.message)}</span>
                <button type="button" class="toast__close" data-action="dismiss-toast" data-id="${toast.id}"
                  aria-label="Dismiss notification">${icon('close', 'mi mi--xs')}</button>
              </div>`,
            )
            .join('')}
        </div>`;
    },
  };
}
