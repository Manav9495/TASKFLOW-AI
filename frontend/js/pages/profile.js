/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Profile (CEO / Admin / Employee) - port of src/pages/ProfilePage.tsx. */
import { actions } from '../state.js';
import { icon } from '../utils.js';

const PEERS = [
  { name: 'Elena Rostova', initials: 'ER', role: 'VP Engineering • Lead Key 2', online: true },
  { name: 'David K.', initials: 'DK', role: 'Chief Commercial Officer', online: true },
  { name: 'Sarah Lin', initials: 'SL', role: 'General Counsel & Compliance', online: false },
];

function ceoView() {
  return `
    <div class="stack stack--lg">
      <div class="profile-hero card card--xl">
        <div class="profile-hero__glow"></div>
        <div class="row row--between row--wrap" style="position:relative;z-index:1;">
          <div class="row row--start row--wrap">
            <div class="profile-hero__avatar-wrap">
              <span class="profile-hero__avatar profile-hero__avatar--fallback" role="img" aria-label="Manav A.">MA</span>
              <span class="profile-hero__badge" title="Cryptographically Verified Sovereign Node">${icon('shield_with_heart', 'mi mi--xxs material-symbols-filled')}</span>
            </div>
            <div>
              <div class="row row--wrap" style="margin-bottom:4px;">
                <h1 class="t-headline-lg">Manav A.</h1>
                <span class="pill pill--mint t-semibold">Co-Founder</span>
              </div>
              <p class="t-body-lg t-primary t-semibold" style="margin-bottom:8px;">Chief Executive Officer &amp; Head of Product</p>
              <div class="row row--wrap t-label-md t-muted">
                <span class="row">${icon('mail', 'mi mi--xs t-outline')}manav@taskflow.ai</span><span class="t-outline">•</span>
                <span class="row">${icon('location_on', 'mi mi--xs t-outline')}San Francisco / Remote</span><span class="t-outline">•</span>
                <span class="row">${icon('verified', 'mi mi--xs t-outline')}Founding Team • Jan 2024</span>
                <span class="pill pill--neutral t-code">${icon('memory', 'mi mi--xxs t-primary')} Apple M3 Max Secure Enclave • Bound</span>
              </div>
            </div>
          </div>
          <div class="row row--wrap">
            <button type="button" class="btn btn--outline">${icon('key', 'mi mi--xs t-primary')} Hardware Key Auth</button>
            <button type="button" class="btn btn--outline">${icon('ios_share', 'mi mi--xs')} Export Board Telemetry</button>
            <button type="button" class="btn btn--primary">${icon('tune', 'mi mi--xs')} Executive Actions ${icon('expand_more', 'mi mi--xxs')}</button>
          </div>
        </div>
        <div class="profile-kpis">
          ${[
            { dot: 'dot--primary', label: 'Org Headcount', value: '142', sub: 'Active P2P nodes online', subColor: 't-primary' },
            { dot: 'dot--container', label: 'Runway & Burn', value: '28 Mo', sub: '$340k/mo net burn velocity', subColor: 't-muted' },
            { dot: 'dot--secondary', label: 'Consensus Speed', value: '4.2h', sub: '-38% vs Q3 baseline', subColor: 't-primary' },
            { dot: 'dot--container', label: 'Local AI Utilization', value: '94.8%', sub: 'Zero external cloud egress', subColor: 't-primary' },
          ]
            .map(
              (kpi) => `
              <div class="stack stack--sm">
                <span class="row t-label-sm t-muted"><span class="dot ${kpi.dot} dot--sm"></span>${kpi.label}</span>
                <span class="t-metric">${kpi.value}</span>
                <span class="t-label-sm ${kpi.subColor} t-medium">${kpi.sub}</span>
              </div>`,
            )
            .join('')}
        </div>
      </div>

      <div class="profile-grid">
        <div class="profile-main stack stack--lg">
          <div class="card card--xl stack">
            <div class="row row--between row--start">
              <div class="row row--start">
                <span class="metric__icon">${icon('gavel', 'mi mi--md')}</span>
                <div>
                  <h2 class="t-headline-sm">Executive Governance &amp; Veto Authority</h2>
                  <p class="t-label-md t-muted">Tier-0 multi-signature hardware orchestrator and emergency protocol controllers</p>
                </div>
              </div>
              <span class="pill pill--neutral t-code t-semibold">Quorum: Active (2/3)</span>
            </div>
            <div class="grid grid--3">
              ${[
                { title: 'Board Key Consensus', icon: 'fingerprint', metric: '2 / 3 Keys', desc: 'Manav A. & Lead Director verified. Third hardware key offline in safe custody.', footer1: 'Threshold reached', footer2: 'lock' },
                { title: 'Merkle Root Status', icon: 'account_tree', metric: 'Q1 Audit Signed', desc: 'Immutable hash 0x73d...8e11 committed to local distributed storage layer.', footer1: 'Block #1,940,214', footer2: null },
                { title: 'Signatory Status', icon: 'draw', metric: 'Sole Executive', desc: 'Authorized for Series B warrants, enterprise SLAs, and protocol fork vetoes.', footer1: 'Next Audit: in 14 days', footer2: null },
              ]
                .map(
                  (card) => `
                  <div class="muted-box stack" style="justify-content:space-between;">
                    <div>
                      <div class="row row--between"><span class="t-label-sm t-muted t-medium">${card.title}</span>${icon(card.icon, 'mi mi--xs t-primary')}</div>
                      <div class="t-metric">${card.metric}</div>
                      <p class="t-label-sm t-muted" style="margin-top:4px;">${card.desc}</p>
                    </div>
                    <div class="row row--between t-code t-primary t-semibold" style="margin-top:16px;padding-top:12px;font-size:11px;">
                      <span>${card.footer1}</span>
                      ${card.footer2 ? icon(card.footer2, 'mi mi--xxs') : '<span class="t-primary t-semibold">Verified</span>'}
                    </div>
                  </div>`,
                )
                .join('')}
            </div>
            <div class="muted-box row row--between row--wrap" style="background:var(--surface-container);">
              <div class="row row--start">
                <span class="metric__icon" style="background:var(--surface-container-lowest);color:var(--error);">${icon('emergency_home', 'mi mi--md')}</span>
                <div>
                  <h4 class="t-headline-sm">Emergency Workspace Killswitch &amp; Freeze</h4>
                  <p class="t-body-sm t-muted">Instantly rotate all peer session tokens, force local sandbox airgap, and notify board counsel.</p>
                </div>
              </div>
              <div class="row">
                <button type="button" class="btn btn--sm btn--outline">Audit Digest</button>
                <button type="button" class="btn btn--sm">Arm Protocol Freeze</button>
              </div>
            </div>
          </div>

          <div class="card card--xl stack">
            <div class="row row--between row--wrap">
              <div>
                <h2 class="t-headline-sm">Cross-Department Velocity &amp; Capital Telemetry</h2>
                <p class="t-label-md t-muted">Real-time throughput calculated from zero-knowledge local task completions</p>
              </div>
              <span class="pill pill--mint t-semibold">Efficiency Index: 1.48x</span>
            </div>
            <div class="stack">
              ${[
                { color: 'var(--primary)', label: 'Engineering & Distributed Core', meta: '84 commits/hr', pct: 96 },
                { color: 'var(--primary-container)', label: 'Product Architecture & UX', meta: '14 features in stage', pct: 92 },
                { color: 'var(--secondary)', label: 'Enterprise Pipeline & Go-to-Market', meta: '$1.8M qualified pipeline', pct: 88 },
              ]
                .map(
                  (bar) => `
                  <div class="stack stack--sm">
                    <div class="row row--between t-body-sm">
                      <span class="row t-semibold"><span class="dot dot--sm" style="background:${bar.color};border-radius:2px;"></span>${bar.label}</span>
                      <span class="row"><span class="t-code t-muted" style="font-size:12px;">${bar.meta}</span><span class="t-bold">${bar.pct}%</span></span>
                    </div>
                    <div class="progress" style="height:10px;"><div class="progress__bar" style="width:${bar.pct}%;background:${bar.color}"></div></div>
                  </div>`,
                )
                .join('')}
            </div>
            <div class="grid grid--2">
              <div class="muted-box stack">
                <div class="row row--between"><span class="t-label-sm t-muted t-medium">Burn vs Capital Output</span><span class="t-label-sm t-primary t-bold">+18.4% Efficiency</span></div>
                <svg class="profile-spark" fill="none" viewBox="0 0 300 64" aria-hidden="true">
                  <defs><linearGradient id="emeraldGrad" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#35e879" stop-opacity="0.35" /><stop offset="100%" stop-color="#35e879" stop-opacity="0" /></linearGradient></defs>
                  <path d="M0,52 Q40,48 80,42 T160,34 T220,18 T300,8 L300,64 L0,64 Z" fill="url(#emeraldGrad)" />
                  <path d="M0,52 Q40,48 80,42 T160,34 T220,18 T300,8" stroke="#006d32" stroke-linecap="round" stroke-width="2.5" />
                  <circle cx="160" cy="34" fill="#35e879" r="3.5" stroke="#ffffff" stroke-width="1.5" />
                  <circle cx="300" cy="8" fill="#006d32" r="4.5" stroke="#ffffff" stroke-width="2" />
                </svg>
                <div class="row row--between t-code t-muted" style="font-size:11px;"><span>Nov ($380k)</span><span>Dec ($360k)</span><span class="t-semibold" style="color:var(--on-surface)">Jan ($340k)</span></div>
              </div>
              <div class="muted-box stack">
                <div class="row row--between"><span class="t-label-sm t-muted t-medium">Live Org Sentiment &amp; Security</span><span class="row t-label-sm t-primary t-bold"><span class="dot dot--primary dot--sm"></span> Optimal</span></div>
                <div class="row" style="align-items:baseline;"><span class="t-metric">92<span class="t-body-sm t-muted" style="font-weight:400;">/100</span></span><span class="t-label-md t-muted">Anonymous pulse satisfaction</span></div>
                <div class="row row--between" style="background:color-mix(in srgb, var(--surface-container-lowest) 80%, transparent);border-radius:var(--radius-md);padding:10px;">
                  <span class="row t-label-sm t-medium">${icon('security', 'mi mi--xs t-primary')} Egress Leak Violations</span>
                  <span class="t-code t-primary t-bold" style="font-size:12px;">0 Across 142 Nodes</span>
                </div>
              </div>
            </div>
          </div>

          <div class="card card--xl stack">
            <div class="row row--between row--wrap">
              <div>
                <h2 class="t-headline-sm">Role Privileges &amp; Authorization Matrix</h2>
                <p class="t-label-md t-muted">Granular security capabilities bound to your cryptographic hardware identifier</p>
              </div>
              <span class="badge t-primary t-semibold" style="font-family:var(--font-mono);font-size:11px;">ROLE: EXEC_CEO_T0</span>
            </div>
            <div class="grid grid--2">
              ${[
                { icon: 'verified', title: 'Cross-Workspace Audit Access', desc: 'Unrestricted permission to read tamper-evident logs from all encrypted enterprise tenant pools.' },
                { icon: 'block', title: 'Veto Authority over Deployments', desc: 'Instant hardware override on production releases failing security criteria or customer compliance.' },
                { icon: 'key_vertical', title: 'Direct Enclave Master Key Access', desc: 'Privileged execution rights to re-key organizational vaults during planned security rotations.' },
                { icon: 'account_balance', title: 'Board & Investor Enclave Access', desc: 'Direct channel to sovereign cap-table datarooms, voting contracts, and automated legal filings.' },
              ]
                .map(
                  (permission) => `
                  <div class="row row--start muted-box">
                    ${icon(permission.icon, 'mi mi--md t-primary')}
                    <div>
                      <span class="t-body-md t-semibold">${permission.title}</span>
                      <p class="t-label-sm t-muted" style="margin-top:2px;">${permission.desc}</p>
                    </div>
                  </div>`,
                )
                .join('')}
            </div>
          </div>
        </div>

        <aside class="profile-side stack stack--lg">
          <div class="card card--xl stack">
            <div class="row row--between">
              <span class="row"><span class="dot dot--container"></span><h3 class="t-headline-sm">Executive Desk</h3></span>
              <span class="pill pill--mint t-semibold">Manav.AI active</span>
            </div>
            <p class="t-body-sm t-muted">Continuous local LLM synthesis of company git logs, board deliverables, and critical blocker trajectories.</p>
            <div class="muted-box stack stack--sm">
              <div class="row row--between"><span class="row t-label-sm t-bold t-error">${icon('warning', 'mi mi--xxs')}Dependency Blocker Detected</span><span class="t-code t-muted" style="font-size:10px;">28m ago</span></div>
              <p class="t-body-sm">3 cross-team dependencies detected between <span class="t-semibold t-primary">Arc Sync</span> and <span class="t-semibold t-primary">Primor Core</span>. Engineering sprint delta lagging by 2.4 days.</p>
              <div class="row row--between"><span class="t-label-sm t-muted">AI Recommendation: Sync leads</span><button type="button" class="btn btn--sm btn--outline">Ping VP Eng</button></div>
            </div>
            <div class="muted-box stack stack--sm">
              <div class="row row--between"><span class="row t-label-sm t-bold t-primary">${icon('auto_awesome', 'mi mi--xxs')}Telemetry Artifact Ready</span><span class="t-code t-muted" style="font-size:10px;">1h ago</span></div>
              <p class="t-body-sm">Board deck draft auto-compiled from local commit logs, financial reconciliations, and customer cohort signals.</p>
              <div class="row row--between"><span class="t-label-sm t-muted">Version 2.4-DRAFT</span><button type="button" class="btn btn--sm btn--outline">Review Artifact</button></div>
            </div>
            <div class="stack stack--sm">
              ${[
                { icon: 'description', label: 'Generate Board Brief' },
                { icon: 'pie_chart', label: 'Review Cap Table Enclave' },
              ]
                .map(
                  (button) => `
                  <button type="button" class="btn btn--block" style="justify-content:space-between;">
                    <span class="row">${icon(button.icon, 'mi mi--sm t-primary')}${button.label}</span>
                    ${icon('arrow_forward', 'mi mi--xs t-outline')}
                  </button>`,
                )
                .join('')}
            </div>
          </div>

          <div class="card card--xl stack">
            <div class="row row--between"><h3 class="t-headline-sm">Cryptographic Session</h3>${icon('lock_clock', 'mi mi--sm t-primary')}</div>
            ${[
              ['Primary Device', 'MBP 16" (M3 Max 128G)'],
              ['Local Vault Storage', '1.8 TB / Encrypted APFS'],
              ['Hardware Key Pair', 'YubiKey 5C NFC • Active'],
              ['Last Re-attestation', 'Today, 08:14 PST'],
            ]
              .map(
                ([key, value]) => `
                <div class="row row--between t-body-sm">
                  <span class="t-muted">${key}</span>
                  <span class="t-code t-semibold" style="font-size:12px;${key === 'Hardware Key Pair' ? 'color:var(--primary);' : ''}">${value}</span>
                </div>`,
              )
              .join('')}
            <div class="muted-box t-center">
              <span class="t-code t-muted" style="font-size:11px;display:block;margin-bottom:4px;">SOVEREIGN ATTESTATION SIGNATURE</span>
              <span class="t-code t-primary t-semibold" style="font-size:10px;word-break:break-all;user-select:all;">3a88c2b7d41f098ea43734b071e62bb6b8296a1572c608cbfe25c3</span>
            </div>
          </div>

          <div class="card card--xl stack">
            <div class="row row--between"><h3 class="t-headline-sm">Executive Core Peers</h3><span class="t-label-sm t-muted">4 Direct Leads</span></div>
            ${PEERS.map(
              (peer) => `
              <div class="row row--between" style="padding:8px;border-radius:var(--radius-md);">
                <div class="row">
                  <span class="avatar avatar--md avatar--fallback" role="img" aria-label="${peer.name}">${peer.initials}</span>
                  <div><span class="t-label-md t-semibold" style="display:block;">${peer.name}</span><span class="t-label-sm t-muted">${peer.role}</span></div>
                </div>
                <span class="dot ${peer.online ? 'dot--primary' : ''}" style="${peer.online ? '' : 'background:var(--surface-dim)'}"></span>
              </div>`,
            ).join('')}
          </div>
        </aside>
      </div>
    </div>`;
}

