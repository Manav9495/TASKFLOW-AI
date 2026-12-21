/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Documents & specs vault - port of src/pages/DocumentsPage.tsx. */
import { actions } from '../state.js';
import { AVATARS } from '../data.js';
import { avatarHtml, escapeHtml, icon } from '../utils.js';

const PINNED_SPECS = [
  {
    id: 'pin-1',
    name: 'Product_Brief.txt',
    desc: 'Core architectural objectives for autonomous background sync and encrypted key storage.',
    metaLeft: '3,420 words',
    metaRight: '12m ago',
    author: 'Brandie C.',
    avatar: AVATARS.brandie,
    tag: 'Roadmaps',
    statusBadge: 'In Progress',
    statusTone: 'success',
    icon: 'article',
    cornerGradient: 'from-primary-container/20',
    docData: {
      id: 'doc-1',
      name: 'Product_Brief.txt',
      type: 'txt',
      size: '24.19 KB',
      project: 'Primor Project',
      author: 'Brandie C.',
      updatedAt: '12m ago',
      syncStatus: 'In progress',
      progress: 43,
      sha256: 'e3b0c442...98fc1c14',
      contentPreview:
        'Primor Enterprise Portal v2.4 focuses on sub-20ms CRDT local conflict convergence with zero cloud metadata leakage. Key milestones include RBAC enclave isolation, encrypted receipt exports, and automated meeting action extraction.',
    },
  },
  {
    id: 'pin-2',
    name: 'Architecture_Overview.md',
    desc: 'Full state tree representation, conflict-free replicated data types (CRDTs), and engine loop.',
    metaLeft: '412 KB',
    metaRight: 'AI Vectorized',
    metaRightPrimary: true,
    metaRightIcon: 'psychology',
    tag: 'Architecture',
    statusBadge: 'Verified',
    statusTone: 'info',
    badgeChip: ['Primor', 'Crypto'],
    icon: 'code_blocks',
    cornerGradient: 'from-primary/20',
    docData: {
      id: 'doc-3',
      name: 'Architecture_Overview.md',
      type: 'md',
      size: '412 KB',
      project: 'Primor Project',
      author: 'Esther W.',
      updatedAt: '12m ago',
      syncStatus: 'RAG Staged',
      progress: 100,
      sha256: '8f4e...c391',
      contentPreview:
        '# Architecture Overview: Local-First State Sync & Conflict-Free Replication\nEvery workspace document and state vector is materialized inside local SQLite 3.42 WAL mode storage before attempting zero-knowledge peer replication via authenticated secure transport (ChaCha20-Poly1305).',
    },
  },
  {
    id: 'pin-3',
    name: 'Sprint_32_Backlog.md',
    desc: 'Linear synced backlog tasks for client telemetry, auth tokens, and offline caching metrics.',
    metaLeft: '48 KB',
    metaRight: '1h ago',
    author: 'Esther W.',
    avatar: AVATARS.esther,
    tag: 'Roadmaps',
    statusBadge: 'Linear Synced',
    statusTone: 'default',
    icon: 'table_chart',
    cornerGradient: 'from-secondary-fixed/30',
    docData: {
      id: 'doc-5',
      name: 'Sprint_32_Backlog.md',
      type: 'md',
      size: '48 KB',
      project: 'Arc Company',
      author: 'Esther W.',
      updatedAt: '1h ago',
      syncStatus: 'Vectorized',
      progress: 100,
      sha256: '7c2e90b1...118a43fe',
      contentPreview:
        '## Sprint 32 Priorities\n- [ ] Move SQLite VFS driver to worker threads\n- [ ] Stress test 50,000 synthetic CRDT write ops\n- [x] Verify WebRTC 12-peer SFU fallback boundary',
    },
  },
  {
    id: 'pin-4',
    name: 'Client_NDA_ArcCompany.pdf',
    desc: 'Bilateral non-disclosure agreement for Q3 AI agent deployment and telemetry export.',
    metaLeft: '1.4 MB',
    metaRight: 'AES-256',
    metaRightPrimary: true,
    tag: 'Security',
    statusBadge: 'Signed',
    statusTone: 'success',
    badgeChip: ['Legal / Arc'],
    icon: 'lock',
    cornerGradient: 'from-inverse-surface/10',
    docData: {
      id: 'doc-nda',
      name: 'Client_NDA_ArcCompany.pdf',
      type: 'pdf',
      size: '1.4 MB',
      project: 'Arc Company',
      author: 'Bessie A.',
      updatedAt: 'Yesterday',
      syncStatus: 'Encrypted',
      progress: 100,
      sha256: '2c88d1e4...a014f7c2',
      contentPreview:
        'Bilateral Mutual Non-Disclosure & Zero-Knowledge Data Processing Addendum between Taskflow AI Enterprise and Arc Company. Signed cleanly via Ed25519 hardware attestation.',
    },
  },
];

