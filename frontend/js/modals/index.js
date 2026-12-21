/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Aggregates the five global modals. */
import { createPrivacyModal } from './privacy.js';
import { createCommandPalette } from './command-palette.js';
import { createQuickCreateModal } from './quick-create.js';
import { createDocPreviewModal } from './doc-preview.js';
import { createScreenShareModal } from './screen-share.js';

export function createModals() {
  const modals = [
    createPrivacyModal(document.getElementById('privacy-modal')),
    createCommandPalette(document.getElementById('command-palette-modal')),
    createQuickCreateModal(document.getElementById('quick-create-modal')),
    createDocPreviewModal(document.getElementById('doc-preview-modal')),
    createScreenShareModal(document.getElementById('screen-share-modal')),
  ];

  return {
    update(state) {
      for (const modal of modals) modal.update(state);
    },
  };
}
