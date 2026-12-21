/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Encrypted document inspector - port of DocPreviewModal.tsx. */
import { actions, state } from '../state.js';
import { bindDialogEvents, bindLightDismiss, syncDialog } from '../components/dialog.js';
import { captureFocus, escapeHtml, icon, restoreFocus } from '../utils.js';

const SNIPPET = `pub struct PeerSyncVector {
    pub client_id: ClientId,
    pub lamport_clock: u64,
    pub merkle_root: [u8; 32],
}`;

const COPILOT_PROMPTS = [
  {
    label: 'Draft Test Case',
    reply: '#[test] fn verifies verify_enclave_integrity rejects mutated merkle roots in <0.4ms.',
  },
  {
    label: 'Explain Handshake',
    reply:
      'Each peer exchanges Ed25519 signed Lamport vector headers over WebRTC DTLS before streaming WAL blocks.',
  },
  {
    label: 'Check Zero-Trust',
    reply: 'Audit OK: 0 network sockets leave localhost; ChaCha20-Poly1305 seals every blob pre-write.',
  },
];

const TABS = [
  { id: 'rendered', label: 'Rendered', icon: 'preview' },
  { id: 'raw', label: 'Raw Markdown', icon: 'data_object' },
  { id: 'diff', label: 'Diff & History', icon: 'history' },
  { id: 'graph', label: 'Graph', icon: 'hub' },
];

