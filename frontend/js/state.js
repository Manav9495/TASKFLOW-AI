/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * Central application store. Replaces src/context/WorkspaceContext.tsx.
 * Plain object + subscriber set; actions mirror the React context API 1:1.
 */
import { loadStored, saveStored } from './storage.js';
import {
  INITIAL_AI_MESSAGES,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_DOCUMENTS,
  INITIAL_IAM_NODES,
  INITIAL_INBOX,
  INITIAL_MEETINGS,
  INITIAL_MEETING_ACTIONS,
  INITIAL_PROJECTS,
  INITIAL_SETTINGS,
  INITIAL_TASKS,
} from './data.js';
import { uid } from './utils.js';

export const state = {
  // Navigation (the demo always opens on the login page)
  activePage: 'login',
  meetingSubView: 'notes',
  activeMeetingTitle: 'Sprint Planning & Architecture Sync with Arc Company',
  profileRole: 'ceo',

  // Domain (persisted slices initialised from localStorage exactly like React)
  projects: loadStored('projects', INITIAL_PROJECTS),
  tasks: loadStored('tasks', INITIAL_TASKS),
  inboxMessages: loadStored('inbox', INITIAL_INBOX),
  meetings: loadStored('meetings', INITIAL_MEETINGS),
  meetingActions: loadStored('meetingActions', INITIAL_MEETING_ACTIONS),
  calendarEvents: loadStored('calendarEvents', INITIAL_CALENDAR_EVENTS),
  focusWindowsLocked: false,
  documents: loadStored('documents', INITIAL_DOCUMENTS),
  aiMessages: INITIAL_AI_MESSAGES,
  settings: loadStored('settings', INITIAL_SETTINGS),
  iamNodes: INITIAL_IAM_NODES,

  // Demo session (no real authentication - this is a front-end demo)
  session: loadStored('session', null),

  // Modals
  privacyModalOpen: false,
  commandPaletteOpen: false,
  quickCreateOpen: false,
  quickCreateTab: 'task',
  previewDoc: null,
  screenShareOpen: false,
  activeScreenName: 'Entire Screen 1 — Studio Display',

  // Toasts
  toasts: [],
};

const listeners = new Set();

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  for (const listener of [...listeners]) listener(state);
}