const STATIC_SPEC_ROWS = [
  {
    doc: {
      id: 'spec-sync-engine',
      name: 'sync_engine.rs',
      type: 'rs',
      size: '32.4 KB',
      project: 'Primor Project',
      author: 'Masud A.',
      updatedAt: '14m ago',
      syncStatus: 'Vectorized',
      progress: 100,
      sha256: '8f4e...c391',
      contentPreview:
        'Rust engine handling SQLite Write-Ahead Logging, Merkle root attestation, & CRDT delta vector reconciliation across local enclave peers.',
    },
    codeTag: 'RUST',
    subtitle: 'Rust engine handling SQLite Write-Ahead Logging & CRDT',
    icon: 'code',
    iconColor: 't-primary',
    ragLabel: 'Vectorized (512d)',
    ragTone: 'green',
    avatar: AVATARS.manavAlt,
    initials: 'MA',
  },
  {
    doc: {
      id: 'spec-tokens',
      name: 'Design_System_Tokens.json',
      type: 'json',
      size: '18.1 KB',
      project: 'Sullivan Mobile',
      author: 'Brandie C.',
      updatedAt: '1h ago',
      syncStatus: 'Synced local',
      progress: 100,
      sha256: '4a11ce09...7712b9a2',
      contentPreview:
        'Full typography, color scales, semantic tokens, frosted glass surface layers, and elevation levels for Taskflow AI v2.4.',
    },
    codeTag: 'JSON',
    subtitle: 'Full typography, color scales, semantic tokens, and elevation levels',
    icon: 'data_object',
    iconColor: 't-muted',
    ragLabel: 'Indexed',
    ragTone: 'mint',
    avatar: AVATARS.brandie,
    initials: 'BC',
  },
  {
    doc: {
      id: 'doc-2',
      name: 'Q2_Roadmap.pdf',
      type: 'pdf',
      size: '1.2 MB',
      project: 'Arc Company',
      author: 'Bessie A.',
      updatedAt: '3h ago',
      syncStatus: 'Synced local',
      progress: 100,
      sha256: '8f4e2a19...31dc77a2',
      contentPreview:
        'Stakeholder deliverable milestones, hiring projections, and SLA targets for Q2 sovereign edge deployment.',
    },
    codeTag: 'PDF',
    subtitle: 'Stakeholder deliverable milestones, hiring projections, and SLA targets',
    icon: 'picture_as_pdf',
    iconColor: 't-primary',
    ragLabel: 'OCR Parsed',
    ragTone: 'neutral',
    avatar: AVATARS.bessie,
    initials: 'BA',
  },
  {
    doc: {
      id: 'spec-threat-model',
      name: 'Security_Threat_Model_v2.md',
      type: 'md',
      size: '95.2 KB',
      project: 'Trustworth Fin',
      author: 'Esther W.',
      updatedAt: 'Yesterday',
      syncStatus: 'Vectorized',
      progress: 100,
      sha256: '9b4410f8...002a71d1',
      contentPreview:
        'Zero-trust threat landscape, enclave boundaries, hardware key attestation, and local AES-256-GCM encryption keys.',
    },
    codeTag: 'MD',
    subtitle: 'Zero-trust threat landscape, enclave boundaries, and local encryption keys',
    icon: 'security',
    iconColor: 't-muted',
    ragLabel: 'Vectorized (512d)',
    ragTone: 'green',
    avatar: AVATARS.esther,
    initials: 'EW',
  },
  {
    doc: {
      id: 'spec-biometric-rfc',
      name: 'Biometric_Auth_RFC.md',
      type: 'md',
      size: '64.0 KB',
      project: 'Primor Project',
      author: 'Masud A.',
      updatedAt: 'Oct 22',
      syncStatus: 'RAG Staged',
      progress: 100,
      sha256: '5f0912c8...4e1099ac',
      contentPreview:
        'Hardware security module (HSM) Touch ID integration on Apple Silicon & YubiKey 5C NFC FIDO2 passkey validation.',
    },
    codeTag: 'RFC',
    subtitle: 'Hardware security module (HSM) Touch ID integration on Apple Silicon',
    icon: 'fingerprint',
    iconColor: 't-primary',
    ragLabel: 'Indexed',
    ragTone: 'mint',
    avatar: AVATARS.alex,
    initials: 'MA',
  },
];