function adminView(local, rerender) {
  const iamRows = [
    { initials: 'EL', name: 'Evelyn Lin', email: 'e.lin@taskflow.ai', role: 'Dept Lead (Eng)', cred: 'TouchID FIDO2', peer: 'Peer #419 (Direct)', online: true },
    { initials: 'DC', name: 'Devon Chen', email: 'd.chen@taskflow.ai', role: 'Staff Engineer', cred: 'YubiKey Bio', peer: 'Peer #104 (Direct)', online: true },
    { initials: 'KR', name: 'Kavita Rao', email: 'k.rao@taskflow.ai', role: 'SecOps Analyst', cred: 'WebAuthn SoftKey', peer: 'Encrypted SQLite Relay', online: false },
  ].filter(
    (row) =>
      !local.nodeFilter.trim() ||
      row.name.toLowerCase().includes(local.nodeFilter.toLowerCase()) ||
      row.email.toLowerCase().includes(local.nodeFilter.toLowerCase()),
  );

  const terminalLogs = [
    { cls: 'terminal__line--muted', msg: '[14:32:01.04] Init WebRTC relay broadcast...' },
    { cls: 'terminal__line--ok', msg: '[14:32:01.12] Node #882 handshake verified (ECDSA P-256)' },
    { cls: '', msg: '[14:32:02.40] WAL delta sync: 12 peer blocks propagated' },
    { cls: 'terminal__line--ok', msg: '[14:32:03.01] CRDT vector clock reconciled across 14 peers' },
    { cls: '', msg: '[14:32:05.18] Key rotation heartbeat: OK' },
    { cls: 'terminal__line--muted', msg: '[14:32:08.50] Ephemeral buffer scrubbed (0 leaks)' },
  ];

  return `
    <div class="stack stack--lg">
      <div class="profile-hero card card--xl">
        <div class="profile-hero__glow"></div>
        <div class="row row--between row--wrap" style="position:relative;z-index:1;">
          <div class="row row--start row--wrap">
            <div class="profile-hero__avatar-wrap">
              <span class="profile-hero__avatar profile-hero__avatar--fallback" role="img" aria-label="Bessie A.">BA</span>
              <span class="profile-hero__badge">${icon('verified_user', 'mi mi--xs material-symbols-filled')}</span>
            </div>
            <div class="stack stack--sm">
              <div class="row row--wrap">
                <span class="t-headline-lg t-bold">Bessie A.</span>
                <span class="pill pill--inverse">${icon('vpn_key', 'mi mi--xxs t-primary-container')} Superuser (Root / Ops)</span>
                <span class="pill pill--mint"><span class="dot dot--primary dot--sm"></span> Air-Gapped Vault</span>
              </div>
              <p class="t-body-md t-muted t-medium">Principal Infrastructure &amp; Security Administrator</p>
              <div class="row row--wrap t-body-sm t-muted">
                <span class="row">${icon('mail', 'mi mi--xs t-outline')}bessie.a@taskflow.ai</span>
                <span class="row">${icon('corporate_fare', 'mi mi--xs t-outline')}Security &amp; Infrastructure Enclave</span>
                <span class="pill pill--neutral t-code">${icon('fingerprint', 'mi mi--xxs t-primary')} SHA-256: 8f4e•••c391</span>
                <span class="pill pill--neutral t-primary">${icon('usb', 'mi mi--xxs')} YubiKey 5C NFC • Active</span>
              </div>
            </div>
          </div>
          <div class="stack stack--sm">
            <button type="button" class="btn btn--primary">${icon('key', 'mi mi--sm')} Issue Emergency Token</button>
            <button type="button" class="btn btn--outline">${icon('gavel', 'mi mi--sm')} Revoke Node Access</button>
            <button type="button" class="btn">${icon('receipt_long', 'mi mi--sm')} Audit Logs</button>
          </div>
        </div>
      </div>

      <div class="grid grid--4">
        ${[
          { label: 'Active Mesh Nodes', icon: 'hub', metric: '142', metaSub: '0 compromised', pct: 100, foot: '100% mutual TLS attestation' },
          { label: 'Policy Compliance', icon: 'security', metric: '99.8%', metaSub: '+0.2% mo/mo', pct: 99.8, foot: 'SOC2 Type II & HIPAA air-gap valid' },
          { label: 'Security Incidents', icon: 'shield_with_heart', metric: '0 High', metaSub: '/ 2 Minor Warnings', pct: 95, foot: 'Both warnings mitigated via sandbox', barColor: 'var(--primary-container)' },
          { label: 'CRDT Sync Latency', icon: 'speed', metric: '14ms', metaSub: 'Global P2P', pct: 92, foot: 'SQLite WAL delta replication active' },
        ]
          .map(
            (kpi) => `
            <div class="metric">
              <div class="metric__top"><span>${kpi.label}</span>${icon(kpi.icon, 'mi mi--md t-primary')}</div>
              <div class="row" style="align-items:baseline;"><span class="metric__value">${kpi.metric}</span><span class="t-label-sm t-primary t-semibold">${kpi.metaSub}</span></div>
              <div class="progress progress--sm"><div class="progress__bar" style="width:${kpi.pct}%;background:${kpi.barColor ?? 'var(--primary)'}"></div></div>
              <span class="t-label-sm t-muted">${kpi.foot}</span>
            </div>`,
          )
          .join('')}
      </div>

      <div class="profile-grid">
        <div class="profile-main stack stack--lg">
          <div class="card card--xl stack">
            <div class="row row--between row--wrap">
              <div>
                <span class="row t-headline-sm t-bold">${icon('badge', 'mi mi--md t-primary')} IAM, Node Management &amp; Access Control</span>
                <p class="t-body-sm t-muted" style="margin-top:2px;">Granular peer privileges, session revoking, and dual-key token delegation.</p>
              </div>
              <div class="row">
                <div class="input-group" style="border-radius:var(--radius-full);padding-block:6px;">
                  ${icon('filter_list', 'mi mi--xs t-outline')}
                  <input id="node-filter" type="text" data-action="node-filter" value="${local.nodeFilter}" placeholder="Filter node ID..." style="width:144px;" />
                </div>
                <button type="button" class="btn btn--sm">Export Matrix</button>
              </div>
            </div>

            <div class="table-wrap">
              <table class="table table--head-fill">
                <thead><tr><th>User / Principal</th><th>Role Authorization</th><th>Hardware Credential</th><th>P2P Session Status</th><th class="t-right">Action</th></tr></thead>
                <tbody>
                  ${iamRows
                    .map(
                      (row) => `
                      <tr>
                        <td>
                          <div class="row">
                            <span class="avatar avatar--md avatar--fallback" style="background:var(--surface-container-high);color:${row.online ? 'var(--primary)' : 'var(--on-surface-variant)'};">${row.initials}</span>
                            <div><span class="t-semibold" style="display:block;">${row.name}</span><span class="t-code t-muted" style="font-size:11px;">${row.email}</span></div>
                          </div>
                        </td>
                        <td><span class="pill pill--neutral t-medium">${row.role}</span></td>
                        <td class="t-code t-muted" style="font-size:11px;">${row.cred}</td>
                        <td><span class="row t-label-sm"><span class="dot ${row.online ? 'dot--primary' : ''} dot--sm" style="${row.online ? '' : 'background:var(--secondary-fixed)'}"></span><span class="${row.online ? '' : 't-muted'}">${row.peer}</span></span></td>
                        <td class="t-right">
                          <div class="row" style="justify-content:flex-end;">
                            <button type="button" class="btn btn--icon" title="Manage Permissions">${icon('tune', 'mi mi--sm')}</button>
                            <button type="button" class="btn btn--icon" title="Terminate Session" style="color:var(--outline);">${icon('power_settings_new', 'mi mi--sm')}</button>
                          </div>
                        </td>
                      </tr>`,
                    )
                    .join('')}
                </tbody>
              </table>
            </div>

            <div class="row row--between row--wrap">
              <span class="t-label-sm t-muted">Showing ${iamRows.length} of 142 provisioned node keys</span>
              <div class="row">
                <button type="button" class="btn btn--sm btn--outline">Assign Employee</button>
                <button type="button" class="btn btn--sm btn--outline">Promote to Dept Lead</button>
                <button type="button" class="btn btn--sm btn--danger">Revoke Dormant Keys</button>
              </div>
            </div>
          </div>

          <div class="card card--xl stack">
            <div class="row row--between row--wrap">
              <div>
                <span class="row t-headline-sm t-bold">${icon('share', 'mi mi--md t-primary')} Enclave &amp; WebRTC Mesh Health</span>
                <p class="t-body-sm t-muted" style="margin-top:2px;">Real-time peer gossip synchronization &amp; zero-cloud egress validation.</p>
              </div>
              <span class="pill pill--neutral t-code t-primary t-medium"><span class="dot dot--container dot--sm"></span> 0.00 KB Cloud Egress</span>
            </div>
            <div class="mesh-box">
              <div class="stack">
                <span class="t-label-sm t-uppercase t-outline t-semibold">Local Mesh Topology</span>
                <span class="t-headline-md t-bold">Peer-to-Peer Vector Matrix</span>
                <p class="t-body-sm t-muted" style="max-width:380px;">Every mutation syncs across LAN WebRTC channels with zero unencrypted intermediary transit.</p>
                <div class="row" style="gap:16px;margin-top:8px;">
                  <span class="row t-code" style="font-size:11px;">${icon('sync', 'mi mi--xs t-primary')}WAL Sync: Valid</span>
                  <span class="row t-code" style="font-size:11px;">${icon('lock', 'mi mi--xs t-primary')}ChaCha20-Poly1305</span>
                </div>
              </div>
              <div style="position:relative;width:256px;height:144px;flex-shrink:0;">
                <svg class="t-primary" style="width:100%;height:100%;" fill="none" viewBox="0 0 240 120" aria-hidden="true">
                  <path d="M40 60 L120 25 M40 60 L120 95 M120 25 L200 60 M120 95 L200 60 M120 25 L120 95 M40 60 L200 60" stroke="#bbcbb9" stroke-dasharray="3 3" stroke-width="1.5" />
                  <path d="M40 60 L120 25 L200 60" stroke="currentColor" stroke-width="2" />
                  <circle cx="40" cy="60" fill="#eff4ff" r="12" stroke="currentColor" stroke-width="2.5" /><circle cx="40" cy="60" fill="currentColor" r="4" />
                  <circle cx="120" cy="25" fill="#eff4ff" r="14" stroke="currentColor" stroke-width="3" /><circle cx="120" cy="25" fill="#35e879" r="5" />
                  <circle cx="120" cy="95" fill="#eff4ff" r="10" stroke="#6c7b6c" stroke-width="2" /><circle cx="120" cy="95" fill="#6c7b6c" r="3.5" />
                  <circle cx="200" cy="60" fill="#eff4ff" r="12" stroke="currentColor" stroke-width="2.5" /><circle cx="200" cy="60" fill="currentColor" r="4" />
                  <circle cx="120" cy="25" r="20" stroke="currentColor" stroke-opacity="0.3" stroke-width="1" />
                </svg>
                <span class="t-code t-outline" style="position:absolute;bottom:4px;right:8px;font-size:11px;">14ms latency</span>
              </div>
            </div>
          </div>

          <div class="card card--xl stack">
            <span class="row t-headline-sm t-bold">${icon('policy', 'mi mi--md t-primary')} Admin Tier Authority Boundaries</span>
            <div class="grid grid--2">
              ${[
                { icon: 'check_circle', color: 't-primary', bg: 'var(--surface-container-low)', title: 'Full Sandbox Management', desc: 'Ability to deploy, halt, or isolate peer containers and mesh sockets on demand.' },
                { icon: 'check_circle', color: 't-primary', bg: 'var(--surface-container-low)', title: 'User Lifecycle Provisioning', desc: 'Full authority to mint cryptographic root keypairs and revoke compromised seats.' },
                { icon: 'check_circle', color: 't-primary', bg: 'var(--surface-container-low)', title: 'ZK Audit Log Inspection', desc: 'Inspect immutable audit streams verified via zero-knowledge proof validity hashes.' },
                { icon: 'lock_clock', color: 't-error', bg: 'color-mix(in srgb, var(--error-container) 20%, transparent)', title: 'Dual-Key Quorum Constraint', desc: 'Cannot view end-user encrypted documents without 2-of-3 Executive keyholder quorum.' },
              ]
                .map(
                  (permission) => `
                  <div class="row row--start" style="background:${permission.bg};border-radius:var(--radius-lg);padding:16px;">
                    ${icon(permission.icon, `mi mi--md ${permission.color}`)}
                    <div><span class="t-body-md t-semibold">${permission.title}</span><span class="t-body-sm t-muted" style="display:block;">${permission.desc}</span></div>
                  </div>`,
                )
                .join('')}
            </div>
          </div>
        </div>

        <aside class="profile-side stack stack--lg">
          <div class="card card--xl stack">
            <div>
              <span class="row t-headline-sm t-bold">${icon('toggle_on', 'mi mi--md t-primary')} Enforcement Rules</span>
              <p class="t-body-sm t-muted" style="margin-top:2px;">Active cryptographic constraints applied to all connected clients.</p>
            </div>
            <div class="stack">
              ${[
                { title: 'Mandatory FIDO2 WebAuthn', sub: 'Strict hardware passkey requirement', audit: 'ENF-782 • Verified' },
                { title: '15-min Inactivity Ephemeral Lock', sub: 'Purges memory buffer on screen idle', audit: 'POL-004 • Active' },
                { title: 'Zero-Knowledge Cloud Egress Filter', sub: 'Blocks any unhashed payloads', audit: 'AIR-991 • Enforced' },
                { title: 'CRDT Signature Verification', sub: 'Signs every delta state merge', audit: 'SIG-108 • Strict' },
              ]
                .map(
                  (rule) => `
                  <div class="row row--between row--start muted-box">
                    <div>
                      <span class="t-body-sm t-semibold" style="display:block;">${rule.title}</span>
                      <span class="t-label-sm t-muted">${rule.sub}</span>
                      <span class="t-code t-primary" style="display:block;margin-top:4px;font-size:11px;">${rule.audit}</span>
                    </div>
                    <input type="checkbox" class="switch" checked aria-label="${rule.title}" />
                  </div>`,
                )
                .join('')}
            </div>
          </div>

          <div class="terminal-card">
            <div class="row row--between">
              <span class="row t-headline-sm t-bold">${icon('terminal', 'mi mi--md t-primary-container')} Ops Terminal</span>
              <span class="badge" style="background:color-mix(in srgb, var(--surface-container) 20%, transparent);color:var(--primary-fixed-dim);font-family:var(--font-mono);">LIVE FEED</span>
            </div>
            <div class="terminal" style="background:rgba(0,0,0,0.3);height:176px;overflow-y:auto;user-select:all;">
              ${terminalLogs.map((log) => `<div class="${log.cls}">${log.msg}</div>`).join('')}
              <div class="row" style="gap:6px;color:var(--primary-fixed-dim);"><span>&gt; awaiting admin daemon signal</span><span class="terminal__cursor"></span></div>
            </div>
            <div class="stack stack--sm">
              <span class="t-label-sm t-uppercase t-outline t-medium">Quick Operator Primitives</span>
              ${[
                { icon: 'sync_lock', label: 'Rotate Mesh Keys', meta: '30s cycle', primary: true },
                { icon: 'cleaning_services', label: 'Prune Ephemeral Buffers', meta: 'Scrub', primary: false },
                { icon: 'verified', label: 'Force Re-attestation', meta: 'All Nodes', primary: false },
              ]
                .map(
                  (op) => `
                  <button type="button" class="btn btn--block" style="justify-content:space-between;${op.primary ? 'background:color-mix(in srgb, var(--primary) 20%, transparent);color:var(--primary-container);' : 'background:rgba(255,255,255,0.06);color:var(--inverse-on-surface);'}">
                    <span class="row">${icon(op.icon, 'mi mi--xs')}${op.label}</span>
                    <span class="t-code" style="font-size:11px;opacity:0.75;">${op.meta}</span>
                  </button>`,
                )
                .join('')}
            </div>
          </div>
        </aside>
      </div>
    </div>
    ${void rerender}`;
}

