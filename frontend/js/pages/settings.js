/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** System & workspace settings - port of src/pages/SettingsPage.tsx. */
import { actions } from '../state.js';
import { escapeHtml, icon } from '../utils.js';

const CATEGORIES = [
  { id: 'general', label: 'General & Workspace', icon: 'tune', dot: true },
  { id: 'vault', label: 'Vault & Cryptography', icon: 'verified_user', badge: 'SOC2' },
  { id: 'ai', label: 'Manav.AI & Models', icon: 'neurology', dot: true },
  { id: 'chambers', label: 'Chambers & AV Mesh', icon: 'videocam', badge: 'E2EE' },
  { id: 'team', label: 'Team & Permissions', icon: 'group', badge: 'RBAC' },
  { id: 'integrations', label: 'Integrations & Hooks', icon: 'webhook', badge: '4 act' },
  { id: 'storage', label: 'Storage & Edge Nodes', icon: 'dns', badge: 'WASM' },
  { id: 'billing', label: 'Billing & Licenses', icon: 'credit_card', badge: '250 Nodes' },
];

export function createSettingsPage({ rerender }) {
  const local = { activeCategory: 'general', filterQuery: '', editingTitle: false };

  const switchRow = ({ id, checked, action, label, description, badge, icon: iconName, auditTag }) => `
    <label class="switch-row" for="${id}">
      <span class="row row--start grow">
        ${iconName ? icon(iconName, 'mi mi--sm t-primary') : ''}
        <span class="grow">
          <span class="row row--wrap" style="gap:8px;">
            <span class="t-label-md t-semibold">${label}</span>
            ${badge ? `<span class="badge badge--primary">${badge}</span>` : ''}
          </span>
          ${description ? `<span class="t-body-sm t-muted" style="display:block;margin-top:2px;">${description}</span>` : ''}
          ${auditTag ? `<span class="t-code t-primary t-medium" style="display:block;margin-top:4px;">${auditTag}</span>` : ''}
        </span>
      </span>
      <input id="${id}" type="checkbox" switch ${checked ? 'checked' : ''} data-action="${action}" />
    </label>`;

  const actionsMap = {
    'filter-categories': (el) => {
      local.filterQuery = el.value;
      rerender();
    },
    'select-category': (el) => {
      local.activeCategory = el.dataset.category;
      if (el.dataset.category === 'team') {
        actions.notify('Tip: View Admin Ops IAM table on Profile -> Admin (Ops).', 'info');
      }
      rerender();
    },
    'export-audit': (el, event, dataset) => {
      const settings = window.__taskflowSettings;
      const payload = {
        exportedAt: new Date().toISOString(),
        node: 'NODE-US-EAST-01',
        workspaceTitle: settings.workspaceTitle,
        zeroTelemetryEgress: settings.zeroTelemetryEgress,
        tpmAttestation: 'Valid (Zero-Leak)',
        firmware: 'v4.19-SEC-Q',
        settings,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'taskflow-audit-log.json';
      anchor.click();
      URL.revokeObjectURL(url);
      actions.notify('Exported cryptographically attested audit log (JSON).');
    },
    'save-config': () => actions.notify('Saved local vault configuration & verified TPM hashes.'),
    'toggle-edit-title': () => {
      local.editingTitle = !local.editingTitle;
      rerender();
    },
    'title-input': (el) => actions.updateSettings({ workspaceTitle: el.value }),
    'timezone-change': (el) => actions.updateSettings({ chamberTimezone: el.value }),
    'iso-switch': (el) => actions.updateSettings({ isoMilitaryTime: el.checked }),
    'zero-egress-switch': (el) => actions.updateSettings({ zeroTelemetryEgress: el.checked }),
    'key-rotation-change': (el) => actions.updateSettings({ keyRotationInterval: el.value }),
    'rotate-now': () => {
      actions.updateSettings({ lastKeyRotation: 'Just now by Manav A.' });
      actions.notify('Rotated local SQLite XChaCha20-Poly1305 master keys.');
    },
    'webauthn-switch': (el) => actions.updateSettings({ webAuthnChamberEntry: el.checked }),
    'tpm-switch': (el) => actions.updateSettings({ tpmSessionAttestation: el.checked }),
    'verify-seed': () => actions.notify('Verified 3-of-5 Shamir cold seed escrow integrity.'),
    'inference-runtime': (el) => actions.updateSettings({ inferenceRuntime: el.dataset.runtime }),
    'whisper-q': (el) => actions.updateSettings({ whisperQuantization: el.dataset.q }),
    'auto-tickets-switch': (el) => actions.updateSettings({ autoGenerateTickets: el.checked }),
    'auto-prune-switch': (el) => actions.updateSettings({ autoPruneChambers: el.checked }),
    'admin-signoff-switch': (el) => actions.updateSettings({ requireAdminSignOffForPR: el.checked }),
    'go-profile': () => actions.navigate('profile'),
  };

  function render(state) {
    const settings = state.settings;
    window.__taskflowSettings = settings;
    const visibleCategories = CATEGORIES.filter(
      (category) =>
        !local.filterQuery.trim() || category.label.toLowerCase().includes(local.filterQuery.toLowerCase()),
    );
    const memory =
      settings.whisperQuantization === 'INT4' ? '1.1 GB' : settings.whisperQuantization === 'INT8' ? '2.4 GB' : '8.0 GB';
    const memoryPct = settings.whisperQuantization === 'INT4' ? 22 : settings.whisperQuantization === 'INT8' ? 48 : 92;

    return `
      <div class="page settings-page">
        <div class="section-head">
          <div class="stack stack--sm">
            <div class="row row--wrap t-code">
              <span class="t-primary t-bold t-uppercase">• VAULT CONFIGURATION &amp; ENTERPRISE POLICIES</span>
              <span class="pill pill--neutral pill--wrap">Encrypted At Rest &amp; In Transit (AES-256-GCM)</span>
              <span class="pill pill--neutral t-primary t-semibold">NODE-US-EAST-01</span>
            </div>
            <h1 class="section-head__title">System &amp; Workspace Settings</h1>
            <p class="section-head__sub" style="max-width:720px;">Manage cryptographic vault parameters, autonomous AI agent configurations, on-device compute limits, and organization security policies.</p>
          </div>
          <div class="row row--wrap">
            <button type="button" class="btn btn--emerald" data-action="export-audit">${icon('download', 'mi mi--xs')}<span>Export Audit Log (JSON)</span></button>
            <button type="button" class="btn btn--primary" data-action="save-config">${icon('verified_user', 'mi mi--xs')}<span>Save Configuration Changes</span></button>
          </div>
        </div>

        <div class="settings-layout">
          <aside class="stack">
            <div class="input-group" style="background:var(--surface-container-lowest);box-shadow:var(--shadow-sm);">
              ${icon('tune', 'mi mi--xs t-outline')}
              <input id="settings-filter" type="text" aria-label="Filter preference categories" data-action="filter-categories" value="${escapeHtml(local.filterQuery)}" placeholder="Filter preferences..." />
              <kbd class="kbd" style="background:var(--surface-container-low);">⌘K</kbd>
            </div>

            <div class="card stack--sm" style="padding:8px;">
              ${visibleCategories
                .map(
                  (category) => `
                  <button type="button" class="settings-category ${local.activeCategory === category.id ? 'is-active' : ''}"
                    data-action="select-category" data-category="${category.id}">
                    <span class="row">${icon(category.icon, 'mi mi--xs t-primary')}<span>${category.label}</span></span>
                    ${category.badge ? `<span class="badge t-primary">${category.badge}</span>` : '<span class="dot dot--primary dot--sm"></span>'}
                  </button>`,
                )
                .join('')}
            </div>

            <div class="card stack">
              <div class="row row--between">
                <span class="row t-label-md t-bold"><span class="dot dot--container dot--sm"></span> TPM 2.0 Enclave: Active</span>
                ${icon('security', 'mi mi--xs t-primary')}
              </div>
              <div class="stack" style="gap:6px;font-family:var(--font-mono);font-size:11px;">
                <div class="row row--between"><span class="t-outline">Firmware:</span><span class="t-bold">v4.19-SEC-Q</span></div>
                <div class="row row--between"><span class="t-outline">Attestation:</span><span class="t-primary t-bold">Valid (Zero-Leak)</span></div>
                <div class="row row--between"><span class="t-outline">Entropy Source:</span><span>Hardware Ring RNG</span></div>
              </div>
              <div class="row row--between" style="background:var(--surface-container-low);border-radius:var(--radius-md);padding:8px;font-family:var(--font-mono);font-size:10px;">
                <span class="t-outline">OPFS Cache: 88% Pure</span><span class="t-primary t-bold">SYNC OK</span>
              </div>
            </div>
          </aside>

          <div class="stack stack--lg">
            <section class="card card--xl stack">
              <div class="row row--between row--start">
                <div class="row row--start">
                  <span class="metric__icon">${icon('apartment', 'mi mi--md')}</span>
                  <div>
                    <h2 class="t-headline-sm t-bold">General Workspace Profile</h2>
                    <p class="t-label-sm t-muted">Core tenant identification and localized cryptographic anchor points</p>
                  </div>
                </div>
                <span class="pill pill--neutral t-code t-bold t-primary">TENANT_ARC_8942</span>
              </div>

              <div class="grid grid--2">
                <div class="field">
                  <label class="field__label" for="ws-title-input">Workspace Title</label>
                  <div class="input-group">
                    <input id="ws-title-input" type="text" data-action="title-input" value="${escapeHtml(settings.workspaceTitle)}" ${local.editingTitle ? '' : 'readonly'} />
                    <button type="button" class="btn btn--icon" data-action="toggle-edit-title" aria-label="Edit workspace title">
                      ${icon(local.editingTitle ? 'check' : 'edit', 'mi mi--xs t-primary')}
                    </button>
                  </div>
                  <p class="field__hint">Visible across cross-node consensus federation invitations.</p>
                </div>
                <div class="field">
                  <span class="field__label">Primary Replicated Enclave</span>
                  <div class="pill pill--neutral" style="justify-content:space-between;padding:10px 14px;">
                    <span class="t-semibold t-truncate">${escapeHtml(settings.enclaveRegion)}</span>
                    <span class="badge t-primary t-bold">3x Replica</span>
                  </div>
                  <p class="field__hint">Data operates purely local-first with P2P encrypted edge fallback.</p>
                </div>
                <div class="field">
                  <label class="field__label" for="chamber-tz">Primary Chamber Localization</label>
                  <select id="chamber-tz" class="select" data-action="timezone-change">
                    ${['America/New_York (UTC-05:00 Eastern)', 'America/Los_Angeles (UTC-08:00 Pacific)', 'Europe/Berlin (UTC+01:00 Central)']
                      .map((zone) => `<option ${settings.chamberTimezone === zone ? 'selected' : ''}>${zone}</option>`)
                      .join('')}
                  </select>
                </div>
                <div class="field" style="justify-content:flex-end;">
                  ${switchRow({
                    id: 'iso-military-switch',
                    checked: settings.isoMilitaryTime,
                    action: 'iso-switch',
                    label: 'ISO-8601 Military Display',
                    description: 'Enforce 24h chamber timestamps (e.g., 14:30:00 EST)',
                  })}
                </div>
              </div>
            </section>

            <section class="card card--xl stack">
              <div class="row row--between row--start">
                <div class="row row--start">
                  <span class="metric__icon">${icon('shield', 'mi mi--md')}</span>
                  <div>
                    <h2 class="t-headline-sm t-bold">Vault Security &amp; Cryptographic Controls</h2>
                    <p class="t-label-sm t-muted">Zero-knowledge boundaries, key attestation, and local token validation</p>
                  </div>
                </div>
                <span class="pill pill--success t-bold">SOC2 TYPE II VERIFIED</span>
              </div>

              ${switchRow({
                id: 'zero-egress-switch',
                checked: settings.zeroTelemetryEgress,
                action: 'zero-egress-switch',
                label: 'Zero Telemetry Egress',
                badge: 'LOCKED POLICY',
                icon: 'lock',
                description:
                  'Strict mathematical isolation: 100% on-device operation. Diagnostic metrics, meeting audio transcripts, and task metadata never leave the local node perimeter.',
              })}

              <div class="muted-box row row--between row--wrap">
                <div class="row row--start">
                  ${icon('key', 'mi mi--md t-primary')}
                  <div>
                    <p class="t-label-md t-semibold">Master Key Rotation Interval</p>
                    <p class="t-body-sm t-muted">Automatic cryptographic re-keying for local SQLite chunks via XChaCha20-Poly1305.</p>
                    <p class="t-code t-outline" style="margin-top:2px;">Last rotated: ${escapeHtml(settings.lastKeyRotation)}</p>
                  </div>
                </div>
                <div class="row">
                  <select class="select" style="width:auto;" aria-label="Master Key Rotation Interval" data-action="key-rotation-change">
                    ${['Every 30 Days', 'Every 90 Days', 'Every 180 Days']
                      .map((option) => `<option ${settings.keyRotationInterval === option ? 'selected' : ''}>${option}</option>`)
                      .join('')}
                  </select>
                  <button type="button" class="btn btn--sm btn--outline" data-action="rotate-now">Rotate Now</button>
                </div>
              </div>

              <div class="grid grid--2">
                ${switchRow({
                  id: 'webauthn-entry',
                  checked: settings.webAuthnChamberEntry,
                  action: 'webauthn-switch',
                  label: 'WebAuthn / FIDO2 Chamber Entry',
                  description: 'Require physical YubiKey or TouchID before joining unmuted rooms.',
                  icon: 'fingerprint',
                })}
                ${switchRow({
                  id: 'tpm-attest',
                  checked: settings.tpmSessionAttestation,
                  action: 'tpm-switch',
                  label: 'TPM Session Attestation',
                  description: 'Verify local memory isolation registers before decrypting workspace state.',
                  icon: 'memory',
                })}
              </div>

              <div class="pill pill--success pill--wrap" style="justify-content:space-between;padding:14px;flex-wrap:wrap;gap:12px;">
                <span class="row row--start">
                  ${icon('verified_user', 'mi mi--md t-primary')}
                  <span>
                    <span class="t-label-md t-bold" style="display:block;">12-Word Cold Seed Escrowed</span>
                    <span class="t-code" style="font-size:11px;overflow-wrap:anywhere;">HASH: 9f8a...c421 • Shamir Secret Sharing Enabled (3-of-5 Quorum)</span>
                  </span>
                </span>
                <button type="button" class="btn btn--sm btn--outline" data-action="verify-seed">Verify Seed Escrow</button>
              </div>
            </section>

            <section class="card card--xl stack">
              <div class="row row--between row--start">
                <div class="row row--start">
                  <span class="metric__icon">${icon('neurology', 'mi mi--md')}</span>
                  <div>
                    <h2 class="t-headline-sm t-bold">Autonomous AI Agent (Manav.AI) •</h2>
                    <p class="t-label-sm t-muted">On-device neural execution limits, transcription models, and execution policy safeguards</p>
                  </div>
                </div>
                <span class="pill pill--neutral t-code t-bold t-primary">LATENCY: 0.04ms</span>
              </div>

              <div class="stack stack--sm">
                <span class="field__label">Primary Inference Runtime</span>
                <div class="grid grid--3">
                  ${[
                    { id: 'local-gguf', title: 'Local Quantized GGUF', sub: 'On-Device GPU (Metal/CUDA)', desc: 'Zero network latency. 100% offline air-gap fidelity.', icon: 'memory' },
                    { id: 'hybrid-enclave', title: 'Hybrid Enclave Cluster', sub: 'Confidential Computing VM', desc: 'AWS Nitro / Azure SNP enclave for heavy parallel synthesis.', icon: 'cloud' },
                    { id: 'air-gapped-server', title: 'Air-Gapped Private Server', sub: 'Self-Hosted vLLM Instance', desc: 'Direct LAN RPC streaming for strict on-premise regulation.', icon: 'dns' },
                  ]
                    .map(
                      (runtime) => `
                      <button type="button" class="runtime-card ${settings.inferenceRuntime === runtime.id ? 'is-active' : ''}"
                        data-action="inference-runtime" data-runtime="${runtime.id}">
                        <div class="row row--between">
                          ${icon(runtime.icon, 'mi mi--md t-primary')}
                          ${settings.inferenceRuntime === runtime.id ? icon('check_circle', 'mi mi--sm t-primary material-symbols-filled') : ''}
                        </div>
                        <p class="t-label-md t-bold">${runtime.title}</p>
                        <p class="t-label-sm t-primary t-semibold" style="font-size:11px;">${runtime.sub}</p>
                        <p class="t-label-sm t-muted" style="font-size:11px;margin-top:6px;">${runtime.desc}</p>
                      </button>`,
                    )
                    .join('')}
                </div>
              </div>

              <div class="muted-box stack">
                <div class="row row--between row--wrap">
                  <span class="row t-label-md t-bold">${icon('graphic_eq', 'mi mi--xs t-primary')} Speech-to-Text Model: Whisper-v3 Medium (Local WASM ${settings.whisperQuantization})</span>
                  <span class="t-code t-primary t-semibold">Memory Allocated: ${memory} / 8.0 GB RAM</span>
                </div>
                <div class="progress" style="height:8px;background:var(--surface-container-lowest);">
                  <div class="progress__bar" style="width:${memoryPct}%"></div>
                </div>
                <div class="grid grid--3">
                  ${[
                    { id: 'INT4', label: 'INT4 (Fastest, 1.1 GB)' },
                    { id: 'INT8', label: 'INT8 Medium (Default, 2.4 GB)' },
                    { id: 'FP16', label: 'FP16 Large-v3 (8.0 GB)' },
                  ]
                    .map(
                      (quant) => `
                      <button type="button" class="btn btn--sm ${settings.whisperQuantization === quant.id ? 'btn--primary' : 'btn--outline'}"
                        data-action="whisper-q" data-q="${quant.id}">${quant.label}</button>`,
                    )
                    .join('')}
                </div>
              </div>

              <div class="stack stack--sm">
                <span class="field__label">Autonomous Action Safeguards &amp; Approvals</span>
                ${switchRow({
                  id: 'auto-tickets-sw',
                  checked: settings.autoGenerateTickets,
                  action: 'auto-tickets-switch',
                  label: 'Auto-generate Jira/Linear tickets from meeting action items',
                  description: 'Synthesizes speaker commitments into structured backlog tickets in real time.',
                  icon: 'check_circle',
                })}
                ${switchRow({
                  id: 'auto-prune-sw',
                  checked: settings.autoPruneChambers,
                  action: 'auto-prune-switch',
                  label: 'Auto-prune idle WebRTC chamber sessions after 15 mins',
                  description: 'Tears down p2p media tracks and seals cryptographic chamber logs when empty.',
                  icon: 'videocam_off',
                })}
                ${switchRow({
                  id: 'admin-signoff-pr',
                  checked: settings.requireAdminSignOffForPR,
                  action: 'admin-signoff-switch',
                  label: 'Require Admin Sign-off for Autonomous Git Pull Request creation',
                  description: 'Prompts hardware passkey confirmation before merging local commits.',
                  icon: 'verified',
                })}
              </div>

              <div class="row" style="justify-content:flex-end;">
                <button type="button" class="t-label-sm t-primary t-semibold" data-action="go-profile">Manage Hardware Keys &amp; RBAC Nodes in Profile →</button>
              </div>
            </section>
          </div>
        </div>
      </div>`;
  }

  return { render, actions: actionsMap };
}