const WORKSPACES = ['All', 'Primor Project', 'Sullivan Mobile', 'Arc Company', 'Trustworth Fin', 'Local Vault'];

export function createDocumentsPage({ rerender }) {
  const local = { searchQuery: '', viewMode: 'grid', tagFilter: 'All', workspaceFilter: 'All', sortAsc: false };
  let latestRows = [];

  const combinedRows = (state) => {
    const staticNames = new Set(STATIC_SPEC_ROWS.map((row) => row.doc.name));
    const userAdded = state.documents
      .filter((doc) => !staticNames.has(doc.name))
      .map((doc) => ({
        doc,
        codeTag: doc.type.toUpperCase(),
        subtitle: doc.contentPreview,
        icon: doc.type === 'pdf' ? 'picture_as_pdf' : doc.type === 'json' ? 'data_object' : doc.type === 'zip' ? 'folder_zip' : 'article',
        iconColor: 't-primary',
        ragLabel: doc.syncStatus,
        ragTone: doc.syncStatus === 'Vectorized' || doc.syncStatus === 'RAG Staged' ? 'green' : 'mint',
        avatar: AVATARS.manav,
        initials: doc.author
          .split(' ')
          .map((part) => part[0])
          .join('')
          .slice(0, 2)
          .toUpperCase(),
      }));

    let rows = [...STATIC_SPEC_ROWS, ...userAdded];
    if (local.workspaceFilter !== 'All') rows = rows.filter((row) => row.doc.project === local.workspaceFilter);
    if (local.searchQuery.trim()) {
      const query = local.searchQuery.toLowerCase();
      rows = rows.filter(
        (row) =>
          row.doc.name.toLowerCase().includes(query) ||
          row.doc.project.toLowerCase().includes(query) ||
          row.subtitle.toLowerCase().includes(query) ||
          row.doc.author.toLowerCase().includes(query),
      );
    }
    if (local.sortAsc) rows = [...rows].reverse();
    return rows;
  };

  const filteredPinned = () =>
    PINNED_SPECS.filter((spec) => {
      if (local.tagFilter !== 'All' && spec.tag !== local.tagFilter) return false;
      if (local.searchQuery.trim()) {
        const query = local.searchQuery.toLowerCase();
        return (
          spec.name.toLowerCase().includes(query) ||
          spec.desc.toLowerCase().includes(query) ||
          (spec.badgeChip ?? []).some((chip) => chip.toLowerCase().includes(query))
        );
      }
      return true;
    });

  const actionsMap = {
    search: (el) => {
      local.searchQuery = el.value;
      rerender();
    },
    'set-view': (el) => {
      local.viewMode = el.dataset.view;
      rerender();
    },
    'new-document': () => document.getElementById('doc-upload')?.click(),
    upload: (el) => {
      const file = el.files?.[0];
      if (!file) return;
      const ext = file.name.split('.').pop()?.toLowerCase();
      const mappedType = ['pdf', 'md', 'txt', 'json', 'zip', 'rs'].includes(ext) ? ext : 'txt';
      actions.addDocument({
        name: file.name,
        type: mappedType,
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        project: 'Local Vault',
        author: 'Manav A.',
        updatedAt: 'Just now',
        syncStatus: 'Vectorized',
        progress: 100,
        sha256: `${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 10)}`,
        contentPreview: `Encrypted local document "${file.name}" ingested into Taskflow AI SQLite RAG store.`,
      });
      el.value = '';
    },
    'tag-filter': (el) => {
      local.tagFilter = el.dataset.tag;
      rerender();
    },
    'workspace-filter': (el) => {
      local.workspaceFilter = el.value;
      rerender();
    },
    'toggle-sort': () => {
      local.sortAsc = !local.sortAsc;
      rerender();
    },
    'preview-pinned': (el) => {
      const spec = PINNED_SPECS.find((item) => item.id === el.dataset.id);
      if (spec) actions.setPreviewDoc(spec.docData);
    },
    'preview-row': (el) => {
      const row = latestRows[Number(el.dataset.index)];
      if (row) actions.setPreviewDoc(row.doc);
    },
    'export-sqlite': () => actions.notify('Exported SQLite 3.42 encrypted WAL bundle (24.19 MB).'),
    'git-lfs': () => actions.notify('Synced 128 LFS pointers across local mesh peers.'),
  };

  function render(state) {
    const rows = combinedRows(state);
    latestRows = rows;
    const pinned = filteredPinned();

    return `
      <div class="page documents-page">
        <input id="doc-upload" type="file" class="sr-only" aria-label="Upload a document" data-action="upload" />

        <div class="card docs-toolbar">
          <div class="stack stack--sm">
            <div class="row row--wrap">
              <span class="eyebrow row"><span class="dot dot--pulse dot--sm"></span> Knowledge Base &amp; Local Vault</span>
              <span class="t-outline" style="font-size:12px;">•</span>
              <span class="t-code t-muted">SQLite 3.42 + Git LFS Synced</span>
            </div>
            <div class="row row--wrap">
              <h1 class="section-head__title">Documents &amp; Specs</h1>
              <span class="pill pill--mint t-semibold">${120 + state.documents.length} Local Files</span>
              <span class="pill pill--neutral">${icon('verified_user', 'mi mi--xxs t-primary')} Zero-Cloud Leak</span>
            </div>
          </div>

          <div class="row row--wrap">
            <div class="input-group" style="background:var(--surface-container-low);width:256px;">
              ${icon('search', 'mi mi--sm t-outline')}
              <input id="doc-search" type="text" aria-label="Filter documents" data-action="search" value="${escapeHtml(local.searchQuery)}" placeholder="Filter specs, notes, code..." />
              <kbd class="kbd">⌘F</kbd>
            </div>
            <div class="tabs" style="box-shadow:none;background:var(--surface-container-low);">
              ${[
                { id: 'grid', label: 'Grid', icon: 'grid_view' },
                { id: 'list', label: 'List', icon: 'view_list' },
                { id: 'graph', label: 'Graph', icon: 'hub' },
              ]
                .map(
                  (view) => `
                  <button type="button" class="tab ${local.viewMode === view.id ? 'is-active' : ''}" data-action="set-view" data-view="${view.id}">
                    ${icon(view.icon, 'mi mi--xxs')}<span class="docs-view-label">${view.label}</span>
                  </button>`,
                )
                .join('')}
            </div>
            <button type="button" class="btn btn--primary" data-action="new-document">
              ${icon('add', 'mi mi--sm')}<span>New Document</span>
            </button>
          </div>
        </div>

        <div class="grid grid--4">
          <div class="metric">
            <div class="metric__top"><span>Total Staged Docs</span>${icon('description', 'mi mi--md t-primary')}</div>
            <div class="row row--between" style="align-items:baseline;"><span class="metric__value">${120 + state.documents.length}</span><span class="pill pill--soft t-primary t-medium">8 Pinned</span></div>
            <div class="progress progress--sm"><div class="progress__bar" style="width:78%"></div><div class="progress__bar progress__bar--secondary" style="width:22%"></div></div>
          </div>
          <div class="metric">
            <div class="metric__top"><span>Local Flash Storage</span>${icon('database', 'mi mi--md t-muted')}</div>
            <div class="row row--between" style="align-items:baseline;"><span class="row" style="align-items:baseline;"><span class="metric__value">24.19</span><span class="t-body-sm t-muted">MB</span></span><span class="pill pill--mint t-code">100% Synced</span></div>
            <div class="progress progress--sm"><div class="progress__bar progress__bar--container" style="width:100%"></div></div>
          </div>
          <div class="metric">
            <div class="metric__top"><span>Manav.AI Vectors (RAG)</span>${icon('psychology', 'mi mi--md t-primary')}</div>
            <div class="row row--between" style="align-items:baseline;"><span class="metric__value">14,200</span><span class="row t-label-sm t-primary t-semibold"><span class="dot dot--container dot--sm"></span>Staged</span></div>
            <div class="progress progress--sm"><div class="progress__bar" style="width:92%"></div></div>
          </div>
          <div class="metric">
            <div class="metric__top"><span>SHA-256 Signatures</span>${icon('verified', 'mi mi--md', '')}</div>
            <div class="row row--between" style="align-items:baseline;"><span class="metric__value">${120 + state.documents.length} / ${120 + state.documents.length}</span><span class="pill pill--neutral t-code">Intact</span></div>
            <div class="progress progress--sm"><div class="progress__bar" style="width:100%;background:var(--secondary)"></div></div>
          </div>
        </div>

        ${
          local.viewMode === 'graph'
            ? `<div class="card card--xl stack">
                <div class="row row--between row--wrap">
                  <div>
                    <h2 class="t-headline-sm t-bold row">${icon('hub', 'mi mi--sm t-primary')} Local Vector Graph Visualizer (512d GTE Embeddings)</h2>
                    <p class="t-body-sm t-muted">Click any semantic cluster node to launch the encrypted Document Inspector.</p>
                  </div>
                  <span class="pill pill--success t-code t-semibold">14,200 Chunks • 0 External Calls</span>
                </div>
                <div class="doc-graph">
                  <div class="grid grid--3">
                    ${PINNED_SPECS.slice(0, 3)
                      .map(
                        (spec) => `
                        <button type="button" class="doc-graph__node" data-action="preview-pinned" data-id="${spec.id}">
                          <div class="row row--between"><span class="t-code t-primary t-bold" style="font-size:11px;">${spec.tag}</span><span class="dot dot--container" style="width:10px;height:10px;"></span></div>
                          <p class="t-headline-sm t-bold" style="color:#fff;">${escapeHtml(spec.name)}</p>
                          <p class="t-label-sm" style="color:rgba(255,255,255,0.7);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escapeHtml(spec.desc)}</p>
                        </button>`,
                      )
                      .join('')}
                  </div>
                </div>
              </div>`
            : ''
        }

        ${
          local.viewMode !== 'list'
            ? `<div class="stack">
                <div class="row row--between row--wrap">
                  <div class="row">
                    ${icon('push_pin', 'mi mi--md t-primary')}
                    <h2 class="t-headline-sm t-bold">Pinned &amp; Active Specs</h2>
                    <span class="pill pill--neutral">Fast Access</span>
                  </div>
                  <div class="row row--wrap t-muted">
                    <span class="t-label-sm">Tags:</span>
                    ${['All', 'Architecture', 'Roadmaps', 'Security']
                      .map(
                        (tag) => `
                        <button type="button" class="chip ${local.tagFilter === tag ? 'is-active' : ''}" data-action="tag-filter" data-tag="${tag}">${tag}</button>`,
                      )
                      .join('')}
                  </div>
                </div>

                <div class="grid grid--4">
                  ${pinned
                    .map(
                      (card) => `
                      <div class="pinned-card" data-action="preview-pinned" data-id="${card.id}" role="button" tabindex="0">
                        <div class="pinned-card__corner ${card.cornerGradient}"></div>
                        <div class="row row--between row--start">
                          <span class="pinned-card__icon">${icon(card.icon, 'mi mi--md')}</span>
                          ${icon('more_horiz', 'mi mi--sm t-outline')}
                        </div>
                        <h3 class="t-headline-sm t-semibold t-truncate" style="margin-top:12px;">${escapeHtml(card.name)}</h3>
                        <p class="t-body-sm t-muted pinned-card__desc">${escapeHtml(card.desc)}</p>
                        <div class="pinned-card__foot">
                          <div class="row row--between t-label-sm t-muted">
                            <span class="row t-code">${card.id === 'pin-1' ? '<span class="dot dot--container dot--sm"></span>' : ''}${card.metaLeft}</span>
                            <span class="${card.metaRightPrimary ? 't-primary t-medium' : ''} row">${card.metaRightIcon ? icon(card.metaRightIcon, 'mi mi--xxs') : ''}${card.metaRight}</span>
                          </div>
                          <div class="row row--between">
                            ${
                              card.author
                                ? `<span class="row">${avatarHtml({ src: card.avatar, alt: card.author, initials: card.author.slice(0, 2), className: 'avatar avatar--xs' })}<span class="t-label-sm t-truncate" style="max-width:90px;">${escapeHtml(card.author)}</span></span>`
                                : `<span class="row">${(card.badgeChip ?? []).map((chip) => `<span class="badge">${chip}</span>`).join('')}</span>`
                            }
                            ${
                              card.statusBadge === 'Verified'
                                ? icon('verified', 'mi mi--xs t-primary')
                                : `<span class="pill ${card.statusTone === 'success' ? 'pill--success' : 'pill--neutral'}">${card.statusBadge === 'Signed' ? icon('done_all', 'mi mi--xxs') : ''}${card.statusBadge}</span>`
                            }
                          </div>
                        </div>
                      </div>`,
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }

        <div class="card card--lg stack">
          <div class="row row--between row--wrap">
            <div class="row">
              <h2 class="t-headline-sm t-bold">All Documents &amp; Code Specs</h2>
              <span class="pill pill--neutral">Encrypted Volume /docs</span>
            </div>
            <div class="row row--wrap">
              <select class="select" style="width:auto;" aria-label="Filter Workspace" data-action="workspace-filter">
                ${WORKSPACES.map((workspace) => `<option ${local.workspaceFilter === workspace ? 'selected' : ''} value="${workspace}">${workspace === 'All' ? 'Filter Workspace: All' : workspace}</option>`).join('')}
              </select>
              <button type="button" class="btn btn--sm btn--outline" data-action="toggle-sort">
                ${icon('sort', 'mi mi--xxs t-outline')}<span>Date Modified ${local.sortAsc ? '↑' : '↓'}</span>
              </button>
            </div>
          </div>

          <div class="table-wrap">
            <table class="table table--divided">
              <thead class="table--head-fill">
                <tr><th>Document Name</th><th>Associated Workspace</th><th>AI Index &amp; RAG</th><th>Size</th><th>Last Modified</th><th>Owner</th><th class="t-right">Actions</th></tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    (row, index) => `
                    <tr class="doc-row" data-action="preview-row" data-index="${index}">
                      <td>
                        <div class="row">
                          ${icon(row.icon, `mi mi--md ${row.iconColor}`)}
                          <div>
                            <div class="row t-headline-sm t-semibold">
                              <span>${escapeHtml(row.doc.name)}</span>
                              <span class="badge">${row.codeTag}</span>
                            </div>
                            <span class="t-label-sm t-outline t-truncate" style="display:block;max-width:280px;">${escapeHtml(row.subtitle)}</span>
                          </div>
                        </div>
                      </td>
                      <td><span class="pill pill--neutral t-medium">${escapeHtml(row.doc.project)}</span></td>
                      <td>
                        <span class="pill ${row.ragTone === 'green' ? 'pill--soft' : row.ragTone === 'mint' ? 'pill--mint' : 'pill--neutral'}">
                          <span class="dot ${row.ragTone === 'green' ? 'dot--primary' : row.ragTone === 'mint' ? 'dot--secondary' : 'dot--outline'} dot--sm"></span>
                          ${escapeHtml(row.ragLabel)}
                        </span>
                      </td>
                      <td class="t-code t-muted" style="white-space:nowrap;">${escapeHtml(row.doc.size)}</td>
                      <td class="t-label-sm t-muted" style="white-space:nowrap;">${escapeHtml(row.doc.updatedAt)}</td>
                      <td>
                        <div class="row">
                          ${avatarHtml({ src: row.avatar, alt: row.doc.author, initials: row.initials, className: 'avatar avatar--xs' })}
                          <span class="t-label-md t-medium" style="white-space:nowrap;">${escapeHtml(row.doc.author)}</span>
                        </div>
                      </td>
                      <td class="t-right">
                        <button type="button" class="btn btn--icon" data-action="preview-row" data-index="${index}" title="Inspect Document">${icon('more_vert', 'mi mi--sm')}</button>
                      </td>
                    </tr>`,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>

          <div class="row row--between row--wrap t-label-sm t-muted" style="padding-top:12px;">
            <div class="row row--wrap muted-box">
              <span class="dot dot--container dot--sm"></span>
              <span>Local Vault Root: <span class="t-code" style="color:var(--on-surface)">/var/vault/taskflow-core/specs</span></span>
              <span class="t-outline">•</span><span class="t-primary t-medium">Master Key Valid</span>
            </div>
            <div class="row">
              <button type="button" class="btn btn--sm btn--outline" data-action="export-sqlite">${icon('download', 'mi mi--xxs t-primary')}<span>Export SQLite Bundle</span></button>
              <button type="button" class="btn btn--sm btn--outline" data-action="git-lfs">${icon('terminal', 'mi mi--xxs t-muted')}<span>Git LFS Push</span></button>
            </div>
          </div>
        </div>
      </div>`;
  }

  return { render, actions: actionsMap };
}
