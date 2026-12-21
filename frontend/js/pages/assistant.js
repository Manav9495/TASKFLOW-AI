/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Manav.AI companion - port of src/pages/AIAssistantPage.tsx. */
import { actions } from '../state.js';
import { AVATARS } from '../data.js';
import { avatarHtml, escapeHtml, icon } from '../utils.js';

const QUICK_CHIPS = [
  { label: 'Reasoning Mode', icon: 'psychology_alt' },
  { label: 'Search Workspace Docs', icon: 'find_in_page' },
  { label: 'Analyze Sprint Velocity', icon: 'trending_up' },
  { label: 'Generate Weekly Standup Report', icon: 'summarize' },
];

export function createAssistantPage({ rerender }) {
  const local = {
    prompt: '',
    model: 'Taskflow-Local-70B',
    automations: [
      { id: 'auto-1', title: 'Auto-triage GitHub PRs', desc: 'Classifies commits, runs test matrix locally before merge approval.', active: true, badge: 'Active' },
      { id: 'auto-2', title: 'Calendar Collision Detector', desc: 'Alerts 15 mins before overlapping meetings with Arc Company.', active: true, badge: 'Active' },
      { id: 'auto-3', title: 'Daily Digest Compilation', desc: 'Aggregates completed offline tasks into sprint log.', active: false, badge: '05:30 PM' },
    ],
  };

  const handleSend = () => {
    if (!local.prompt.trim()) return;
    actions.sendAiPrompt(local.prompt);
    local.prompt = '';
    rerender();
  };

  const handleEmbedDoc = (file) => {
    if (!file) return;
    actions.addDocument({
      name: file.name,
      type: 'md',
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      project: 'Manav.AI RAG',
      author: 'Manav A.',
      updatedAt: 'Just now',
      syncStatus: 'Vectorized',
      progress: 100,
      sha256: 'local-rag-vec',
      contentPreview: `Embedded context document "${file.name}" for local inference.`,
    });
  };

  const actionsMap = {
    'model-change': (el) => {
      local.model = el.value;
      actions.notify(`Switched local WASM/Metal weights to ${el.value}.`);
    },
    'clear-context': () => actions.clearAiContext(),
    'prompt-input': (el) => {
      local.prompt = el.value;
    },
    'send-prompt': handleSend,
    'quick-chip': (el) => {
      local.prompt = el.dataset.label;
      rerender();
    },
    'copy-code': (el) => {
      const message = el.dataset.lines;
      navigator.clipboard?.writeText(decodeURIComponent(message)).catch(() => {});
      actions.notify('Copied Rust SQLite sync routine.');
    },
    'deploy-action': (el) => actions.deployAiAction(el.dataset.msg, el.dataset.id),
    'attach-file': () => document.getElementById('assistant-file')?.click(),
    'embed-doc': () => document.getElementById('assistant-file')?.click(),
    'file-embed': (el) => {
      handleEmbedDoc(el.files?.[0]);
      el.value = '';
    },
    mic: () => actions.notify('Local Whisper voice dictation ready.', 'info'),
    'toggle-automation': (el) => {
      local.automations = local.automations.map((automation) =>
        automation.id === el.dataset.id
          ? { ...automation, active: !automation.active, badge: !automation.active ? 'Active' : 'Paused' }
          : automation,
      );
      rerender();
    },
    'remove-doc': (el) => actions.removeDocument(el.dataset.id),
  };

  function render(state) {
    const activeCount = local.automations.filter((automation) => automation.active).length;

    return `
      <div class="page assistant-page">
        <div class="card card--xl assistant-hero">
          <div class="assistant-hero__glow"></div>
          <div class="stack stack--sm">
            <div class="row row--wrap">
              <span class="pill pill--neutral t-primary t-uppercase t-semibold">${icon('', '')}<span class="dot dot--primary dot--sm"></span> On-Device Intelligence &amp; Reasoning Engine</span>
              <span class="t-code t-muted">v2.4-quantized</span>
            </div>
            <div class="row row--wrap">
              <h1 class="section-head__title">Manav.AI Companion</h1>
              <span class="pill pill--neutral"><span class="dot dot--container dot--sm"></span> 100% On-Device • Encrypted Sandbox • Llama 3 70B Quantized</span>
            </div>
          </div>
          <div class="row row--wrap">
            <div class="assistant-model">
              ${icon('memory', 'mi mi--sm t-primary')}
              <label class="stack" style="gap:0;">
                <span class="t-label-sm t-muted">Inference Model</span>
                <select class="assistant-model__select" aria-label="Inference Model" data-action="model-change">
                  ${['Taskflow-Local-70B', 'Mistral-Local-Codex', 'DeepSeek-Coder-33B']
                    .map((model) => `<option ${local.model === model ? 'selected' : ''}>${model}</option>`)
                    .join('')}
                </select>
              </label>
            </div>
            <div class="assistant-model">
              ${icon('developer_board', 'mi mi--sm t-primary')}
              <div class="stack" style="gap:0;">
                <span class="t-label-sm t-muted">Local Memory</span>
                <span class="t-code t-semibold">4.8 GB VRAM</span>
              </div>
            </div>
            <button type="button" class="btn" data-action="clear-context">${icon('replay', 'mi mi--xs t-muted')}<span>Clear Context</span></button>
          </div>
        </div>

        <div class="grid grid--4">
          ${[
            { label: 'Queries Processed', icon: 'psychology', value: `${339 + state.aiMessages.length}`, suffix: 'Local calls', foot: '0 bytes cloud egress', pct: 100 },
            { label: 'Tasks Automated', icon: 'bolt', value: '28', suffix: 'Autonomous', foot: 'Sprint delta: +14%', extra: '3 queued' },
            { label: 'Privacy Integrity', icon: 'verified_user', value: '100%', suffix: 'Air-gapped', foot: 'Network packets blocked', dot: true },
            { label: 'Response Latency', icon: 'speed', value: '18ms', suffix: 'TTFT', foot: 'Metal / Neural Engine', extra: '64.2 tok/s' },
          ]
            .map(
              (metric) => `
              <div class="metric">
                <div class="metric__top"><span>${metric.label}</span><span class="metric__icon">${icon(metric.icon, 'mi mi--sm')}</span></div>
                <div class="row" style="align-items:baseline;"><span class="metric__value">${metric.value}</span><span class="t-label-sm t-primary t-semibold">${metric.suffix}</span></div>
                <div class="row row--between t-label-sm t-muted">
                  <span>${metric.foot}</span>
                  ${metric.pct ? `<div class="progress progress--sm" style="width:64px;"><div class="progress__bar" style="width:${metric.pct}%"></div></div>` : ''}
                  ${metric.dot ? '<span class="dot dot--primary dot--sm"></span>' : ''}
                  ${metric.extra ? `<span class="t-code t-muted">${metric.extra}</span>` : ''}
                </div>
              </div>`,
            )
            .join('')}
        </div>

        <div class="assistant-layout">
          <div class="card card--xl assistant-chat">
            <div class="assistant-chat__stream custom-scrollbar">
              ${state.aiMessages
                .map((message, index) =>
                  message.role === 'assistant'
                    ? `<div class="chat-row">
                        <span class="avatar avatar--md avatar--fallback" style="background:var(--inverse-surface);color:var(--primary-container);border-radius:50%;">${icon('auto_awesome', 'mi mi--sm')}</span>
                        <div class="grow stack">
                          <div class="chat-bubble chat-bubble--assistant">
                            <div class="row row--between">
                              <div class="row">
                                <span class="t-label-md t-semibold t-primary">${escapeHtml(message.sender)}</span>
                                ${message.model ? `<span class="badge" style="background:var(--surface);color:var(--tertiary);">${escapeHtml(message.model)}</span>` : ''}
                              </div>
                              <span class="t-code t-muted">${escapeHtml(message.metrics ?? message.timestamp)}</span>
                            </div>
                            <p class="t-body-md" style="line-height:1.65;">${escapeHtml(message.text)}</p>
                            ${
                              message.codeBlock
                                ? `<div class="code-block stack" style="gap:4px;">
                                    <div class="code-block__head">
                                      <span class="t-label-sm">${escapeHtml(message.codeBlock.title)}</span>
                                      <button type="button" class="row t-primary-fixed t-label-sm" data-action="copy-code" data-lines="${encodeURIComponent(message.codeBlock.lines.join('\n'))}">
                                        ${icon('content_copy', 'mi mi--xxs')}<span>Copy</span>
                                      </button>
                                    </div>
                                    ${message.codeBlock.lines.map((line) => `<div class="code-line" style="color:var(--primary-fixed);">${escapeHtml(line)}</div>`).join('')}
                                  </div>`
                                : ''
                            }
                            ${
                              message.extractedActions
                                ? `<div class="stack stack--sm" style="padding-top:8px;">
                                    <div class="row row--between">
                                      <span class="t-label-md t-semibold">Extracted Action Items</span>
                                      <span class="t-label-sm t-primary t-medium">${message.extractedActions.length} actions ready for local dispatch</span>
                                    </div>
                                    <div class="card" style="padding:0;overflow:hidden;">
                                      ${message.extractedActions
                                        .map(
                                          (action) => `
                                          <div class="extracted-action">
                                            <div class="row" style="grid-column: span 6;">
                                              <span class="dot dot--primary dot--sm"></span><span>${escapeHtml(action.detail)}</span>
                                            </div>
                                            <div style="grid-column: span 3;"><span class="pill pill--neutral">${action.priority}</span></div>
                                            <div class="t-right" style="grid-column: span 3;">
                                              ${
                                                action.status === 'Deploy'
                                                  ? `<button type="button" class="btn btn--sm btn--primary" data-action="deploy-action" data-msg="${message.id}" data-id="${action.id}">Deploy</button>`
                                                  : `<span class="t-label-sm t-primary t-semibold">${action.status}</span>`
                                              }
                                            </div>
                                          </div>`,
                                        )
                                        .join('')}
                                    </div>
                                  </div>`
                                : ''
                            }
                          </div>
                          ${
                            index === 0
                              ? `<div class="row row--wrap">${QUICK_CHIPS.map((chip) => `<button type="button" class="chip" data-action="quick-chip" data-label="${chip.label}">${icon(chip.icon, 'mi mi--xxs t-primary')}<span>${chip.label}</span></button>`).join('')}</div>`
                              : ''
                          }
                        </div>
                      </div>`
                    : `<div class="chat-row" style="justify-content:flex-end;">
                        <div class="chat-bubble chat-bubble--user">
                          <div class="row row--between t-label-sm" style="margin-bottom:4px;">
                            <span class="t-semibold" style="color:var(--primary-fixed);">${escapeHtml(message.sender)}</span>
                            <span style="color:var(--tertiary-fixed-dim);">${escapeHtml(message.timestamp)}</span>
                          </div>
                          <p class="t-body-md">${escapeHtml(message.text)}</p>
                        </div>
                        ${avatarHtml({ src: AVATARS.manavAlt, alt: 'Manav A.', initials: 'MA', className: 'avatar avatar--sm' })}
                      </div>`,
                )
                .join('')}
            </div>

            <div class="assistant-chat__composer">
              <input id="assistant-file" type="file" class="sr-only" aria-label="Embed a context document" data-action="file-embed" />
              <div class="input-group" style="border-radius:var(--radius-full);">
                <button type="button" class="btn btn--icon" data-action="attach-file" title="Attach context file">${icon('attach_file', 'mi mi--sm')}</button>
                <button type="button" class="btn btn--icon" data-action="mic" title="Voice dictation">${icon('mic', 'mi mi--sm')}</button>
                <input id="assistant-prompt" type="text" aria-label="Ask Manav.AI" data-action="prompt-input" value="${escapeHtml(local.prompt)}"
                  placeholder="Ask Manav.AI anything about your projects, code, or tasks..." />
                <button type="button" class="btn btn--primary btn--icon" data-action="send-prompt" title="Send prompt" style="width:40px;height:40px;">${icon('arrow_upward', 'mi mi--sm')}</button>
              </div>
              <div class="row row--between t-label-sm t-muted" style="padding-inline:16px;margin-top:8px;">
                <span class="row">${icon('lock', 'mi mi--xxs t-primary')}<span>Strictly sandboxed execution • Zero third-party telemetry</span></span>
                <span class="t-code">Tab for context suggestions</span>
              </div>
            </div>
          </div>

          <aside class="stack stack--lg">
            <div class="card card--lg stack">
              <div class="row row--between">
                <span class="row">${icon('smart_toy', 'mi mi--md t-primary')}<h2 class="t-headline-sm t-semibold">Workflow Automations</h2></span>
                <span class="pill pill--soft t-primary t-semibold">${activeCount} Active</span>
              </div>
              <div class="stack stack--sm">
                ${local.automations
                  .map(
                    (automation) => `
                    <button type="button" class="automation" data-action="toggle-automation" data-id="${automation.id}">
                      <span class="stack stack--sm">
                        <span class="row"><span class="dot ${automation.active ? 'dot--primary' : 'dot--outline'} dot--sm"></span><span class="t-label-md t-semibold">${automation.title}</span></span>
                        <span class="t-body-sm t-muted" style="text-align:left;">${automation.desc}</span>
                      </span>
                      <span class="t-label-sm ${automation.active ? 't-primary t-semibold' : 't-code t-muted'} shrink-0">${automation.badge}</span>
                    </button>`,
                  )
                  .join('')}
              </div>
            </div>

            <div class="card card--lg stack">
              <div class="row row--between">
                <span class="row">${icon('folder_open', 'mi mi--md t-primary')}<h2 class="t-headline-sm t-semibold">Context Documents</h2></span>
                <span class="t-code t-muted">${state.documents.slice(0, 3).length} indexed</span>
              </div>
              <div class="stack stack--sm">
                ${state.documents
                  .slice(0, 3)
                  .map(
                    (doc) => `
                    <div class="muted-box row row--between">
                      <span class="row grow" style="min-width:0;">
                        ${icon('description', 'mi mi--md t-primary')}
                        <span class="grow" style="min-width:0;">
                          <span class="t-label-md t-semibold t-truncate" style="display:block;">${escapeHtml(doc.name)}</span>
                          <span class="t-code t-muted">${escapeHtml(doc.size)} • ${escapeHtml(doc.syncStatus)}</span>
                        </span>
                      </span>
                      <button type="button" class="btn btn--icon" data-action="remove-doc" data-id="${doc.id}" aria-label="Remove ${escapeHtml(doc.name)}">${icon('close', 'mi mi--sm')}</button>
                    </div>`,
                  )
                  .join('')}
              </div>
              <button type="button" class="dashed-box" data-action="embed-doc">
                ${icon('upload_file', 'mi mi--sm')}<span class="t-label-md t-medium">Embed local documentation</span>
              </button>
            </div>

            <div class="card card--lg stack">
              <div class="row row--between">
                <span class="row">${icon('shield', 'mi mi--md t-primary')}<h2 class="t-headline-sm t-semibold">Privacy Sandbox Monitor</h2></span>
                <span class="row t-label-sm t-primary t-semibold"><span class="dot dot--container dot--sm"></span>Enforced</span>
              </div>
              <div class="terminal" style="background:var(--inverse-surface);">
                <div class="row row--between" style="color:var(--tertiary-fixed);">
                  <span>RAM Allocation</span><span class="t-code" style="color:var(--primary-fixed);">4.8 GB / 16.0 GB</span>
                </div>
                <div class="progress" style="background:rgba(255,255,255,0.12);"><div class="progress__bar progress__bar--container" style="width:30%"></div></div>
                <div class="row row--between" style="color:var(--tertiary-fixed);margin-top:8px;">
                  <span>Egress Throughput</span><span class="t-code" style="color:var(--primary-fixed);">0.00 KB/s</span>
                </div>
                <svg class="assistant-egress" viewBox="0 0 300 40" fill="none" aria-hidden="true">
                  <path d="M0 35 L40 35 L80 35 L120 35 L160 35 L200 35 L240 35 L300 35" stroke="currentColor" stroke-linecap="round" stroke-width="2" />
                  <circle cx="280" cy="35" fill="currentColor" r="3" />
                </svg>
                <div class="row row--between" style="border-top:1px solid rgba(255,255,255,0.1);padding-top:8px;">
                  <span class="t-code" style="color:var(--tertiary-fixed-dim);">TLS Intercepts:</span>
                  <span class="t-code" style="color:var(--secondary-fixed);">0 dropped</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>`;
  }

  return { render, actions: actionsMap };
}
