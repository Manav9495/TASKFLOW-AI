/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Local encryption details modal - port of PrivacyModal.tsx. */
import { actions, state } from '../state.js';
import { bindDialogEvents, bindLightDismiss, syncDialog } from '../components/dialog.js';
import { icon } from '../utils.js';

export function createPrivacyModal(dialog) {
  bindDialogEvents(dialog, {
    'close-privacy': () => actions.setPrivacyModalOpen(false),
  });
  bindLightDismiss(dialog, () => actions.setPrivacyModalOpen(false));
  dialog.addEventListener('close', () => {
    if (state.privacyModalOpen) actions.setPrivacyModalOpen(false);
  });

  function render() {
    dialog.innerHTML = `
      <div class="dialog-card dialog-card--padded" style="max-width: 28rem;">
        <div class="dialog-head">
          <div class="row">
            ${icon('shield', 'mi mi--md t-primary')}
            <h1 id="privacy-modal-title" class="t-headline-sm t-bold">Local Encryption Core</h1>
          </div>
          <button type="button" class="btn btn--icon" data-action="close-privacy" aria-label="Close local encryption details">
            ${icon('close', 'mi mi--sm')}
          </button>
        </div>
        <p class="t-body-sm t-muted">
          Taskflow AI uses local SQLite and WebAssembly inference for Manav.AI assistant routines.
          No project summaries or proprietary notes are transmitted to external servers.
        </p>
        <div class="muted-box stack stack--sm" style="margin-top: var(--space-4);">
          <div class="row row--between t-label-sm"><span class="t-muted">IndexedDB Cache:</span><span class="t-code t-semibold">14.8 MB (AES-256)</span></div>
          <div class="row row--between t-label-sm"><span class="t-muted">Local LLM Weights:</span><span class="t-code t-semibold">Q4_K_M (Local WASM)</span></div>
          <div class="row row--between t-label-sm"><span class="t-muted">Network Outbound:</span><span class="t-code t-primary t-semibold">0 bytes (Isolated)</span></div>
        </div>
        <button type="button" class="btn btn--primary btn--block" data-action="close-privacy" style="margin-top: var(--space-5);" autofocus>
          Understood &amp; Return to Workspace
        </button>
      </div>`;
  }

  return {
    update(current) {
      syncDialog(dialog, current.privacyModalOpen);
      if (current.privacyModalOpen && !dialog.dataset.rendered) {
        render();
        dialog.dataset.rendered = '1';
      }
      if (!current.privacyModalOpen) delete dialog.dataset.rendered;
    },
  };
}
