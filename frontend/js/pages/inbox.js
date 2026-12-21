/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Inbox & triage queue - port of src/pages/InboxPage.tsx. */
import { actions } from '../state.js';
import { avatarHtml, escapeHtml, icon } from '../utils.js';

const TOP_TABS = [
  { id: 'all', label: 'All Messages', count: 42 },
  { id: 'mentions', label: 'Direct Mentions', count: 5 },
  { id: 'action', label: 'Action Required', count: 7, dot: true },
  { id: 'security', label: 'Security' },
  { id: 'archived', label: 'Archived' },
];

export function createInboxPage({ rerender }) {
  const local = {
    topTab: 'all',
    chipFilter: 'All',
    search: '',
    selectedId: null,
    replyText: '',
    copiedCode: false,
  };
  let latestState = null;
  let copyTimer = 0;

  const visibleMessages = (state) =>
    state.inboxMessages.filter((message) => {
      if (local.topTab === 'mentions' && message.category !== 'Mentions') return false;
      if (local.topTab === 'action' && !message.actionRequired) return false;
      if (local.topTab === 'security' && message.category !== 'Vault Status') return false;
      if (local.topTab === 'archived' && !message.archived) return false;
      if (local.chipFilter !== 'All' && message.category !== local.chipFilter) return false;
      if (local.search.trim()) {
        const query = local.search.toLowerCase();
        return (
          message.title.toLowerCase().includes(query) ||
          message.sender.toLowerCase().includes(query) ||
          message.project.toLowerCase().includes(query)
        );
      }
      return true;
    });

  const activeMessage = (state) => {
    const selected = state.inboxMessages.find((message) => message.id === local.selectedId);
    return selected ?? visibleMessages(state)[0] ?? state.inboxMessages[0];
  };

  const actionsMap = {
    'top-tab': (el) => {
      local.topTab = el.dataset.tab;
      rerender();
    },
    'mark-all-read': () => actions.markAllInboxRead(),
    chip: (el) => {
      local.chipFilter = el.dataset.chip;
      rerender();
    },
    search: (el) => {
      local.search = el.value;
      rerender();
    },
    'select-message': (el) => {
      local.selectedId = el.dataset.id;
      actions.markMessageRead(el.dataset.id);
    },
    'copy-code': () => {
      const message = activeMessage(latestState);
      if (!message?.codeBlock) return;
      navigator.clipboard?.writeText(message.codeBlock.code).catch(() => {});
      local.copiedCode = true;
      actions.notify('Copied Rust attestation snippet to clipboard.');
      rerender();
      copyTimer = window.setTimeout(() => {
        local.copiedCode = false;
        rerender();
      }, 1500);
    },
    'focus-reply': () => document.getElementById('inbox-reply-box')?.focus(),
    'approve-merge': () => {
      const message = activeMessage(latestState);
      if (message) actions.approveAndMergePR(message.id);
    },
    'convert-task': () => {
      const message = activeMessage(latestState);
      if (!message) return;
      actions.addTask({
        title: message.title,
        assignee: 'Manav A.',
        assigneeInitials: 'MA',
        project: message.project,
        dueDate: 'Today, 17:00',
        priority: 'Urgent',
        status: 'Due Today',
        tags: ['#inbox-triage'],
      });
    },
    'preview-artifact': (el) => {
      const doc =
        latestState.documents.find((item) => item.name === el.dataset.name) ?? latestState.documents[0];
      if (doc) actions.setPreviewDoc(doc);
    },
    'smart-reply': (el) => {
      local.replyText = el.dataset.text;
      rerender();
    },
    'reply-input': (el) => {
      local.replyText = el.value;
    },
    'send-reply': () => {
      const message = activeMessage(latestState);
      if (!message || !local.replyText.trim()) return;
      actions.sendInboxReply(message.id, local.replyText);
      local.replyText = '';
      rerender();
    },
    'add-action-item': () => {
      const message = activeMessage(latestState);
      if (!message) return;
      actions.addTask({
        title: `Follow up: ${message.title}`,
        assignee: 'Manav A.',
        assigneeInitials: 'MA',
        project: message.project,
        dueDate: 'Today, 17:00',
        priority: 'High',
        status: 'Due Today',
        tags: ['#inbox'],
      });
    },
  };

  function render(state) {
    latestState = state;
    const unreadCount = state.inboxMessages.filter((message) => message.unread).length + 10;
    const messages = visibleMessages(state);
    const active = activeMessage(state);

    return `
      <div class="page inbox-page">
        <div class="section-head">
          <div>
            <div class="row" style="margin-bottom:4px;">
              <span class="eyebrow">UNIFIED INBOX &amp; TRIAGE QUEUE</span>
              <span class="dot dot--pulse dot--sm"></span>
            </div>
            <div class="row row--wrap">
              <h1 class="section-head__title">Inbox &amp; Activity Feed</h1>
              <span class="pill pill--neutral t-primary t-bold">• ${unreadCount} Unread</span>
            </div>
          </div>

          <div class="inbox-tabs">
            ${TOP_TABS.map(
              (tab) => `
              <button type="button" class="inbox-tab ${local.topTab === tab.id ? 'is-active' : ''}" data-action="top-tab" data-tab="${tab.id}">
                ${tab.dot ? '<span class="dot dot--primary dot--sm"></span>' : ''}
                <span>${tab.label}</span>
                ${tab.count !== undefined ? `<span class="inbox-tab__count ${local.topTab === tab.id ? 'is-active' : ''}">${tab.count}</span>` : ''}
              </button>`,
            ).join('')}
            <button type="button" class="btn btn--danger btn--pill btn--sm" data-action="mark-all-read">
              ${icon('done_all', 'mi mi--xs')}<span>Mark All Read</span>
            </button>
          </div>
        </div>

        <div class="inbox-layout">
          <div class="inbox-list">
            <div class="card stack">
              <div class="input-group">
                ${icon('search', 'mi mi--sm t-outline')}
                <input id="inbox-search" type="text" aria-label="Filter inbox messages" data-action="search" value="${escapeHtml(local.search)}" placeholder="Filter dispatches, hash, authors..." />
                ${icon('tune', 'mi mi--xs t-outline')}
              </div>
              <div class="row row--wrap">
                ${['All', 'Priority', 'Mentions', 'PRs & Commits', 'Vault Status']
                  .map(
                    (chip) => `
                    <button type="button" class="chip ${local.chipFilter === chip ? 'is-active' : ''}" data-action="chip" data-chip="${chip}">
                      ${chip === 'Mentions' ? '@Mentions' : chip}
                    </button>`,
                  )
                  .join('')}
              </div>
            </div>

            <div class="stack stack--sm">
              ${messages
                .map(
                  (message) => `
                  <button type="button" class="inbox-item ${active?.id === message.id ? 'is-selected' : ''}" data-action="select-message" data-id="${message.id}">
                    <div class="row row--between row--start">
                      <div class="row">
                        ${avatarHtml({ src: message.senderAvatar, alt: message.sender, initials: message.senderInitials, className: 'avatar avatar--md' })}
                        <div class="grow">
                          <p class="t-label-md t-bold t-truncate">${escapeHtml(message.sender)}</p>
                          <p class="t-label-sm t-muted t-truncate">${escapeHtml(message.senderRole)}</p>
                        </div>
                      </div>
                      <span class="row t-label-sm t-primary t-semibold shrink-0">
                        ${escapeHtml(message.timestamp)}${message.unread ? '<span class="dot dot--primary dot--sm"></span>' : ''}
                      </span>
                    </div>
                    <p class="inbox-item__title">${escapeHtml(message.title)}</p>
                    <p class="inbox-item__preview">${escapeHtml(message.preview)}</p>
                    <div class="row row--wrap" style="margin-top:10px;">
                      ${message.badgeText ? `<span class="pill ${message.badgeTone === 'urgent' ? 'pill--danger' : message.badgeTone === 'success' ? 'pill--success' : 'pill--neutral'}">${escapeHtml(message.badgeText)}</span>` : ''}
                      <span class="pill pill--neutral">${escapeHtml(message.project)}</span>
                      ${message.artifacts?.length ? `<span class="pill pill--neutral t-outline">${message.artifacts.length} files</span>` : ''}
                    </div>
                  </button>`,
                )
                .join('')}
            </div>
          </div>

          ${
            active
              ? `<div class="inbox-reader card card--xl">
                  <div class="row row--between row--start">
                    <div class="row row--start">
                      ${avatarHtml({ src: active.senderAvatar, alt: active.sender, initials: active.senderInitials, className: 'avatar avatar--lg', fallbackClassName: '' })}
                      <div>
                        <h2 class="t-headline-sm t-bold">${escapeHtml(active.sender)}</h2>
                        <p class="t-label-sm t-muted">${escapeHtml(active.senderRole)}</p>
                        <p class="t-code t-outline" style="font-size:11px;margin-top:2px;">${escapeHtml(active.senderEmail)} • Today, 10:42 AM</p>
                      </div>
                    </div>
                    <span class="row t-label-sm t-primary t-semibold">${escapeHtml(active.timestamp)}<span class="dot dot--primary dot--sm"></span></span>
                  </div>

                  <div class="row row--between row--start" style="margin-top:16px;">
                    <div class="grow stack stack--sm">
                      <div class="row row--wrap">
                        ${active.actionRequired ? '<span class="pill pill--danger">• Urgent Action Required</span>' : ''}
                        ${active.targetRelease ? `<span class="pill pill--neutral">Target Release: ${escapeHtml(active.targetRelease)}</span>` : ''}
                        ${active.prNumber ? `<span class="pill pill--success t-code">${escapeHtml(active.prNumber)}</span>` : ''}
                      </div>
                      <h3 class="t-headline-md t-bold" style="line-height:1.35;">${escapeHtml(active.title)}</h3>
                    </div>
                    <div class="inbox-rail">
                      <button type="button" class="inbox-rail__btn" title="Reply" data-action="focus-reply">${icon('reply', 'mi mi--xs')}</button>
                      <button type="button" class="inbox-rail__btn" title="Approve & Merge" data-action="approve-merge">${icon('check_circle', 'mi mi--xs')}</button>
                      <button type="button" class="inbox-rail__btn" title="Convert to Task" data-action="convert-task">${icon('add_task', 'mi mi--xs')}</button>
                    </div>
                  </div>

                  <div class="inbox-body">
                    ${active.bodyParagraphs.slice(0, 2).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
                    ${
                      active.codeBlock
                        ? `<div class="code-block">
                            <div class="code-block__head">
                              <span class="row">
                                <span class="row" style="gap:4px;">
                                  <span class="dot dot--sm" style="background:var(--error)"></span>
                                  <span class="dot dot--sm" style="background:var(--secondary-fixed-dim)"></span>
                                  <span class="dot dot--sm" style="background:var(--primary-container)"></span>
                                </span>
                                <span style="color:color-mix(in srgb, var(--inverse-on-surface) 80%, transparent);">${escapeHtml(active.codeBlock.filename)}</span>
                              </span>
                              <span class="row">
                                <span class="badge" style="background:rgba(255,255,255,0.1);color:var(--inverse-on-surface);">${escapeHtml(active.codeBlock.language)}</span>
                                <button type="button" class="row t-primary-fixed" style="font-size:11px;" data-action="copy-code">
                                  ${icon('content_copy', 'mi mi--xxs')}<span>${local.copiedCode ? 'Copied' : 'Copy'}</span>
                                </button>
                              </span>
                            </div>
                            <pre>${escapeHtml(active.codeBlock.code)}</pre>
                          </div>`
                        : ''
                    }
                    ${active.bodyParagraphs.slice(2).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
                  </div>

                  ${
                    active.artifacts?.length
                      ? `<div class="stack stack--sm">
                          <div class="row row--between t-label-sm">
                            <span class="row t-primary t-bold t-uppercase" style="letter-spacing:0.06em;">${icon('verified_user', 'mi mi--xxs')} CRYPTOGRAPHICALLY SIGNED ARTIFACTS (${active.artifacts.length})</span>
                            <span class="t-outline">All signatures valid</span>
                          </div>
                          <div class="grid grid--2">
                            ${active.artifacts
                              .map(
                                (artifact) => `
                                <button type="button" class="artifact" data-action="preview-artifact" data-name="${escapeHtml(artifact.name)}">
                                  <span class="row">
                                    <span class="artifact__icon">${icon(artifact.type === 'json' ? 'data_object' : 'description', 'mi mi--xs')}</span>
                                    <span class="grow">
                                      <p class="t-label-sm t-bold t-truncate">${escapeHtml(artifact.name)}</p>
                                      <p class="t-code t-primary" style="font-size:10px;">${escapeHtml(artifact.size)} • ${escapeHtml(artifact.hashStatus)}</p>
                                    </span>
                                  </span>
                                  ${icon('download', 'mi mi--xs t-outline')}
                                </button>`,
                              )
                              .join('')}
                          </div>
                        </div>`
                      : ''
                  }

                  ${
                    active.replies.length
                      ? `<div class="stack stack--sm">
                          ${active.replies
                            .map(
                              (reply) => `
                              <div class="inbox-reply">
                                <div class="row row--between t-semibold t-primary" style="font-size:11px;"><span>${escapeHtml(reply.author)}</span><span>${escapeHtml(reply.time)}</span></div>
                                <p class="t-body-sm" style="margin-top:4px;">${escapeHtml(reply.text)}</p>
                              </div>`,
                            )
                            .join('')}
                        </div>`
                      : ''
                  }

                  <div class="stack" style="padding-top:12px;border-top:1px solid var(--surface-container-low);">
                    <div class="row row--between">
                      <span class="row t-label-sm t-bold t-primary">${icon('auto_awesome', 'mi mi--xxs')} AI Smart Replies</span>
                      <span class="t-code t-outline" style="font-size:10px;">Llama 3 70B Local Engine</span>
                    </div>
                    <div class="row row--wrap">
                      ${active.smartReplies
                        .map(
                          (reply) => `
                          <button type="button" class="chip" style="background:color-mix(in srgb, var(--secondary-container) 40%, transparent);color:var(--on-secondary-container);" data-action="smart-reply" data-text="${escapeHtml(reply)}">${escapeHtml(reply)}</button>`,
                        )
                        .join('')}
                    </div>
                    <div class="muted-box stack stack--sm">
                      <textarea id="inbox-reply-box" class="textarea" rows="2" aria-label="Write encrypted reply" data-action="reply-input"
                        placeholder="Write encrypted reply to ${escapeHtml(active.sender)} (Ctrl+Enter to send)...">${escapeHtml(local.replyText)}</textarea>
                      <div class="row row--between">
                        <div class="row t-outline">${icon('attach_file', 'mi mi--xs')}${icon('code', 'mi mi--xs')}${icon('link', 'mi mi--xs')}</div>
                        <div class="row">
                          <button type="button" class="btn btn--sm btn--outline" data-action="add-action-item">+ Add Action Item</button>
                          <button type="button" class="btn btn--sm btn--primary" data-action="send-reply">
                            <span>Send</span>${icon('send', 'mi mi--xxs')}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>`
              : ''
          }

          ${
            active
              ? `<aside class="inbox-side">
                  <div class="card card--lg stack">
                    <div class="row row--between">
                      <div class="row">${icon('auto_awesome', 'mi mi--sm t-primary')}<h2 class="t-headline-sm t-bold">AI Triage Summary</h2></div>
                      <span class="dot dot--container"></span>
                    </div>
                    <div class="stack" style="gap:12px;">
                      ${active.triageSummary
                        .map(
                          (item, index) => `
                          <div class="row row--start">
                            <span class="triage-num">${index + 1}</span>
                            <p class="t-body-sm t-muted">${escapeHtml(item)}</p>
                          </div>`,
                        )
                        .join('')}
                    </div>
                    <button type="button" class="btn btn--outline btn--block" data-action="approve-merge">
                      ${icon('check_circle', 'mi mi--xs t-primary')}<span>One-Click Approve &amp; Merge</span>
                    </button>
                  </div>

                  <div class="card card--lg stack">
                    <h3 class="t-headline-sm t-bold">Sender Context</h3>
                    <div class="row">
                      ${avatarHtml({ src: active.senderAvatar, alt: active.sender, initials: active.senderInitials, className: 'avatar avatar--md' })}
                      <div>
                        <p class="t-label-md t-bold">${escapeHtml(active.sender)}</p>
                        <p class="t-label-sm t-outline">${escapeHtml(active.senderRole)} • GMT-5</p>
                      </div>
                    </div>
                    <div class="stack stack--sm">
                      <div class="muted-box row t-label-sm">${icon('groups', 'mi mi--xs t-primary')}<span>2 shared meetings scheduled today</span></div>
                      <div class="muted-box row t-label-sm">${icon('schedule', 'mi mi--xs t-outline')}<span>Avg reply time: ~14 minutes</span></div>
                    </div>
                  </div>

                  <div class="card card--lg stack">
                    <div class="row row--between"><h3 class="t-headline-sm t-bold">Linked Projects</h3><span class="t-label-sm t-outline">2 Active</span></div>
                    <div class="stack stack--sm">
                      <div class="muted-box row row--between t-label-sm"><span class="row t-semibold"><span class="dot dot--primary dot--sm"></span>Sullivan Mobile</span><span class="t-outline">6 tasks open</span></div>
                      <div class="muted-box row row--between t-label-sm"><span class="row t-semibold"><span class="dot dot--sm" style="background:var(--surface-container-highest)"></span>Primor Core</span><span class="t-outline">2 tasks open</span></div>
                    </div>
                  </div>

                  <div class="vault-banner">
                    ${icon('verified_user', 'mi mi--md t-primary')}
                    <div>
                      <p class="t-label-md t-bold">Local Vault Integrity Verified</p>
                      <p class="t-code" style="font-size:11px;">AES-GCM-256 • Hardware Bound</p>
                    </div>
                  </div>
                </aside>`
              : ''
          }
        </div>
      </div>`;
  }

  return {
    render,
    actions: actionsMap,
    destroy() {
      window.clearTimeout(copyTimer);
    },
  };
}
