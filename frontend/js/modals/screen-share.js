/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Screen share source picker - port of ScreenShareModal.tsx. */
import { actions, state } from '../state.js';
import { bindDialogEvents, bindLightDismiss, syncDialog } from '../components/dialog.js';
import { escapeHtml, icon } from '../utils.js';

const SOURCES = {
  screens: [
    {
      id: 'Entire Screen 1 — Studio Display',
      res: '5120 × 2880',
      sub: 'DisplayPort • 27-inch 5K Retina',
      badge: 'Primary • 60 FPS HDR',
      overlay: 'Taskflow AI Desktop & VS Code Workspace',
      primary: true,
    },
    {
      id: 'Entire Screen 2 — Built-in Retina',
      res: '3456 × 2234',
      sub: 'Internal • 16-inch Liquid Retina XDR',
      badge: 'Secondary • 60 FPS',
      overlay: 'Terminal & Diagnostics Stage',
      primary: false,
    },
  ],
  windows: [
    {
      id: 'VS Code — taskflow-sync-engine',
      res: '2560 × 1440',
      sub: 'Editor Window • Rust & TypeScript',
      badge: '60 FPS',
      overlay: 'enclave_attestation.rs',
      primary: true,
    },
    {
      id: 'Terminal — Local Mesh Diagnostics',
      res: '1440 × 900',
      sub: 'zsh • WebRTC Peer Monitor',
      badge: '60 FPS',
      overlay: 'node://arc-perr-01',
      primary: false,
    },
  ],
  tabs: [
    {
      id: 'Taskflow AI — Active Chamber Docs',
      res: '1280 × 800',
      sub: 'Arc Browser Tab',
      badge: 'Audio Enabled',
      overlay: 'CRDT Protocol Spec',
      primary: true,
    },
    {
      id: 'Figma — Design System v2.4',
      res: '1280 × 800',
      sub: 'Arc Browser Tab',
      badge: '60 FPS',
      overlay: 'Pill UI Tokens',
      primary: false,
    },
  ],
};

const TAB_META = [
  { id: 'screens', label: 'Screens (2)', icon: 'desktop_windows' },
  { id: 'windows', label: 'Window (5)', icon: 'web_asset' },
  { id: 'tabs', label: 'Browser Tabs (8)', icon: 'tab' },
];