export function createDocPreviewModal(dialog) {
  let activeTab = 'rendered';
  let copilotOpen = true;
  let editing = false;
  let draftNote = '';
  let copilotReply = null;
  let isOpen = false;

  const close = () => {
    editing = false;
    copilotReply = null;
    actions.setPreviewDoc(null);
  };

  const download = () => {
    const doc = state.previewDoc;
    if (!doc) return;
    const blob = new Blob([doc.contentPreview], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = doc.name;
    anchor.click();
    URL.revokeObjectURL(url);
    actions.notify(`Exported "${doc.name}" from local vault.`);
  };

  bindDialogEvents(dialog, {
    close,
    'set-tab': (el) => {
      activeTab = el.dataset.tab;
      renderPreservingFocus();
    },
    'toggle-copilot': () => {
      copilotOpen = !copilotOpen;
      renderPreservingFocus();
    },
    download,
    'toggle-edit': () => {
      const doc = state.previewDoc;
      if (!doc) return;
      if (!editing) {
        draftNote = doc.contentPreview;
        activeTab = 'raw';
      } else {
        actions.notify(`Saved edits to "${doc.name}" in local SQLite vault.`);
      }
      editing = !editing;
      renderPreservingFocus();
    },
    'copy-snippet': () => {
      navigator.clipboard?.writeText(SNIPPET).catch(() => {});
      actions.notify('Copied Rust enclave snippet to clipboard.');
    },
    'copilot-prompt': (el) => {
      copilotReply = COPILOT_PROMPTS[Number(el.dataset.index)]?.reply ?? null;
      renderPreservingFocus();
    },
    'view-git-log': () => {
      activeTab = 'diff';
      renderPreservingFocus();
    },
    'draft-note': (el) => {
      draftNote = el.value;
    },
  });
  bindLightDismiss(dialog, close);
  dialog.addEventListener('close', () => {
    if (isOpen) close();
  });

  function header(doc) {
    const fileIcon = doc.type === 'pdf' ? 'picture_as_pdf' : doc.type === 'rs' ? 'code' : 'code_blocks';
    return `
      <header class="doc-preview__header">
        <div class="row row--start grow">
          <span class="doc-preview__file-icon">${icon(fileIcon, 'mi mi--lg')}</span>
          <div class="grow">
            <div class="row row--wrap">
              <h1 id="doc-preview-title" class="t-headline-sm t-bold t-truncate">${escapeHtml(doc.name)}</h1>
              <span class="badge">v2.4 Draft</span>
              <span class="pill pill--soft">${icon('verified', 'mi mi--xxs')} SHA-256: ${escapeHtml(doc.sha256)}</span>
              <span class="pill pill--mint">${icon('lock', 'mi mi--xxs')} AES-256 Encrypted</span>
            </div>
            <div class="doc-preview__meta">
              <span class="row"><span class="dot dot--container"></span> Local Vault</span>
              <span class="t-outline">•</span>
              <span>Last edited ${escapeHtml(doc.updatedAt)} by <strong class="t-medium">${escapeHtml(doc.author)}</strong></span>
              <span class="t-outline">•</span>
              <span class="t-code">${escapeHtml(doc.size)}</span>
            </div>
          </div>
        </div>

        <div class="doc-preview__actions">
          <div class="tabs doc-preview__tabs">
            ${TABS.map(
              (tab) => `
              <button type="button" class="tab ${activeTab === tab.id ? 'is-active' : ''}" data-action="set-tab" data-tab="${tab.id}">
                ${icon(tab.icon, 'mi mi--xs')}<span>${tab.label}</span>
              </button>`,
            ).join('')}
          </div>
          <div class="row">
            <button type="button" class="btn btn--sm ${copilotOpen ? 'btn--primary' : ''}" data-action="toggle-copilot">
              ${icon('auto_awesome', 'mi mi--xs')}<span>AI Copilot</span>
            </button>
            <button type="button" class="btn btn--sm" data-action="download">
              ${icon('download', 'mi mi--xs')}<span>Export</span>
            </button>
            <button type="button" class="btn btn--sm" data-action="toggle-edit">
              ${icon(editing ? 'save' : 'edit_document', 'mi mi--xs')}<span>${editing ? 'Save' : 'Edit'}</span>
            </button>
            <button type="button" class="btn btn--icon" data-action="close" aria-label="Close document inspector">
              ${icon('close', 'mi mi--md')}
            </button>
          </div>
        </div>
      </header>`;
  }

  function readingPane(doc) {
    if (activeTab === 'raw') {
      return `
        <div class="stack">
          <div class="row row--between">
            <span class="t-code t-primary t-semibold">Raw Encrypted Source Buffer (${escapeHtml(doc.type.toUpperCase())})</span>
            <span class="t-label-sm t-outline">${editing ? 'Editing Local Draft' : 'Read-Only Preview'}</span>
          </div>
          ${
            editing
              ? `<textarea class="doc-preview__raw-editor" rows="14" data-action="draft-note">${escapeHtml(draftNote)}</textarea>`
              : `<pre class="doc-preview__raw">${escapeHtml(draftNote || doc.contentPreview)}</pre>`
          }
        </div>`;
    }

    if (activeTab === 'diff') {
      return `
        <div class="stack">
          <h2 class="t-headline-md t-bold">Cryptographic Commit &amp; Delta Diff</h2>
          <div class="code-block">
            <div class="code-block__head"><span>commit 9f4a7c2e (HEAD -&gt; main, local-enclave)</span></div>
            <div class="code-line code-line--del">- Session key stored in shared workspace memory pool</div>
            <div class="code-line code-line--add">+ Session keys pinned strictly to Secure Enclave RAM with zero disk swap</div>
            <div class="code-line code-line--add">+ Added Lamport logical clock verification on PeerSyncVector merge</div>
          </div>
        </div>`;
    }

    if (activeTab === 'graph') {
      return `
        <div class="stack">
          <h2 class="t-headline-md t-bold">Document Reference &amp; RAG Dependency Graph</h2>
          <div class="grid grid--3">
            ${['sync_engine.rs', 'Product_Brief.txt', 'Sprint_32_Backlog.md']
              .map(
                (related) => `
                <div class="muted-box stack stack--sm">
                  <span class="t-label-sm t-primary t-bold">Cosine Sim 0.94</span>
                  <p class="t-headline-sm t-semibold">${related}</p>
                  <p class="t-label-sm t-muted">Shared CRDT &amp; SQLite enclave vector cluster</p>
                </div>`,
              )
              .join('')}
          </div>
        </div>`;
    }

    return `
      <div class="stack stack--lg">
        <div class="stack stack--sm doc-preview__title-block">
          <h2 class="t-headline-lg t-bold">${
            doc.name === 'Architecture_Overview.md'
              ? 'Architecture Overview: Local-First State Sync & Conflict-Free Replication'
              : escapeHtml(doc.name)
          }</h2>
          <div class="row row--wrap">
            <span class="pill pill--neutral">${icon('group', 'mi mi--xs t-outline')} Author: ${escapeHtml(doc.author)}</span>
            <span class="pill pill--mint"><span class="dot dot--secondary"></span> Status: ${escapeHtml(doc.syncStatus)}</span>
            <span class="pill pill--soft">${icon('psychology', 'mi mi--xs t-primary')} RAG Vectorized (512d chunks)</span>
          </div>
        </div>

        <div class="doc-preview__callout">
          <div class="t-headline-sm t-semibold t-primary row">${icon('info', 'mi mi--sm')} Summary &amp; Local Vault Snapshot</div>
          <p class="t-body-sm t-muted" style="white-space: pre-wrap;">${escapeHtml(doc.contentPreview)}</p>
        </div>

        <div class="stack">
          <h3 class="t-headline-md t-bold"><span class="t-primary">1.</span> Conflict-Free Replicated Data Types (CRDTs) Topology</h3>
          <p class="t-body-md t-muted">To allow simultaneous multi-agent offline collaboration, states are modeled as state-based convergent CRDTs. Every edit mutates a distributed StateVector tree timestamped with Lamport logical clocks.</p>
          <div class="code-block">
            <div class="code-block__head">
              <span class="row t-primary-fixed">${icon('terminal', 'mi mi--xxs')} sync_engine.rs — Enclave Handshake</span>
              <button type="button" class="row t-outline-variant" data-action="copy-snippet">${icon('content_copy', 'mi mi--xxs')}<span>Copy Snippet</span></button>
            </div>
            <pre><span class="code-line"><span class="code-line__num">01</span><span style="color:var(--primary-container)">pub struct</span> <span style="color:var(--secondary-fixed)">PeerSyncVector</span> {</span>
<span class="code-line"><span class="code-line__num">02</span>    <span style="color:var(--primary-container)">pub</span> client_id: <span style="color:var(--secondary-fixed)">ClientId</span>,</span>
<span class="code-line"><span class="code-line__num">03</span>    <span style="color:var(--primary-container)">pub</span> lamport_clock: <span style="color:var(--secondary-fixed)">u64</span>,</span>
<span class="code-line"><span class="code-line__num">04</span>    <span style="color:var(--primary-container)">pub</span> merkle_root: [<span style="color:var(--secondary-fixed)">u8</span>; 32],</span>
<span class="code-line"><span class="code-line__num">05</span>}</span>
<span class="code-line"><span class="code-line__num">06</span></span>
<span class="code-line"><span class="code-line__num">07</span><span style="color:var(--primary-container)">impl</span> <span style="color:var(--secondary-fixed)">PeerSyncVector</span> {</span>
<span class="code-line"><span class="code-line__num">08</span>    <span style="color:var(--primary-container)">pub fn</span> <span style="color:var(--secondary-fixed-dim)">verify_enclave_integrity</span>(&amp;<span style="color:var(--primary-container)">self</span>, signature: &amp;[<span style="color:var(--secondary-fixed)">u8</span>]) -&gt; <span style="color:var(--secondary-fixed)">Result</span>&lt;<span style="color:var(--secondary-fixed)">bool</span>, <span style="color:var(--secondary-fixed)">SyncError</span>&gt; {</span>
<span class="code-line"><span class="code-line__num">09</span>        <span style="color:var(--outline-variant)">// Hardware security module signature validation</span></span>
<span class="code-line"><span class="code-line__num">10</span>        <span style="color:var(--secondary-fixed)">CryptoEnclave</span>::<span style="color:var(--secondary-fixed-dim)">verify_sha256</span>(&amp;<span style="color:var(--primary-container)">self</span>.merkle_root, signature)</span>
<span class="code-line"><span class="code-line__num">11</span>    }</span>
<span class="code-line"><span class="code-line__num">12</span>}</span></pre>
          </div>
        </div>

        <div class="stack">
          <h3 class="t-headline-md t-bold"><span class="t-primary">2.</span> Zero-Cloud Telemetry &amp; E2EE Key Exchange</h3>
          <p class="t-body-md t-muted">Network boundaries strictly forbid automated exfiltration of plaintext markdown buffers. AI Copilot indexing operates via local on-device quantized models (GGUF Llama 3 70B &amp; GTE embeddings).</p>
          <div class="grid grid--2">
            <div class="muted-box stack stack--sm" style="border:1px solid var(--surface-container);">
              <div class="row t-label-md t-semibold">${icon('dns', 'mi mi--sm t-primary')} Local Engine Runtime</div>
              <p class="t-body-sm t-muted">SQLite 3.42 Write-Ahead Logging on NVMe flash cache reduces query response latency below 1.2ms.</p>
            </div>
            <div class="muted-box stack stack--sm" style="border:1px solid var(--surface-container);">
              <div class="row t-label-md t-semibold">${icon('shield', 'mi mi--sm t-muted')} Ephemeral Enclave Keys</div>
              <p class="t-body-sm t-muted">Session keys are pinned strictly to client Secure Enclave RAM and never persisted unencrypted to external media.</p>
            </div>
          </div>
        </div>
      </div>`;
  }

  function aside(doc) {
    if (!copilotOpen) return '';
    return `
      <aside class="doc-preview__aside custom-scrollbar">
        <div class="card stack">
          <div class="row row--between">
            <div class="row">${icon('psychology', 'mi mi--md t-primary')}<span class="t-headline-sm t-semibold">Manav.AI Copilot</span></div>
            <span class="badge badge--primary">Llama 3 • On-Device</span>
          </div>
          <div class="stack stack--sm">
            <span class="t-label-sm t-semibold">Key Takeaways:</span>
            <ul class="bullets t-body-sm t-muted">
              <li>SQLite WAL mode reduces local disk write latency by <strong>42%</strong>.</li>
              <li>CRDT state vector resolves multi-peer conflicts deterministically.</li>
              <li>Cryptographic enclave keys never leave client RAM.</li>
            </ul>
          </div>
          ${copilotReply ? `<div class="muted-box t-body-sm">${copilotReply}</div>` : ''}
          <div class="stack stack--sm">
            <div class="t-label-sm t-outline t-medium">Quick Copilot Prompts:</div>
            <div class="row row--wrap">
              ${COPILOT_PROMPTS.map(
                (prompt, index) => `
                <button type="button" class="chip" data-action="copilot-prompt" data-index="${index}">${prompt.label}</button>`,
              ).join('')}
            </div>
          </div>
        </div>

        <div class="card stack">
          <div class="row row--between">
            <span class="row t-headline-sm t-semibold">${icon('analytics', 'mi mi--sm t-outline')} Document Telemetry</span>
            ${icon('check_circle', 'mi mi--xs t-primary')}
          </div>
          <div class="stack stack--sm t-label-sm">
            <div class="row row--between doc-telemetry-row"><span class="t-muted">File Size</span><span class="t-code t-medium">${escapeHtml(doc.size)} (14,200 tokens)</span></div>
            <div class="row row--between doc-telemetry-row"><span class="t-muted">RAG Status</span><span class="t-primary t-medium row"><span class="dot dot--primary dot--sm"></span> 100% Vectorized</span></div>
            <div class="row row--between doc-telemetry-row"><span class="t-muted">Workspace</span><span class="t-medium">${escapeHtml(doc.project)}</span></div>
            <div class="row row--between"><span class="t-muted">Linked Tasks</span><span class="t-medium">#241 Enclave Cache</span></div>
          </div>
        </div>

        <div class="card stack">
          <div class="row row--between">
            <span class="row t-headline-sm t-semibold">${icon('schedule', 'mi mi--sm t-outline')} Commit History</span>
            <button type="button" class="t-label-sm t-primary" data-action="view-git-log">View Git log</button>
          </div>
          <div class="stack stack--sm">
            ${[
              { dot: 'dot--primary', title: 'v2.4 — Updated CRDT topology', sub: 'Esther W. • 12m ago' },
              { dot: 'dot--outline', title: 'v2.3 — Added WAL mode benchmarks', sub: 'Brandie C. • 3h ago' },
              { dot: 'dot--outline', title: 'v2.1 — Initial architecture draft', sub: 'Masud A. • Yesterday' },
            ]
              .map(
                (commit) => `
                <div class="row row--start t-label-sm">
                  <span class="dot ${commit.dot}" style="margin-top:6px;"></span>
                  <div>
                    <div class="t-medium">${commit.title}</div>
                    <div class="t-outline" style="font-size:11px;">${commit.sub}</div>
                  </div>
                </div>`,
              )
              .join('')}
          </div>
        </div>
      </aside>`;
  }

  function render() {
    const doc = state.previewDoc;
    if (!doc) {
      dialog.innerHTML = '';
      return;
    }
    dialog.innerHTML = `
      <div class="doc-preview">
        ${header(doc)}
        <div class="doc-preview__split">
          <div class="doc-preview__reading custom-scrollbar">
            <nav class="t-label-sm t-muted row">
              <span>${escapeHtml(doc.project)}</span><span class="t-outline">/</span>
              <span>specs</span><span class="t-outline">/</span>
              <span class="t-semibold" style="color:var(--on-surface)">${escapeHtml(doc.name)}</span>
            </nav>
            ${readingPane(doc)}
          </div>
          ${aside(doc)}
        </div>
      </div>`;
  }

  function renderPreservingFocus() {
    const focus = captureFocus();
    render();
    restoreFocus(focus);
  }

  return {
    update(current) {
      const open = Boolean(current.previewDoc);
      if (open && !isOpen) {
        render();
        syncDialog(dialog, true);
      } else if (!open && isOpen) {
        syncDialog(dialog, false);
      }
      isOpen = open;
    },
  };
}