function employeeView() {
  return `
    <div class="stack stack--lg">
      <div class="profile-hero card card--xl">
        <div class="profile-hero__glow"></div>
        <div class="row row--between row--wrap" style="position:relative;z-index:1;">
          <div class="row row--start row--wrap">
            <div class="profile-hero__avatar-wrap">
              <span class="profile-hero__avatar profile-hero__avatar--fallback" role="img" aria-label="Alex M.">AM</span>
              <span class="profile-hero__badge">${icon('verified', 'mi mi--xs material-symbols-filled')}</span>
            </div>
            <div class="stack stack--sm">
              <div class="row row--wrap">
                <h1 class="t-headline-lg t-bold">Alex M.</h1>
                <span class="pill pill--neutral t-medium">Senior Frontend Engineer</span>
                <span class="pill pill--mint t-code t-semibold">${icon('lock', 'mi mi--xxs')}Local Enclave Active</span>
              </div>
              <div class="row row--wrap t-body-sm t-muted">
                <span class="row">${icon('domain', 'mi mi--xs t-outline')}Core UI &amp; App Architecture</span>
                <span class="row">${icon('alternate_email', 'mi mi--xs t-outline')}alex.m@taskflow.ai</span>
                <span class="row">${icon('supervisor_account', 'mi mi--xs t-outline')}Reports to: <strong class="t-medium" style="color:var(--on-surface)">Brandie S. (Arc Lead)</strong></span>
              </div>
              <div class="row row--wrap" style="margin-top:8px;">
                ${icon('hard_drive', 'mi mi--xs t-primary')}
                <span class="t-label-sm t-medium">Local Enclave: 14.2 GB Allocated</span>
                <span class="t-label-sm t-muted">(4.8 GB Used)</span>
                <div class="progress progress--sm" style="width:176px;"><div class="progress__bar progress__bar--container" style="width:33.8%"></div></div>
                <span class="t-code t-muted" style="font-size:11px;">33.8%</span>
              </div>
            </div>
          </div>
          <div class="row row--wrap">
            <button type="button" class="btn btn--outline">${icon('edit', 'mi mi--sm')} Edit Profile Info</button>
            <button type="button" class="btn btn--outline">${icon('key', 'mi mi--sm t-primary')} Connect Hardware Key</button>
            <button type="button" class="btn btn--primary">${icon('upgrade', 'mi mi--sm')} Request Elevation</button>
          </div>
        </div>
        <div class="profile-kpis">
          ${[
            { icon: 'timer', label: 'Current Sprint Focus', value: '38.5', unit: 'hrs', extra: null },
            { icon: 'merge', label: 'PRs Merged (Cycle)', value: '14', unit: '', extra: '↑ +3' },
            { icon: 'speed', label: 'Review Turnaround', value: '1.8', unit: 'hrs', extra: null },
            { icon: 'bolt', label: 'Pomodoro Completion', value: '92%', unit: '', extra: null },
          ]
            .map(
              (stat) => `
              <div class="row">
                <span class="metric__icon" style="width:40px;height:40px;">${icon(stat.icon, 'mi mi--md')}</span>
                <div>
                  <span class="t-label-sm t-muted" style="display:block;">${stat.label}</span>
                  <span class="t-metric">${stat.value}${stat.unit ? `<span class="t-body-sm t-muted" style="font-weight:400;margin-left:4px;">${stat.unit}</span>` : ''}${stat.extra ? `<span class="t-body-sm t-primary t-medium" style="margin-left:4px;">${stat.extra}</span>` : ''}</span>
                </div>
              </div>`,
            )
            .join('')}
        </div>
      </div>

      <div class="profile-grid">
        <div class="profile-main stack stack--lg">
          <div class="card card--lg stack">
            <div class="row row--between">
              <span class="row">${icon('source_environment', 'mi mi--md t-primary')}<h2 class="t-headline-md">Assigned Projects &amp; Workstreams</h2></span>
              <span class="pill pill--neutral t-medium">3 Active Targets</span>
            </div>
            <div class="grid grid--3">
              ${[
                { tag: 'PRI-88', title: 'Primor Project', desc: 'Core WebRTC UI real-time streaming pipeline & canvas synchronization.', branch: 'feat/webrtc-av', time: '4 mins ago', active: true },
                { tag: 'ARC-DS', title: 'Design System v2.4', desc: 'Component parity audit, pill navigation styling, and high-velocity token mapping.', branch: 'tokens/pill-fix', time: '2 hrs ago', active: true },
                { tag: 'CHM-12', title: 'Meeting Chamber UI', desc: 'Optimization of local telemetry monitors and zero-latency audio meter renderer.', branch: 'perf/canvas-2d', time: 'Yesterday', active: false },
              ]
                .map(
                  (project) => `
                  <div class="muted-box stack" style="justify-content:space-between;">
                    <div>
                      <div class="row row--between"><span class="badge t-primary t-semibold" style="font-family:var(--font-mono);">${project.tag}</span><span class="dot dot--sm" style="background:${project.active ? 'var(--primary-container)' : 'var(--outline-variant)'}"></span></div>
                      <h3 class="t-headline-sm" style="margin-top:8px;">${project.title}</h3>
                      <p class="t-body-sm t-muted" style="margin-top:4px;">${project.desc}</p>
                    </div>
                    <div class="row row--between t-label-sm t-muted" style="margin-top:16px;padding-top:12px;">
                      <span>Branch: <code class="t-code">${project.branch}</code></span>
                      <span class="${project.active ? 't-primary t-medium' : ''}">${project.time}</span>
                    </div>
                  </div>`,
                )
                .join('')}
            </div>

            <div class="stack" style="margin-top:8px;">
              <div class="row row--between">
                <span class="row t-label-md t-semibold">${icon('commit', 'mi mi--xs t-outline')}Active Git Stream &amp; Local Enclave Sync</span>
                <span class="row t-code t-primary" style="font-size:11px;"><span class="dot dot--primary dot--sm"></span>Head synchronized</span>
              </div>
              ${[
                { hash: 'e82a91f', msg: 'fix(audio-bridge): debounce WebRTC echo-cancellation switchboard', tag: '#PRI-882', time: '18m ago' },
                { hash: '91c402b', msg: 'refactor(tokens): harmonize high-velocity spring green borders on pills', tag: '#ARC-8942', time: '3h ago' },
                { hash: 'f4a2890', msg: 'feat(chamber): connect WebRTC session telemetry to floating pill', tag: '#CHM-12', time: 'Yesterday' },
              ]
                .map(
                  (commit) => `
                  <div class="row row--between" style="background:var(--surface);border-radius:var(--radius-lg);padding:10px;">
                    <div class="row grow" style="min-width:0;">
                      <span class="badge t-code shrink-0">${commit.hash}</span>
                      <p class="t-body-sm t-truncate">${commit.msg}</p>
                      <span class="badge t-primary shrink-0">${commit.tag}</span>
                    </div>
                    <span class="t-label-sm t-outline shrink-0" style="margin-left:12px;">${commit.time}</span>
                  </div>`,
                )
                .join('')}
            </div>
          </div>

          <div class="card card--lg stack">
            <div class="row row--between">
              <div>
                <h2 class="t-headline-md row">${icon('assignment_turned_in', 'mi mi--md t-primary')}Next Assigned Focus Tasks</h2>
                <p class="t-body-sm t-muted">Top priority deliverables mapped to your current local sprint session.</p>
              </div>
              <button type="button" class="pill pill--mint t-semibold">${icon('play_circle', 'mi mi--xs')}Start Focus Session</button>
            </div>
            ${[
              { badge: 'Critical P0', badgeColor: 't-error', bg: 'color-mix(in srgb, var(--error-container) 40%, transparent)', title: 'Refactor WebRTC multi-peer handshake handler', desc: 'Resolve reconnect loop when local enclave switches between Wi-Fi and 10GbE fiber rail.', est: '2.5h' },
              { badge: 'Sprint P1', badgeColor: 't-primary', bg: 'color-mix(in srgb, var(--secondary-container) 40%, transparent)', title: 'Validate Tailwind token extraction in Figma plugin', desc: 'Sync tokens across 42 new frosted glass components with Brandie S. signoff.', est: '1.0h' },
              { badge: 'Sprint P2', badgeColor: 't-muted', bg: 'var(--surface-container)', title: 'Draft technical spec for local-first encrypted sqlite sync', desc: 'Document CRDT merge patterns for asynchronous teammate contributions.', est: '4.0h' },
            ]
              .map(
                (task) => `
                <div class="row row--between row--wrap muted-box">
                  <div class="row row--start">
                    <span class="checkbox-tile"></span>
                    <div>
                      <div class="row row--wrap">
                        <span class="badge ${task.badgeColor}" style="background:${task.bg};">${task.badge}</span>
                        <span class="t-headline-sm">${task.title}</span>
                      </div>
                      <p class="t-body-sm t-muted" style="margin-top:4px;">${task.desc}</p>
                    </div>
                  </div>
                  <div class="row">
                    <span class="badge">Est: ${task.est}</span>
                    <button type="button" class="btn btn--sm btn--outline">Launch Branch</button>
                  </div>
                </div>`,
              )
              .join('')}
          </div>
        </div>

        <aside class="profile-side stack stack--lg">
          <div class="card card--lg stack">
            <div class="row row--between"><span class="row">${icon('memory', 'mi mi--md t-primary')}<h2 class="t-headline-sm">Privacy &amp; Sandbox</h2></span><span class="pill pill--mint t-code">Encrypted</span></div>
            <div class="muted-box stack stack--sm">
              <div class="row row--between"><span class="t-label-md t-semibold">On-Device AI Engine</span><span class="t-label-sm t-primary t-medium">Zero-Cloud Leak</span></div>
              <p class="t-body-sm t-muted">Llama-3 8B Quantized (Local inference only via Apple Silicon / Vulkan ML).</p>
              <div class="row row--between t-label-sm t-muted"><span>VRAM Allocation Cap</span><span class="t-code t-semibold" style="color:var(--on-surface)">8.0 GB / 32 GB</span></div>
              <div class="progress progress--sm"><div class="progress__bar" style="width:25%"></div></div>
            </div>
            <div class="muted-box stack stack--sm">
              <div class="row row--between"><span class="t-label-md t-semibold">Focus &amp; DND Switchboard</span>${icon('do_not_disturb_on', 'mi mi--xs t-primary')}</div>
              <p class="t-body-sm t-muted">25m Focus / 5m Recovery interval. Auto-mutes WebRTC incoming pings.</p>
              ${['Auto-DND Slack & WebRTC ringers', 'Auto-generate PR standup summary', 'Local encrypted scratchpad sync']
                .map(
                  (item) => `
                  <label class="row row--between t-label-sm">
                    <span>${item}</span><input type="checkbox" class="checkbox" checked />
                  </label>`,
                )
                .join('')}
            </div>
          </div>

          <div class="card card--lg stack">
            <div class="row row--between"><h2 class="t-headline-sm row">${icon('hub', 'mi mi--md t-primary')}Workstation Shortcuts</h2><span class="t-label-sm t-outline">v2.4 Ready</span></div>
            <div class="grid grid--2">
              ${[
                { icon: 'terminal', label: 'VS Code Enclave', sub: 'Active Socket' },
                { icon: 'settings_ethernet', label: 'WebRTC Bridge', sub: 'Port 9021' },
                { icon: 'style', label: 'Token Exporter', sub: 'Figma REST' },
                { icon: 'edit_note', label: 'Scratchpad Sync', sub: 'E2E Encrypted' },
              ]
                .map(
                  (shortcut) => `
                  <a href="#" class="muted-box stack stack--sm" style="gap:6px;">
                    <span class="metric__icon" style="background:var(--surface-container-lowest);">${icon(shortcut.icon, 'mi mi--sm')}</span>
                    <span class="t-label-md t-semibold">${shortcut.label}</span>
                    <span class="t-label-sm t-muted">${shortcut.sub}</span>
                  </a>`,
                )
                .join('')}
            </div>
          </div>

          <div class="card card--lg stack">
            <span class="row">${icon('verified_user', 'mi mi--md t-primary')}<h2 class="t-headline-sm">Permissions Boundary</h2></span>
            <p class="t-body-sm t-muted">Enforced by cryptographic enclave tokens issued by Core Admin cluster.</p>
            <ul class="stack stack--sm t-body-sm">
              ${[
                { icon: 'check_circle', color: 't-primary', text: 'Read/Write Access to Assigned Repos & Documents', muted: false },
                { icon: 'check_circle', color: 't-primary', text: 'Standard WebRTC Meeting Host & Screen Privileges', muted: false },
                { icon: 'shield', color: 't-outline', text: 'Sandboxed Local-Only Telemetry (No Org-Wide Veto)', muted: true },
                { icon: 'lock_clock', color: 't-outline', text: 'Elevation Requires Admin Dual-Key Approval', muted: true },
              ]
                .map(
                  (permission) => `
                  <li class="row row--start ${permission.muted ? 't-muted' : ''}">${icon(permission.icon, `mi mi--sm ${permission.color}`)}<span>${permission.text}</span></li>`,
                )
                .join('')}
            </ul>
            <a href="#" class="row t-label-sm t-primary t-semibold">View cryptographic session audit trail ${icon('arrow_forward', 'mi mi--xxs')}</a>
          </div>
        </aside>
      </div>
    </div>`;
}