function commit(patch, persistKeys = []) {
  Object.assign(state, patch);
  for (const key of persistKeys) saveStored(key, state[key]);
  notify();
}

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function syncHash(page) {
  const target = `#/${page}`;
  if (window.location.hash !== target) window.history.pushState(null, '', target);
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const actions = {
  navigate(page) {
    syncHash(page);
    commit({ activePage: page });
    scrollTop();
  },

  /** Called by the hashchange listener - never writes history. */
  applyRoute(page) {
    if (page === state.activePage) return;
    commit({ activePage: page });
    scrollTop();
  },

  setMeetingSubView(view) {
    commit({ meetingSubView: view });
  },

  openMeetingChamber(title) {
    const patch = { activePage: 'meetings', meetingSubView: 'chamber' };
    if (title) patch.activeMeetingTitle = title;
    syncHash('meetings');
    commit(patch);
    scrollTop();
  },

  setProfileRole(role) {
    commit({ profileRole: role });
  },

  /* ---------------------------------------------------------------- */
  /* Demo session (no real authentication)                             */
  /* ---------------------------------------------------------------- */

  signInDemo({ company = 'Taskflow AI Demo' } = {}) {
    const session = {
      email: 'contact@manavportfolio.in',
      name: 'Manav Portfolio',
      company,
      role: 'ceo',
    };
    syncHash('dashboard');
    commit({ session, profileRole: 'ceo', activePage: 'dashboard' }, ['session']);
    scrollTop();
  },

  signOutDemo() {
    syncHash('login');
    commit({ session: null, activePage: 'login' }, ['session']);
    scrollTop();
  },

  /* ---------------------------------------------------------------- */
  /* Modals                                                            */
  /* ---------------------------------------------------------------- */

  setPrivacyModalOpen(open) {
    commit({ privacyModalOpen: open });
  },
  setCommandPaletteOpen(open) {
    commit({ commandPaletteOpen: open });
  },
  openQuickCreate(tab = 'task') {
    commit({ quickCreateTab: tab, quickCreateOpen: true });
  },
  setQuickCreateOpen(open) {
    commit({ quickCreateOpen: open });
  },
  setPreviewDoc(doc) {
    commit({ previewDoc: doc });
  },
  setScreenShareOpen(open) {
    commit({ screenShareOpen: open });
  },
  setActiveScreenName(name) {
    commit({ activeScreenName: name });
  },

  /* ---------------------------------------------------------------- */
  /* Projects & tasks                                                  */
  /* ---------------------------------------------------------------- */

  addProject(proj) {
    const newItem = { ...proj, id: `proj-${Date.now()}` };
    commit({ projects: [newItem, ...state.projects] }, ['projects']);
    actions.notify(`Created local project "${proj.name}" in encrypted vault.`);
  },

  addTask(task) {
    const newTask = { ...task, id: `task-${Date.now()}` };
    commit({ tasks: [newTask, ...state.tasks] }, ['tasks']);
    actions.notify(`Added task "${task.title}" to local sync queue.`);
  },

  toggleTaskComplete(taskId) {
    const tasks = state.tasks.map((task) => {
      if (task.id !== taskId) return task;
      const nextStatus = task.status === 'Completed' ? 'In Progress' : 'Completed';
      return { ...task, status: nextStatus, timerActive: false };
    });
    commit({ tasks }, ['tasks']);
    actions.notify('Task status committed to local SQLite WAL.', 'info');
  },

  toggleTaskTimer(taskId) {
    const tasks = state.tasks.map((task) =>
      task.id === taskId ? { ...task, timerActive: !task.timerActive } : task,
    );
    commit({ tasks }, ['tasks']);
  },

  batchCompleteDueToday() {
    const tasks = state.tasks.map((task) =>
      task.status === 'Due Today' ? { ...task, status: 'Completed' } : task,
    );
    commit({ tasks }, ['tasks']);
    actions.notify('Completed all Due Today tasks locally.');
  },

  /* ---------------------------------------------------------------- */
  /* Inbox                                                             */
  /* ---------------------------------------------------------------- */

  markMessageRead(id) {
    const inboxMessages = state.inboxMessages.map((message) =>
      message.id === id ? { ...message, unread: false } : message,
    );
    commit({ inboxMessages }, ['inbox']);
  },

  markAllInboxRead() {
    const inboxMessages = state.inboxMessages.map((message) => ({
      ...message,
      unread: false,
    }));
    commit({ inboxMessages }, ['inbox']);
    actions.notify('All inbox dispatches marked as read.');
  },

  sendInboxReply(id, text) {
    if (!text.trim()) return;
    const inboxMessages = state.inboxMessages.map((message) =>
      message.id === id
        ? {
            ...message,
            unread: false,
            replies: [
              ...message.replies,
              { author: 'Manav A.', text: text.trim(), time: 'Just now (E2EE)' },
            ],
          }
        : message,
    );
    commit({ inboxMessages }, ['inbox']);
    actions.notify('Encrypted reply dispatched over local peer mesh.');
  },

  approveAndMergePR(id) {
    const inboxMessages = state.inboxMessages.map((message) =>
      message.id === id
        ? {
            ...message,
            unread: false,
            actionRequired: false,
            badgeText: 'Approved & Merged',
            badgeTone: 'success',
            replies: [
              ...message.replies,
              {
                author: 'Manav A.',
                text: 'Signed approval hash attached. Fast-forward merged to main.',
                time: 'Just now',
              },
            ],
          }
        : message,
    );
    commit({ inboxMessages }, ['inbox']);
    actions.notify('One-click approval hash verified & PR merged.');
  },

  /* ---------------------------------------------------------------- */
  /* Meetings                                                          */
  /* ---------------------------------------------------------------- */

  toggleMeetingAction(id) {
    const meetingActions = state.meetingActions.map((action) =>
      action.id === id ? { ...action, done: !action.done } : action,
    );
    commit({ meetingActions }, ['meetingActions']);
  },

  addMeetingAction(text, assignee = 'Manav A.') {
    if (!text.trim()) return;
    const meetingActions = [
      ...state.meetingActions,
      {
        id: `ma-${Date.now()}`,
        text: text.trim(),
        assignee,
        meta: 'Extracted locally',
        confidence: 96,
        done: false,
      },
    ];
    commit({ meetingActions }, ['meetingActions']);
    actions.notify('Action item captured in meeting pad.');
  },

  pushMeetingActionsToTasks() {
    const pending = state.meetingActions.filter((action) => !action.done);
    if (pending.length === 0) {
      actions.notify('All extracted action items are already completed.', 'info');
      return;
    }
    const created = pending.map((action, index) => ({
      id: `task-ma-${Date.now()}-${index}`,
      title: action.text,
      assignee: action.assignee,
      assigneeInitials: action.assignee
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2),
      project: 'Arc Company',
      dueDate: 'Thu, 17:00',
      priority: 'High',
      status: 'Due Today',
      tags: ['#meeting-sync', '#ai-extracted'],
    }));
    commit({ tasks: [...created, ...state.tasks] }, ['tasks']);
    actions.notify(`Pushed ${created.length} action items to My Tasks queue.`);
  },

  /* ---------------------------------------------------------------- */
  /* Calendar                                                          */
  /* ---------------------------------------------------------------- */

  addCalendarEvent(event) {
    const calendarEvents = [...state.calendarEvents, { ...event, id: `cal-${Date.now()}` }];
    commit({ calendarEvents }, ['calendarEvents']);
    actions.notify(`Scheduled "${event.title}" in local vault calendar.`);
  },

  lockFocusWindows() {
    if (state.focusWindowsLocked) {
      actions.notify('Focus windows are already shielded.', 'info');
      return;
    }
    const calendarEvents = [
      ...state.calendarEvents,
      {
        id: `cal-focus-am-${Date.now()}`,
        title: 'Shielded Deep Work Window',
        subtitle: 'Manav.AI Auto-Locked',
        day: 'Wed',
        dayNum: 23,
        startHour: 10,
        durationHours: 2,
        source: 'ai-buffer',
        variant: 'focus',
        badge: 'Locked Focus',
      },
    ];
    commit({ focusWindowsLocked: true, calendarEvents }, ['calendarEvents']);
    actions.notify('Locked 2 uninterrupted focus windows (10–12 PM & 3–5 PM).');
  },

  /* ---------------------------------------------------------------- */
  /* Documents                                                         */
  /* ---------------------------------------------------------------- */

  addDocument(doc) {
    const documents = [{ ...doc, id: `doc-${Date.now()}` }, ...state.documents];
    commit({ documents }, ['documents']);
    actions.notify(`Encrypted & indexed "${doc.name}" locally.`);
  },

  removeDocument(id) {
    const documents = state.documents.filter((document) => document.id !== id);
    commit({ documents }, ['documents']);
    actions.notify('Removed document from active RAG index.', 'info');
  },

  /* ---------------------------------------------------------------- */
  /* Manav.AI                                                          */
  /* ---------------------------------------------------------------- */

  sendAiPrompt(prompt) {
    const clean = prompt.trim();
    if (!clean) return;
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const userMsg = {
      id: `ai-u-${Date.now()}`,
      role: 'user',
      sender: 'Manav A.',
      timestamp: now,
      text: clean,
    };

    const pendingCount = state.tasks.filter((task) => task.status !== 'Completed').length;
    const completedCount = state.tasks.filter((task) => task.status === 'Completed').length;
    const lower = clean.toLowerCase();

    let replyText = `Analyzed your local vault (${state.projects.length} active projects, ${pendingCount} pending tasks, ${completedCount} completed) completely on-device with zero outbound telemetry. `;
    if (lower.includes('standup') || lower.includes('report') || lower.includes('task')) {
      replyText += `Top priority right now is "${state.tasks[0]?.title ?? 'Design system sync'}" followed by the Arc Company Sprint Planning chamber at 02:00 PM.`;
    } else if (lower.includes('primor') || lower.includes('efficiency') || lower.includes('velocity')) {
      replyText +=
        'Primor Project is at 72% completion (88.4% sprint velocity, +12% vs last cycle). Moving SQLite VFS calls to dedicated worker threads removes the last write-lock bottleneck.';
    } else if (lower.includes('team') || lower.includes('member')) {
      replyText +=
        '8 synced team members across Primor, Sullivan Mobile, and Trustworth Financial. Brandie S. has PR #1,842 ready for final enclave hash review.';
    } else {
      replyText +=
        'All indexed context documents (Product_Brief.txt, Q2_Roadmap.pdf, Architecture_Overview.md) verify clean ChaCha20-Poly1305 WAL persistence.';
    }

    const botMsg = {
      id: `ai-b-${Date.now() + 1}`,
      role: 'assistant',
      sender: 'Manav.AI',
      timestamp: now,
      model: 'Taskflow-Local-70B',
      metrics: '18ms • 194 tokens',
      text: replyText,
    };

    commit({ aiMessages: [...state.aiMessages, userMsg, botMsg] });
  },

  clearAiContext() {
    commit({ aiMessages: [INITIAL_AI_MESSAGES[0]] });
    actions.notify('Local inference context buffer cleared.', 'info');
  },

  deployAiAction(messageId, actionId) {
    const aiMessages = state.aiMessages.map((message) =>
      message.id === messageId && message.extractedActions
        ? {
            ...message,
            extractedActions: message.extractedActions.map((action) =>
              action.id === actionId ? { ...action, status: 'Deployed' } : action,
            ),
          }
        : message,
    );
    commit({ aiMessages });
    actions.notify('Action hook dispatched to local task runner.');
  },

  /* ---------------------------------------------------------------- */
  /* Settings & IAM                                                    */
  /* ---------------------------------------------------------------- */

  updateSettings(patch) {
    commit({ settings: { ...state.settings, ...patch } }, ['settings']);
  },

  toggleNodeRole(id) {
    const iamNodes = state.iamNodes.map((node) =>
      node.id === id
        ? {
            ...node,
            roleAuth: node.roleAuth.includes('Dept Lead') ? 'Staff Engineer' : 'Dept Lead (Eng)',
          }
        : node,
    );
    commit({ iamNodes });
    actions.notify('Updated peer node RBAC clearance locally.');
  },

  revokeNode(id) {
    commit({ iamNodes: state.iamNodes.filter((node) => node.id !== id) });
    actions.notify('Revoked hardware node key & closed WebRTC peer channel.', 'warning');
  },

  /* ---------------------------------------------------------------- */
  /* Toasts                                                           */
  /* ---------------------------------------------------------------- */

  notify(message, tone = 'success') {
    const id = uid('toast');
    const toasts = [...state.toasts.slice(-2), { id, message, tone }];
    commit({ toasts });
    window.setTimeout(() => actions.dismissToast(id), 3400);
  },

  dismissToast(id) {
    commit({ toasts: state.toasts.filter((toast) => toast.id !== id) });
  },
};