export function createScreenShareModal(dialog) {
  let sourceTab = 'screens';
  let selectedSource = 'Entire Screen 1 — Studio Display';
  let shareAudio = true;
  let optimizeMotion = true;
  let preset = '4K (2160p) • 60 FPS HDR';
  let isOpen = false;

  const close = () => actions.setScreenShareOpen(false);

  bindDialogEvents(dialog, {
    close,
    cancel: close,
    'source-tab': (el) => {
      sourceTab = el.dataset.tab;
      selectedSource = SOURCES[sourceTab][0].id;
      renderPreservingFocus();
    },
    'select-source': (el) => {
      selectedSource = el.dataset.id;
      renderPreservingFocus();
    },
    'toggle-audio': (el) => {
      shareAudio = el.checked;
    },
    'toggle-motion': (el) => {
      optimizeMotion = el.checked;
    },
    preset: (el) => {
      preset = el.value;
    },
    confirm: () => {
      actions.setActiveScreenName(selectedSource);
      close();
      actions.notify(`Streaming "${selectedSource}" at ${preset} over E2EE WebRTC mesh.`);
    },
    'browse-apps': () => {
      sourceTab = 'windows';
      selectedSource = SOURCES.windows[0].id;
      renderPreservingFocus();
    },
  });
  bindLightDismiss(dialog, close);
  dialog.addEventListener('close', () => {
    if (isOpen) close();
  });

  function sourceCard(item) {
    const selected = selectedSource === item.id;
    return `
      <button type="button" class="share-source ${selected ? 'is-selected' : ''}" data-action="select-source" data-id="${escapeHtml(item.id)}">
        <div class="share-source__preview">
          <div class="row row--between">
            <span class="share-source__res">${item.res}</span>
            <span class="share-source__check ${selected ? 'is-selected' : ''}">
              ${selected ? icon('check', 'mi mi--xxs') : ''}
            </span>
          </div>
          <div class="share-source__diagram">
            ${
              item.primary
                ? `<svg class="share-source__svg" viewBox="0 0 180 70" fill="none" aria-hidden="true">
                    <rect x="6" y="10" width="42" height="24" rx="4" stroke="currentColor" stroke-opacity="0.6" />
                    <rect x="68" y="10" width="42" height="24" rx="4" stroke="currentColor" stroke-opacity="0.9" />
                    <rect x="130" y="10" width="42" height="24" rx="4" stroke="currentColor" stroke-opacity="0.6" />
                    <path d="M48 22H68M110 22H130M27 34V52H151V34" stroke="currentColor" stroke-dasharray="3 3" stroke-opacity="0.5" />
                  </svg>`
                : `<div class="share-source__placeholder">
                    ${icon('laptop_chromebook', 'mi mi--lg')}
                    <span>Secondary Display Active</span>
                  </div>`
            }
          </div>
          <div class="share-source__overlay">
            ${item.primary ? '<span class="dot dot--container dot--sm"></span>' : ''}
            <span class="t-truncate">${item.overlay}</span>
          </div>
        </div>
        <div class="share-source__meta">
          <div class="grow">
            <p class="t-label-md t-bold t-truncate">${escapeHtml(item.id)}</p>
            <p class="t-label-sm t-muted t-truncate">${item.sub}</p>
          </div>
          <span class="pill ${selected ? 'pill--primary' : 'pill--neutral'}">${item.badge}</span>
        </div>
      </button>`;
  }

  function render() {
    const items = SOURCES[sourceTab];
    dialog.innerHTML = `
      <div class="dialog-card share-dialog">
        <div class="share-dialog__header">
          <div class="row row--start">
            <span class="share-dialog__icon">${icon('present_to_all', 'mi mi--md')}</span>
            <div>
              <div class="row row--wrap">
                <h1 id="screen-share-title" class="t-headline-md t-bold">Share Your Screen or Window</h1>
                <span class="pill pill--soft">${icon('lock', 'mi mi--xxs')} E2EE Stream • Zero Retention</span>
              </div>
              <p class="t-body-sm t-muted" style="margin-top:4px;">Select an entire screen, application window, or browser tab to stream directly over the local WebRTC mesh.</p>
            </div>
          </div>
          <button type="button" class="btn btn--icon" data-action="close" aria-label="Close screen share picker">${icon('close', 'mi mi--md')}</button>
        </div>

        <div class="share-dialog__body">
          <div class="row row--wrap" role="tablist" aria-label="Share source types">
            ${TAB_META.map(
              (tab) => `
              <button type="button" role="tab" aria-selected="${sourceTab === tab.id}"
                class="share-tab ${sourceTab === tab.id ? 'is-active' : ''}" data-action="source-tab" data-tab="${tab.id}">
                ${icon(tab.icon, 'mi mi--xs')}<span>${tab.label}</span>
              </button>`,
            ).join('')}
          </div>

          <div class="grid grid--2">${items.map(sourceCard).join('')}</div>

          <div class="share-dialog__quick">
            <div class="row row--wrap t-label-sm">
              ${icon('apps', 'mi mi--xs t-primary')}
              <span class="t-muted">Need specific apps instead?</span>
              <span class="t-semibold">Quick launch: VS Code, Terminal, Arc Browser, Figma</span>
            </div>
            <button type="button" class="t-label-sm t-primary t-semibold" data-action="browse-apps">Browse all apps →</button>
          </div>

          <div class="share-dialog__options">
            <div class="stack stack--sm">
              <label class="row t-label-md t-medium">
                <input type="checkbox" class="checkbox" data-action="toggle-audio" ${shareAudio ? 'checked' : ''} />
                <span>Share system audio</span>
                <span class="badge">Loopback</span>
              </label>
              <label class="row t-label-md t-medium">
                <input type="checkbox" class="checkbox" data-action="toggle-motion" ${optimizeMotion ? 'checked' : ''} />
                <span>Optimize for motion video (60 FPS smooth playback)</span>
              </label>
            </div>
            <div class="share-dialog__encode">
              ${icon('verified_user', 'mi mi--sm t-primary')}
              <p class="t-label-sm t-muted">Hardware AV1 encode with zero-knowledge stream slicing over mesh peers.</p>
            </div>
          </div>

          <div class="row row--between row--wrap">
            <div class="row">
              <span class="t-label-sm t-muted">Preset:</span>
              <select class="select" style="width:auto;" aria-label="Stream quality preset" data-action="preset">
                ${['4K (2160p) • 60 FPS HDR', '1440p • 60 FPS Low Latency', '1080p • Bandwidth Saver']
                  .map((option) => `<option ${preset === option ? 'selected' : ''}>${option}</option>`)
                  .join('')}
              </select>
            </div>
            <div class="row">
              <button type="button" class="btn btn--ghost" data-action="close">Cancel</button>
              <button type="button" class="btn btn--emerald btn--pill" data-action="confirm">
                ${icon('present_to_all', 'mi mi--sm')}
                <span>Share ${escapeHtml(selectedSource.split('—')[0].trim())}</span>
              </button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderPreservingFocus() {
    render();
  }

  return {
    update(current) {
      const open = current.screenShareOpen;
      if (open && !isOpen) {
        const all = SOURCES[sourceTab];
        if (!all.some((item) => item.id === selectedSource)) selectedSource = all[0].id;
        render();
        syncDialog(dialog, true);
      } else if (!open && isOpen) {
        syncDialog(dialog, false);
      }
      isOpen = open;
      void state;
    },
  };
}
