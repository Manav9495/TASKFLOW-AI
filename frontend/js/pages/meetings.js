/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Meetings (notes, vault, live chamber) - port of src/pages/MeetingsPage.tsx. */
import { actions } from '../state.js';
import { AVATARS, PAST_MEETING_RECAPS } from '../data.js';
import { avatarHtml, escapeHtml, formatDuration, icon } from '../utils.js';

export function createMeetingsPage({ rerender }) {
  const local = {
    recapFilter: 'All Types',
    vaultSearch: '',
    notesContent:
      "The objective of today's sprint planning is to align on the cryptographic isolation of the multi-tenant document pipeline. Alex clarified that local vault persistence takes precedence over cloud sync to adhere to SOC-2 Tier 4 compliance.",
    muted: false,
    cameraOn: true,
    handRaised: false,
    sidebarOpen: true,
    stageLayout: 'focus',
    callSeconds: 42 * 60 + 18,
    chamberNotes:
      '### Consensus Notes:\n- SQLite WASM OPFS backing approved for desktop electron build.\n- WebRTC mesh limit pegged at 12 active video peers before server SFU fallback.\n> Esther: Benchmarking write ops with 50,000 synthetic rows tonight.',
    chamberChatInput: '',
    chamberMessages: [],
    rfcDismissed: false,
    customActionInput: '',
    addingCustomAction: false,
  };
  let latestState = null;
  let timer = 0;

  const openDocByName = (name) => {
    const found = latestState.documents.find((doc) => doc.name === name) ?? latestState.documents[0];
    if (found) actions.setPreviewDoc(found);
  };

  const ensureTimer = () => {
    if (timer) return;
    timer = window.setInterval(() => {
      local.callSeconds += 1;
      const el = document.getElementById('call-timer');
      if (el) el.textContent = formatDuration(local.callSeconds);
    }, 1000);
  };

  const stopTimer = () => {
    if (timer) window.clearInterval(timer);
    timer = 0;
  };

  const sendChat = () => {
    if (!local.chamberChatInput.trim()) return;
    local.chamberMessages.push(`Manav A.: ${local.chamberChatInput.trim()}`);
    local.chamberChatInput = '';
    rerender();
  };

  const actionsMap = {
    'set-subview': (el) => actions.setMeetingSubView(el.dataset.view),
    'vault-search': (el) => {
      local.vaultSearch = el.value;
      rerender();
    },
    'recap-filter': (el) => {
      local.recapFilter = el.dataset.filter;
      rerender();
    },
    'open-chamber': (el) => actions.openMeetingChamber(el.dataset.title || undefined),
    'start-instant': () => actions.openMeetingChamber('Instant Encrypted Chamber'),
    'schedule-meeting': () => actions.openQuickCreate('meeting'),
    'copy-link': () => actions.notify('Copied encrypted room link #ARC-8942.'),
    'test-av': () => actions.notify('AV test: Mic & 60fps camera verified locally.'),
    'view-summary': () => actions.setMeetingSubView('notes'),
    'sync-calendar': () => actions.notify('Calendar synced with local encrypted mirror.'),
    'preview-doc': (el) => openDocByName(el.dataset.name),
    'push-actions': () => actions.pushMeetingActionsToTasks(),
    'notes-input': (el) => {
      local.notesContent = el.value;
    },
    'toggle-action': (el) => actions.toggleMeetingAction(el.dataset.id),
    'toggle-custom-action': () => {
      local.addingCustomAction = !local.addingCustomAction;
      rerender();
    },
    'custom-action-input': (el) => {
      local.customActionInput = el.value;
    },
    'save-custom-action': () => {
      actions.addMeetingAction(local.customActionInput);
      local.customActionInput = '';
      local.addingCustomAction = false;
      rerender();
    },
    'back-to-notes': () => actions.setMeetingSubView('notes'),
    'toggle-sidebar': () => {
      local.sidebarOpen = !local.sidebarOpen;
      rerender();
    },
    'open-screen-share': () => actions.setScreenShareOpen(true),
    'toggle-stage': () => {
      local.stageLayout = local.stageLayout === 'grid' ? 'focus' : 'grid';
      rerender();
    },
    'stage-layout': (el) => {
      local.stageLayout = el.dataset.layout;
      local.sidebarOpen = el.dataset.layout !== 'grid';
      rerender();
    },
    'generate-rfc': () => {
      local.rfcDismissed = true;
      actions.notify('Generated SQLite_VFS_Worker_RFC.md in local Documents vault.');
    },
    'dismiss-rfc': () => {
      local.rfcDismissed = true;
      rerender();
    },
    'scratchpad-input': (el) => {
      local.chamberNotes = el.value;
    },
    'chat-input': (el) => {
      local.chamberChatInput = el.value;
    },
    'send-chat': sendChat,
    'toggle-mute': () => {
      local.muted = !local.muted;
      rerender();
    },
    'toggle-camera': () => {
      local.cameraOn = !local.cameraOn;
      rerender();
    },
    'raise-hand': () => {
      local.handRaised = !local.handRaised;
      actions.notify(local.handRaised ? 'Hand raised in encrypted room.' : 'Hand lowered.', 'info');
      rerender();
    },
    react: () => actions.notify('Sent 👍 encrypted reaction to peer mesh.'),
    'open-privacy': () => actions.setPrivacyModalOpen(true),
    'leave-chamber': () => {
      actions.setMeetingSubView('notes');
      actions.notify('Left WebRTC chamber cleanly. Transcript saved to Vault.', 'info');
    },
  };

  /* ------------------------------------------------------------------ */
  /* Chamber view                                                        */
  /* ------------------------------------------------------------------ */
  function chamber(state) {
    ensureTimer();
    const participants = [
      { name: 'Manav A.', badge: 'You (Host)', avatar: AVATARS.manav, initials: 'MA', muted: local.muted, active: false },
      { name: 'Brandie S.', badge: 'Arc Lead', avatar: AVATARS.brandie, initials: 'BS', muted: true, active: false },
      { name: 'Esther V.', badge: 'Active Speaker', avatar: AVATARS.esther, initials: 'EV', muted: false, active: true },
      { name: 'Bessie T.', badge: 'Security', avatar: AVATARS.bessie, initials: 'BT', muted: true, active: false },
      { name: 'Alex M.', badge: 'Frontend', avatar: AVATARS.alex, initials: 'AM', muted: true, active: false },
    ];

    return `
      <div class="page page--tight chamber">
        <div class="card chamber__topbar">
          <div class="row row--start grow">
            <button type="button" class="btn btn--primary btn--icon" data-action="back-to-notes" title="Back to Meeting Notes">${icon('arrow_back', 'mi mi--sm')}</button>
            <div class="grow">
              <div class="row row--wrap">
                <span class="dot dot--pulse"></span>
                <h1 class="t-headline-sm t-bold t-truncate">${escapeHtml(state.activeMeetingTitle)}</h1>
                <span class="pill pill--neutral t-code t-semibold">#ARC-8942</span>
              </div>
              <p class="t-code t-muted" style="font-size:11px;display:flex;gap:8px;flex-wrap:wrap;margin-top:2px;">
                <span id="call-timer" class="t-primary t-bold">${formatDuration(local.callSeconds)}</span>
                <span>•</span><span>E2EE WebRTC Mesh (Zero-Knowledge)</span>
                <span>•</span><span>Frankfurt Region Edge (12ms)</span>
              </p>
            </div>
          </div>
          <div class="row row--wrap">
            <div class="avatar-stack chamber__attendees">
              ${['ES', 'BS', 'BA', 'AM']
                .map(
                  (initials, index) =>
                    `<span class="avatar avatar--sm avatar--fallback" style="background:${index === 0 ? 'var(--surface-container-highest)' : index === 2 ? 'var(--inverse-surface)' : 'var(--secondary-container)'};color:${index === 2 ? '#fff' : 'var(--on-surface)'};">${initials}</span>`,
                )
                .join('')}
              <span class="avatar avatar--sm avatar--fallback" style="background:var(--primary);color:var(--on-primary);">+2</span>
            </div>
            <button type="button" class="btn btn--sm ${local.sidebarOpen ? '' : 'btn--outline'}" data-action="toggle-sidebar">
              ${icon('auto_awesome', 'mi mi--xs t-primary')}<span>AI Co-Pilot</span><span class="dot dot--container dot--sm"></span>
            </button>
            <button type="button" class="btn btn--icon" data-action="open-screen-share" title="Chamber Settings & Share Source">${icon('tune', 'mi mi--sm')}</button>
            <button type="button" class="btn btn--emerald btn--icon" data-action="toggle-stage" title="Toggle stage grid layout">${icon('open_in_new', 'mi mi--sm')}</button>
          </div>
        </div>

        <div class="chamber__layout">
          <div class="chamber__stage-col" style="${local.sidebarOpen ? '' : 'grid-column: span 12;'}">
            <div class="chamber__stage">
              <div class="row row--between row--wrap">
                <div class="row row--wrap">
                  <span class="chamber__stage-pill">${icon('present_to_all', 'mi mi--xxs')} Esther V. (Arc Architect) is presenting • ${escapeHtml(state.activeScreenName)}</span>
                  <span class="chamber__stage-chip">4K • 60 FPS • HDR</span>
                </div>
                <div class="row">
                  <button type="button" class="chamber__stage-btn" data-action="open-screen-share">${icon('fit_screen', 'mi mi--xxs')}<span>Fit</span></button>
                  <button type="button" class="chamber__stage-btn" data-action="toggle-sidebar" title="${local.sidebarOpen ? 'Expand full stage' : 'Restore sidebar'}">${icon('fullscreen', 'mi mi--xs')}</button>
                </div>
              </div>

              <div class="chamber__diagram-wrap">
                <div class="chamber__diagram">
                  <div class="row row--between row--wrap chamber__diagram-head">
                    <span>Architecture: Local-First Sync Protocol</span>
                    <span class="chamber__diagram-live"><span class="dot dot--container dot--sm"></span> crdt_sync_engine.rs: Line 184 — Batch reconciliation state</span>
                  </div>
                  <div class="chamber__nodes">
                    ${[
                      { label: 'Meeting Participant A', sub: '(Laptop)', icon: 'laptop_mac' },
                      { label: 'Meeting Participant B', sub: '(Mobile)', icon: 'smartphone' },
                      { label: 'Meeting Room Hub', sub: '(IoT Device)', icon: 'hub' },
                    ]
                      .map(
                        (node) => `
                        <div class="chamber__node">
                          ${icon(node.icon, 'mi mi--md')}
                          <p class="t-code t-bold" style="font-size:11px;margin-top:4px;">${node.label}</p>
                          <p class="t-code" style="font-size:10px;color:var(--primary-fixed);">${node.sub} • SQLite/WASM</p>
                        </div>`,
                      )
                      .join('')}
                  </div>
                  <svg class="chamber__svg" viewBox="0 0 600 60" fill="none" aria-hidden="true">
                    <path d="M100 10 C180 45, 420 45, 500 10" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" />
                    <path d="M100 10 L300 45 L500 10" stroke="#62df7d" stroke-width="1.5" />
                    <circle cx="300" cy="45" r="5" fill="#35e879" />
                    <text x="255" y="34" fill="#7ffc97" font-size="10" font-family="JetBrains Mono">Gossip Protocol</text>
                  </svg>
                  <div class="row row--between chamber__diagram-stats">
                    <span>Sync Latency: &lt;50ms</span><span>Nodes Online: 3</span><span>CRDT Ops/sec: ~1.2k</span>
                  </div>
                </div>
              </div>

              <div class="chamber__caption-wrap">
                <div class="chamber__caption">
                  <span class="avatar avatar--sm avatar--fallback" style="background:var(--secondary-container);color:var(--on-secondary-container);">EV</span>
                  <div class="grow">
                    <div class="row row--between">
                      <span class="t-label-sm t-bold" style="color:var(--primary-fixed);">Esther V.</span>
                      <span class="t-code" style="font-size:10px;color:var(--primary-container);">Live (Confidence 99.4%)</span>
                    </div>
                    <p class="t-body-sm" style="color:rgba(255,255,255,0.9);">“…CRDT convergence check has been verified across all peer nodes. The deterministic index guarantees zero merge conflicts under extreme split-brain scenarios.”</p>
                  </div>
                  ${icon('graphic_eq', 'mi mi--xs')}
                </div>
                <div class="row row--between">
                  <span class="chamber__speaker">
                    <span class="dot dot--container dot--sm"></span>
                    <span>Esther Voronova</span>
                    <span class="chamber__wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                  </span>
                  <div class="chamber__layout-pills">
                    ${[
                      { id: 'focus', icon: 'featured_video', title: 'Focus view' },
                      { id: 'grid', icon: 'grid_view', title: 'Equal Grid view' },
                      { id: 'sidebar', icon: 'view_sidebar', title: 'Sidebar Stage' },
                    ]
                      .map(
                        (mode) => `
                        <button type="button" class="chamber__layout-pill ${local.stageLayout === mode.id ? 'is-active' : ''}"
                          data-action="stage-layout" data-layout="${mode.id}" title="${mode.title}">${icon(mode.icon, 'mi mi--xs')}</button>`,
                      )
                      .join('')}
                  </div>
                </div>
              </div>
            </div>

            <div class="chamber__tiles">
              ${participants
                .map(
                  (participant) => `
                  <div class="chamber__tile ${participant.active ? 'is-active' : ''}">
                    ${avatarHtml({ src: participant.avatar, alt: participant.name, initials: participant.initials, className: 'avatar chamber__tile-img' })}
                    <div class="chamber__tile-overlay">
                      <span class="chamber__tile-badge ${participant.active ? 'is-active' : ''}">${participant.badge}</span>
                      <div class="row row--between" style="color:#fff;font-size:11px;font-weight:600;">
                        <span class="t-truncate">${participant.name}</span>
                        ${icon(participant.muted ? 'mic_off' : 'graphic_eq', `mi mi--xxs ${participant.muted ? 't-error' : 't-primary'}`)}
                      </div>
                    </div>
                  </div>`,
                )
                .join('')}
            </div>
          </div>

          ${
            local.sidebarOpen
              ? `<aside class="chamber__side card card--lg">
                  <div class="row">
                    <span class="metric__icon">${icon('neurology', 'mi mi--sm')}</span>
                    <div>
                      <h2 class="t-headline-sm t-bold">Manav.AI Chamber Sync</h2>
                      <p class="t-label-sm t-primary t-medium">• Listening • Zero retention cloud</p>
                    </div>
                  </div>

                  ${
                    !local.rfcDismissed
                      ? `<div class="muted-box stack stack--sm">
                          <div class="row row--between" style="font-size:11px;">
                            <span class="row t-primary t-bold">${icon('auto_awesome', 'mi mi--xxs')} Suggested Resolution</span>
                            <span class="t-outline">Just now</span>
                          </div>
                          <p class="t-body-sm">Esther proposed moving the SQLite VFS driver to worker threads. Should I generate an architectural RFC draft in your Docs folder?</p>
                          <div class="row">
                            <button type="button" class="btn btn--sm btn--primary" data-action="generate-rfc">✓ Generate RFC</button>
                            <button type="button" class="btn btn--sm" data-action="dismiss-rfc">Dismiss</button>
                          </div>
                        </div>`
                      : ''
                  }

                  <div class="stack stack--sm">
                    <div class="row row--between">
                      <span class="t-code t-bold t-uppercase t-muted" style="font-size:11px;">DETECTED ACTION ITEMS (${state.meetingActions.length})</span>
                      <button type="button" class="t-label-sm t-primary t-semibold" data-action="toggle-custom-action">+ Add Custom</button>
                    </div>
                    ${
                      local.addingCustomAction
                        ? `<div class="row">
                            <input id="custom-action-input" class="input" type="text" aria-label="Capture action item" data-action="custom-action-input" value="${escapeHtml(local.customActionInput)}" placeholder="Capture action item..." />
                            <button type="button" class="btn btn--sm btn--primary" data-action="save-custom-action">Save</button>
                          </div>`
                        : ''
                    }
                    <div class="stack stack--sm">
                      ${state.meetingActions
                        .map(
                          (action) => `
                          <label class="chamber__action">
                            <input type="checkbox" class="checkbox" ${action.done ? 'checked' : ''} data-action="toggle-action" data-id="${action.id}" />
                            <span class="grow">
                              <span class="t-body-sm t-medium ${action.done ? 'is-done' : ''}" style="display:block;">${escapeHtml(action.text)}</span>
                              <span class="row" style="gap:8px;margin-top:4px;font-size:11px;">
                                <span class="pill pill--neutral" style="font-size:10px;">${escapeHtml(action.assignee)}</span>
                                <span class="t-primary t-medium">${escapeHtml(action.meta)}</span>
                              </span>
                            </span>
                          </label>`,
                        )
                        .join('')}
                    </div>
                  </div>

                  <div class="stack stack--sm">
                    <div class="row row--between" style="font-size:11px;">
                      <span class="t-code t-bold t-uppercase t-muted">LIVE SHARED SCRATCHPAD</span>
                      <span class="t-primary t-semibold">• Autosaved</span>
                    </div>
                    <textarea class="textarea t-code" rows="5" aria-label="LIVE SHARED SCRATCHPAD" data-action="scratchpad-input" style="font-size:11px;">${escapeHtml(local.chamberNotes)}</textarea>
                  </div>

                  ${
                    local.chamberMessages.length
                      ? `<div class="stack" style="gap:4px;max-height:96px;overflow-y:auto;">
                          ${local.chamberMessages.map((message) => `<p class="pill pill--soft" style="display:block;">${escapeHtml(message)}</p>`).join('')}
                        </div>`
                      : ''
                  }

                  <div class="input-group" style="border-radius:var(--radius-full);">
                    <input id="chamber-chat" type="text" aria-label="Message the chamber" data-action="chat-input" value="${escapeHtml(local.chamberChatInput)}" placeholder="Type message to room or @manav for AI assist..." />
                    <button type="button" class="btn btn--primary btn--icon" data-action="send-chat" aria-label="Send chamber message">${icon('send', 'mi mi--xs')}</button>
                  </div>
                </aside>`
              : ''
          }
        </div>

        <div class="chamber__dock-wrap">
          <div class="chamber__dock">
            <button type="button" class="chamber__dock-btn ${local.muted ? 'is-danger' : ''}" data-action="toggle-mute">
              ${icon(local.muted ? 'mic_off' : 'mic', 'mi mi--xs')}<span>${local.muted ? 'Unmute' : 'Mute'}</span>
            </button>
            <button type="button" class="chamber__dock-btn ${!local.cameraOn ? 'is-danger' : ''}" data-action="toggle-camera">
              ${icon(local.cameraOn ? 'videocam' : 'videocam_off', 'mi mi--xs')}<span>Camera</span>
            </button>
            <button type="button" class="chamber__dock-btn is-primary" data-action="open-screen-share">
              ${icon('screen_share', 'mi mi--xs')}<span>Presenting</span>
            </button>
            <button type="button" class="chamber__dock-btn ${local.handRaised ? 'is-emerald' : ''}" data-action="raise-hand">
              ${icon('front_hand', 'mi mi--xs')}<span>Raise</span>
            </button>
            <button type="button" class="chamber__dock-btn" data-action="react">${icon('add_reaction', 'mi mi--xs')}<span>React</span></button>
            <button type="button" class="chamber__dock-btn chamber__dock-btn--icon" data-action="open-privacy" title="Security & Encryption Specs">${icon('shield', 'mi mi--xs')}</button>
            <span class="chamber__dock-divider"></span>
            <button type="button" class="chamber__dock-btn is-danger" data-action="leave-chamber">${icon('call_end', 'mi mi--xs')}<span>Leave</span></button>
          </div>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------ */
  /* Notes & vault views                                                 */
  /* ------------------------------------------------------------------ */
  function vaultView(state) {
    const filteredRecaps = PAST_MEETING_RECAPS.filter((recap) => {
      if (local.recapFilter !== 'All Types' && recap.type !== local.recapFilter) return false;
      if (local.vaultSearch.trim()) {
        const query = local.vaultSearch.toLowerCase();
        return (
          recap.title.toLowerCase().includes(query) ||
          recap.summary.toLowerCase().includes(query) ||
          (recap.aiSynthesis ?? '').toLowerCase().includes(query)
        );
      }
      return true;
    });

    return `
      <div class="stack stack--lg">
        <div class="section-head">
          <div class="stack stack--sm">
            <span class="eyebrow">MEETING VAULT &amp; SESSIONS •</span>
            <h1 class="t-display-lg t-bold">Meetings &amp; AI Session Vault</h1>
            <p class="t-body-sm t-muted" style="max-width:640px;">Schedule, launch zero-knowledge encrypted chambers, and inspect autonomous real-time transcriptions, deterministic action items, and Manav.AI synthesis.</p>
          </div>
          <div class="row row--wrap">
            <div class="input-group" style="background:var(--surface-container-lowest);box-shadow:var(--shadow-sm);">
              ${icon('search', 'mi mi--sm t-outline')}
              <input id="vault-search" type="text" aria-label="Search meetings vault" data-action="vault-search" value="${escapeHtml(local.vaultSearch)}" placeholder="Search meetings, transcripts, action items..." style="width:220px;" />
            </div>
            <button type="button" class="btn btn--outline" data-action="start-instant">${icon('videocam', 'mi mi--xs t-primary')}<span>Start Instant Chamber</span></button>
            <button type="button" class="btn btn--primary" data-action="schedule-meeting">+ Schedule Meeting</button>
          </div>
        </div>

        <div class="grid grid--4">
          ${[
            { label: 'Total Meetings This Month', val: '38', badge: '+12% vs last mo', pct: 76, icon: 'calendar_today' },
            { label: 'Upcoming Today', val: '3', badge: '1 Live Soon', pct: 45, icon: 'schedule' },
            { label: 'Generated Action Items', val: '24', badge: 'Open / 52 Resolved', pct: 68, icon: 'check_circle' },
            { label: 'AI Transcription Time Saved', val: '14.6 hrs', badge: '100% On-Device', pct: 88, icon: 'smart_toy' },
          ]
            .map(
              (kpi) => `
              <div class="metric">
                <div class="metric__top"><span>${kpi.label}</span>${icon(kpi.icon, 'mi mi--sm t-primary')}</div>
                <div class="row" style="align-items:baseline;"><span class="metric__value">${kpi.val}</span><span class="t-label-sm t-primary t-semibold">${kpi.badge}</span></div>
                <div class="progress progress--sm"><div class="progress__bar" style="width:${kpi.pct}%"></div></div>
              </div>`,
            )
            .join('')}
        </div>

        <div class="meetings-vault-layout">
          <div class="stack stack--lg">
            <div class="stack">
              <div class="row row--between row--wrap">
                <h2 class="t-headline-md t-bold row">${icon('sensors', 'mi mi--sm t-primary')}<span>Active Session Chamber</span></h2>
                <span class="t-label-sm t-outline">Direct Encrypted P2P • Zero Cloud Storage</span>
              </div>

              <div class="card card--xl active-session">
                <div class="stack">
                  <div class="row row--wrap">
                    <span class="pill pill--danger">• Starts in 15 mins</span>
                    <span class="pill pill--neutral t-code t-semibold">#ARC-8942</span>
                    <span class="pill pill--success">WebRTC E2EE Sealed</span>
                  </div>
                  <h3 class="t-headline-lg t-bold">Sprint Planning &amp; Architecture Sync with Arc Company</h3>
                  <p class="t-body-sm t-muted row">${icon('schedule', 'mi mi--xxs t-primary')} Today, 02:00 PM – 04:00 PM EST (2 hours scheduled)</p>
                  <div class="muted-box stack stack--sm">
                    <p class="row t-label-sm t-bold t-primary">${icon('list_alt', 'mi mi--xxs')} Encrypted Session Agenda</p>
                    <p class="t-body-sm t-muted">1. SQLite WASM OPFS backing review • 2. WebRTC mesh node saturation boundaries • 3. Deterministic CRDT convergence verification on edge nodes.</p>
                  </div>
                  <div class="row row--wrap">
                    <span class="t-label-sm t-muted">Attending (7):</span>
                    <div class="avatar-stack">
                      ${['BS', 'EV', 'BA', 'AM']
                        .map(
                          (ini) =>
                            `<span class="avatar avatar--sm avatar--fallback" style="background:var(--inverse-surface);color:#fff;">${ini}</span>`,
                        )
                        .join('')}
                      <span class="avatar avatar--sm avatar--fallback" style="background:var(--primary-container);color:var(--on-primary-container);">+2</span>
                    </div>
                  </div>
                </div>

                <div class="active-session__launch">
                  <div class="stack" style="gap:6px;font-size:11px;font-family:var(--font-mono);">
                    <div class="row row--between"><span class="t-outline">Chamber State</span><span class="t-primary t-bold">Online • Ready</span></div>
                    <div class="row row--between"><span class="t-outline">Host Node</span><span class="t-semibold">node://arc-perr-01</span></div>
                    <div class="row row--between"><span class="t-outline">Bitrate</span><span class="t-semibold">Lossless AV1</span></div>
                  </div>
                  <div class="row" style="justify-content:center;padding-block:8px;">
                    <img src="./frontend/assets/images/meeting-logo.png" alt="Meeting" style="height:36px;width:auto;max-width:160px;object-fit:contain;" />
                  </div>
                  <button type="button" class="btn btn--primary btn--block" data-action="open-chamber">${icon('videocam', 'mi mi--sm')}<span>Join Chamber</span></button>
                  <div class="grid grid--2">
                    <button type="button" class="btn btn--sm btn--outline" data-action="copy-link">Copy Link</button>
                    <button type="button" class="btn btn--sm btn--outline" data-action="test-av">Test AV</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="stack">
              <div class="row row--between row--wrap">
                <div>
                  <h2 class="t-headline-md t-bold">Past Meetings &amp; Autonomous AI Recaps</h2>
                  <p class="t-label-sm t-muted">Full verbatim transcripts, on-device Whisper models, verified speaker separations.</p>
                </div>
                <div class="tabs">
                  ${['All Types', 'Arc Company', 'Internal']
                    .map(
                      (filter) => `
                      <button type="button" class="tab ${local.recapFilter === filter ? 'is-active' : ''}" data-action="recap-filter" data-filter="${filter}">${filter}</button>`,
                    )
                    .join('')}
                </div>
              </div>

              <div class="stack stack--sm">
                ${filteredRecaps
                  .map(
                    (recap) => `
                    <div class="card recap">
                      <div class="grow stack stack--sm">
                        <div class="row row--wrap t-label-sm">
                          <span class="t-primary t-bold">${escapeHtml(recap.timeRange)}</span>
                          <span class="t-outline">• ${escapeHtml(recap.summary)}</span>
                          <span class="t-outline">• ${escapeHtml(recap.duration)}</span>
                        </div>
                        <h3 class="t-headline-sm t-bold">${escapeHtml(recap.title)}</h3>
                        <div class="recap__synthesis t-body-sm">
                          <span class="t-bold">Manav.AI Synthesis:</span> ${escapeHtml(recap.aiSynthesis ?? '')}
                        </div>
                        <div class="row row--wrap">
                          ${recap.tags.map((tag) => `<span class="pill pill--neutral t-medium">${escapeHtml(tag)}</span>`).join('')}
                        </div>
                      </div>
                      <button type="button" class="btn btn--primary btn--sm" data-action="view-summary">View Summary →</button>
                    </div>`,
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <aside class="stack stack--lg">
            <div class="card card--lg stack">
              <div class="row row--between"><h2 class="t-headline-sm t-bold">Other Scheduled Sessions</h2><span class="t-label-sm t-primary t-semibold">View full calendar →</span></div>
              ${[
                { badge: 'Design Standup', title: 'Design System Standup & Token Review', time: 'Tomorrow, 09:30 AM – 10:00 AM (30m)', attendees: '4 attendees', source: 'Google Meet Synced' },
                { badge: 'Client Sign-off', title: 'Sullivan UX Review & Client Sign-off', time: 'Tomorrow, 11:00 AM – 12:00 PM (1h)', attendees: '6 attendees', source: 'Zoom E2EE Bridge' },
                { badge: 'Internal Core', title: 'Primor Token Biometrics Kickoff', time: 'Friday, 10:00 AM – 10:45 AM (45m)', attendees: '3 attendees', source: 'Local Vault Chamber' },
              ]
                .map(
                  (session) => `
                  <div class="session-mini">
                    <span class="pill pill--neutral t-primary t-semibold">${session.badge}</span>
                    <p class="t-label-md t-bold">${session.title}</p>
                    <p class="t-label-sm t-muted">${session.time}</p>
                    <div class="row row--between" style="font-size:11px;color:var(--outline);"><span>${session.attendees}</span><span>${session.source}</span></div>
                    <button type="button" class="btn btn--sm btn--outline btn--block" data-action="open-chamber" data-title="${session.title}">View Session Details</button>
                  </div>`,
                )
                .join('')}
            </div>

            <div class="card card--lg stack">
              <h3 class="t-headline-sm t-bold">Quick Meeting Tools</h3>
              <div class="muted-box stack stack--sm">
                <div class="row row--between t-label-sm"><span class="t-semibold">Local Storage Footprint</span><span class="t-code t-primary t-bold">2.1 GB / 10 GB</span></div>
                <p class="t-label-sm t-muted">128 encrypted recordings preserved on-device with zero telemetry egress.</p>
                <div class="progress progress--sm" style="background:var(--surface-container-lowest);"><div class="progress__bar" style="width:21%"></div></div>
              </div>
            </div>
          </aside>
        </div>
      </div>`;
  }

  function notesView(state) {
    return `
      <div class="stack stack--lg">
        <div class="section-head">
          <div class="stack stack--sm">
            <div class="row"><span class="eyebrow">Collaboration &amp; Sync Sessions</span><span class="dot dot--primary"></span></div>
            <div class="row row--wrap">
              <h1 class="t-display-lg t-bold">Meetings &amp; Collaborative Notes</h1>
              <span class="pill pill--success"><span class="dot dot--primary dot--sm"></span> 1 Session Starting Soon</span>
            </div>
          </div>
          <div class="row row--wrap">
            <span class="pill pill--white t-label-md">${icon('schedule', 'mi mi--xs t-muted')} UTC-4 (EDT)</span>
            <button type="button" class="btn btn--outline" data-action="sync-calendar">
              ${icon('sync', 'mi mi--xs t-primary')}<span>Sync Calendar</span><span class="badge">Google/Outlook</span>
            </button>
            <button type="button" class="btn btn--primary" data-action="schedule-meeting">${icon('add_circle', 'mi mi--sm')}<span>+ Schedule Meeting</span></button>
          </div>
        </div>

        <div class="meeting-hero">
          <div class="meeting-hero__glow"></div>
          <div class="meeting-hero__content">
            <div class="stack">
              <div class="row row--wrap">
                <span class="pill pill--primary t-bold t-uppercase"><span class="dot dot--primary dot--sm"></span> Upcoming in 12 Minutes</span>
                <span class="pill pill--neutral t-code">${icon('enhanced_encryption', 'mi mi--xxs t-primary')} vault-881: local peer</span>
                <span class="pill pill--neutral" style="color:var(--tertiary);">High Priority</span>
              </div>
              <h2 class="t-headline-lg t-bold">Sprint Planning &amp; Architecture Sync with Arc Company</h2>
              <div class="row row--wrap t-body-sm t-muted">
                <span class="t-medium" style="color:var(--on-surface);">02:00 PM – 04:00 PM (120 mins)</span>
                <span>•</span><span>Room: #arc-vault-881</span><span>•</span><span>Zero Cloud Retention (Local Mesh)</span>
              </div>
              <div class="row row--wrap">
                <span class="t-label-sm" style="color:var(--tertiary);">Pre-meeting Artifacts:</span>
                <button type="button" class="btn btn--sm btn--outline" data-action="preview-doc" data-name="Q2_Roadmap.pdf">
                  ${icon('picture_as_pdf', 'mi mi--xxs t-error')}<span class="t-code">Q2_Roadmap.pdf</span>
                </button>
                <button type="button" class="btn btn--sm btn--outline" data-action="preview-doc" data-name="Sprint_32_Backlog.md">
                  ${icon('markdown', 'mi mi--xxs t-primary')}<span class="t-code">Sprint_32_Backlog.md</span>
                </button>
              </div>
            </div>
            <button type="button" class="btn btn--primary glow-emerald-strong" data-action="open-chamber" style="padding:16px 24px;">
              ${icon('videocam', 'mi mi--lg')}
              <span style="text-align:left;">
                <span class="t-headline-sm t-bold" style="display:block;">Start Meeting</span>
                <span class="t-label-sm" style="display:block;font-weight:400;opacity:0.8;">Encrypted Call Chamber</span>
              </span>
            </button>
          </div>
        </div>

        <div class="meetings-notes-layout">
          <div class="stack stack--lg">
            <div class="card card--lg stack">
              <div class="row row--between">
                <div>
                  <h3 class="t-headline-sm t-bold">Today's Agenda</h3>
                  <p class="t-label-sm t-muted">Thursday, October 24 • ${state.meetings.length} Synced Events</p>
                </div>
                <span class="pill pill--neutral t-semibold">3h 45m scheduled</span>
              </div>
              <div class="stack">
                ${state.meetings
                  .map(
                    (meeting) => `
                    <div class="agenda-item ${meeting.status === 'live-soon' ? 'is-live' : ''}">
                      <div class="row row--between">
                        <h4 class="t-body-md t-bold t-truncate">${escapeHtml(meeting.title)}</h4>
                        <span class="pill ${meeting.status === 'live-soon' ? 'pill--primary' : 'pill--neutral'}" style="${meeting.status === 'done' ? 'color:var(--secondary);' : ''}">
                          ${meeting.status === 'live-soon' ? 'In 12m' : meeting.status === 'done' ? 'Done' : meeting.status === 'automated' ? 'Automated' : 'Upcoming'}
                        </span>
                      </div>
                      <p class="t-body-sm t-muted" style="margin-top:2px;">${escapeHtml(meeting.summary)}</p>
                      <div class="row row--between" style="margin-top:8px;">
                        <span class="t-code t-outline" style="font-size:11px;">${escapeHtml(meeting.timeRange)}</span>
                        ${meeting.status === 'live-soon' ? `<button type="button" class="btn btn--sm btn--primary" data-action="open-chamber" data-title="${escapeHtml(meeting.title)}">Quick Join</button>` : ''}
                      </div>
                    </div>`,
                  )
                  .join('')}
              </div>
            </div>

            <div class="card row row--between">
              <div class="row">
                <span class="metric__icon">${icon('graphic_eq', 'mi mi--sm')}</span>
                <div>
                  <div class="t-label-md t-semibold">Local Whisper Transcription</div>
                  <div class="t-label-sm t-muted">On-device neural inference • 0ms latency</div>
                </div>
              </div>
              <span class="pill pill--neutral t-primary t-code t-semibold">Active Ready</span>
            </div>
          </div>

          <div class="card card--xl stack stack--lg">
            <div class="row row--between row--wrap">
              <div>
                <div class="row">
                  <h3 class="t-headline-md t-bold">Live Meeting Notes &amp; Smart Summaries</h3>
                  <span class="pill pill--success">AI Synced</span>
                </div>
                <p class="t-body-sm t-muted" style="margin-top:2px;">Real-time collaborative pad with automated action capture</p>
              </div>
              <button type="button" class="btn btn--outline" data-action="push-actions">
                ${icon('arrow_forward', 'mi mi--xs t-primary')}<span>Push to Task Queue</span>
              </button>
            </div>

            <div class="stack stack--sm">
              <span class="t-headline-sm t-bold">Subject: Arc Company Q2 Deliverables &amp; Zero-Trust Bridge</span>
              <textarea class="textarea" rows="3" aria-label="Meeting notes" data-action="notes-input">${escapeHtml(local.notesContent)}</textarea>
            </div>

            <div class="muted-box stack stack--sm">
              <div class="row row--between">
                <span class="row t-primary t-label-sm t-semibold">${icon('graphic_eq', 'mi mi--xxs')}<span>Audio Transcription Preview (Live Stream)</span></span>
                <span class="t-code t-muted">02:04 PM • Stream active</span>
              </div>
              <div class="card" style="box-shadow:var(--shadow-sm);">
                <span class="t-body-sm t-semibold t-primary">Speaker 1 (Esther):</span>
                <span class="t-body-sm">“All local SQLite models are isolated with zero cloud leakage. If Arc Company initiates a cluster failover, the peer mesh will preserve state locally on the user desktop before committing to remote shards.”</span>
              </div>
            </div>

            <div class="stack" style="background:var(--surface-container);padding:16px;border-radius:var(--radius-lg);">
              <div class="row row--between">
                <span class="row t-headline-sm t-bold">${icon('auto_awesome', 'mi mi--sm t-primary')} AI Action Items Extracted</span>
                <span class="pill pill--white t-primary t-semibold">${state.meetingActions.length} detected</span>
              </div>
              <div class="stack stack--sm">
                ${state.meetingActions
                  .map(
                    (action) => `
                    <label class="action-item">
                      <input type="checkbox" class="checkbox" ${action.done ? 'checked' : ''} data-action="toggle-action" data-id="${action.id}" />
                      <span class="grow">
                        <span class="t-body-sm t-medium ${action.done ? 'is-done' : ''}" style="display:block;">${escapeHtml(action.text)}</span>
                        <span class="row" style="gap:8px;margin-top:4px;font-size:11px;color:var(--tertiary);">
                          <span class="badge">Assignee: ${escapeHtml(action.assignee)}</span>
                          <span>${escapeHtml(action.meta)}</span>
                          ${action.confidence ? `<span class="t-primary t-medium">Confidence: ${action.confidence}%</span>` : ''}
                        </span>
                      </span>
                    </label>`,
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function render(state) {
    latestState = state;
    if (state.meetingSubView !== 'chamber') stopTimer();

    const switcher = `
      <div class="row row--between row--wrap">
        <div class="tabs">
          ${[
            { id: 'notes', label: 'Notes & Agenda', icon: 'edit_note' },
            { id: 'vault', label: 'Meetings & AI Session Vault', icon: 'video_library' },
            { id: 'chamber', label: 'Live Call Chamber', icon: 'videocam' },
          ]
            .map(
              (tab) => `
              <button type="button" class="tab ${state.meetingSubView === tab.id ? 'is-active' : ''}" data-action="set-subview" data-view="${tab.id}">
                ${icon(tab.icon, 'mi mi--xs')}<span>${tab.label}</span>
              </button>`,
            )
            .join('')}
        </div>
        <img src="./frontend/assets/images/logo-mark.png" alt="Meeting" class="meetings-switcher-logo" />
      </div>`;

    if (state.meetingSubView === 'chamber') {
      return chamber(state);
    }

    return `
      <div class="page page--tight meetings-page">
        ${switcher}
        ${state.meetingSubView === 'vault' ? vaultView(state) : notesView(state)}
      </div>`;
  }

  return {
    render,
    actions: actionsMap,
    destroy() {
      stopTimer();
    },
  };
}