export function createProfilePage({ rerender }) {
  const local = { nodeFilter: '' };

  const actionsMap = {
    'role-switch': (el) => actions.setProfileRole(el.dataset.role),
    'node-filter': (el) => {
      local.nodeFilter = el.value;
      rerender();
    },
  };

  return {
    render(state) {
      const role = state.profileRole ?? 'ceo';
      return `
        <div class="page profile-page">
          <div class="row row--between row--wrap" style="padding-bottom:8px;">
            <div class="row row--wrap">
              <span class="pill pill--neutral t-semibold t-uppercase" style="letter-spacing:0.06em;">
                <span class="dot dot--container dot--sm"></span>
                ${role === 'ceo' ? 'Executive' : role === 'admin' ? 'Administrator' : 'Contributor'}
                <span class="t-outline" style="font-family:var(--font-mono);font-size:10px;">•</span>
                <span class="t-primary t-bold">${role === 'ceo' ? 'Tier 0 Global Clearance' : role === 'admin' ? 'Tier 1 IAM & Infrastructure' : 'Workspace Level 2'}</span>
              </span>
              <span class="pill pill--neutral t-code t-medium">${icon('verified_user', 'mi mi--xxs t-primary material-symbols-filled')} Ed25519: 0x9f4a...7c2e</span>
            </div>
            <div class="tabs" style="background:var(--surface-container-high);">
              ${[
                { id: 'ceo', label: 'CEO (Executive)' },
                { id: 'admin', label: 'Admin (Ops)' },
                { id: 'employee', label: 'Employee' },
              ]
                .map(
                  (pill) => `
                  <button type="button" class="tab ${role === pill.id ? 'is-active' : ''}" data-action="role-switch" data-role="${pill.id}" style="${role === pill.id ? 'background:var(--surface-container-lowest);color:var(--on-surface);box-shadow:var(--shadow-sm);' : ''}">
                    ${role === pill.id ? '<span class="dot dot--container dot--sm"></span>' : ''}${pill.label}
                  </button>`,
                )
                .join('')}
            </div>
          </div>

          ${role === 'ceo' ? ceoView() : role === 'admin' ? adminView(local, rerender) : employeeView()}
        </div>`;
    },
    actions: actionsMap,
  };
}
