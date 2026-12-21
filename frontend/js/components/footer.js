/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Global footer - port of src/components/layout/Footer.tsx. */
import { actions } from '../state.js';

export function createFooter() {
  return {
    render(root) {
      root.innerHTML = `
        <footer class="footer">
          <div class="footer__inner">
            <div class="footer__owner">
              <img class="footer__owner-logo" src="./frontend/assets/logo.svg" alt="Manav Portfolio" />
              <span>
                © 2026 Manav Tyagi · Property of
                <a class="footer__owner-link" href="https://manavportfolio.in">manavportfolio.in</a> ·
                <a class="footer__owner-link" href="mailto:contact@manavportfolio.in">contact@manavportfolio.in</a>
              </span>
            </div>
            <div class="footer__links">
              <button type="button" class="link" data-action="open-privacy">Security &amp; Privacy</button>
              <button type="button" class="link" data-action="open-documents">Documentation</button>
              <button type="button" class="link footer__status" data-action="status">
                <span class="dot dot--primary"></span>
                <span>Status</span>
              </button>
            </div>
          </div>
        </footer>`;
      root.onclick = (event) => {
        const el = event.target.closest('[data-action]');
        if (!el) return;
        if (el.dataset.action === 'open-privacy') actions.setPrivacyModalOpen(true);
        if (el.dataset.action === 'open-documents') actions.navigate('documents');
        if (el.dataset.action === 'status') {
          actions.notify('All local enclave services healthy • 0 bytes outbound • CRDT 14ms.');
        }
      };
    },
  };
}
