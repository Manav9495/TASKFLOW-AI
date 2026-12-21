/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Workspace command palette - port of CommandPaletteModal.tsx. */
import { actions, state } from '../state.js';
import { bindDialogEvents, bindLightDismiss, syncDialog } from '../components/dialog.js';
import { captureFocus, escapeHtml, icon, restoreFocus } from '../utils.js';

export function createCommandPalette(dialog) {
  let query = '';
  let isOpen = false;
  let previousOverflow = '';

  const close = () => {
    actions.setCommandPaletteOpen(false);
  };

  bindDialogEvents(dialog, {
    close: close,
    'command-input': (el) => {
      query = el.value;
      renderPreservingFocus();
    },
    'quick-task': () => {
      close();
      actions.openQuickCreate('task');
    },
    'join-meeting': () => {
      close();
      actions.openMeetingChamber();
    },
    'ask-ai': () => {
      close();
      actions.navigate('ai-assistant');
    },
    'go-page': (el) => {
      close();
      actions.navigate(el.dataset.page);
    },
    'go-project': () => {
      close();
      actions.navigate('projects');
    },
    'go-task': () => {
      close();
      actions.navigate('my-tasks');
    },
    'preview-doc': (el) => {
      const doc = state.documents.find((item) => item.id === el.dataset.id);
      close();
      if (doc) actions.setPreviewDoc(doc);
    },
  });
  bindLightDismiss(dialog, close);
  dialog.addEventListener('close', () => {
    if (isOpen) close();
  });

  function results() {
    const q = query.trim().toLowerCase();
    const pages = [
      { id: 'dashboard', label: 'Dashboard Overview', icon: 'dashboard', meta: 'Workspace' },
      { id: 'projects', label: 'Active Projects & Workspaces', icon: 'folder_copy', meta: 'Page' },
      { id: 'my-tasks', label: 'My Tasks & Action Items', icon: 'checklist', meta: 'Page' },
      { id: 'inbox', label: 'Inbox & Triage Queue', icon: 'inbox', meta: 'Page' },
      { id: 'meetings', label: 'Meetings & Collaborative Notes', icon: 'videocam', meta: 'Page' },
      { id: 'calendar', label: 'Workspace Calendar & Focus Planner', icon: 'calendar_month', meta: 'Page' },
      { id: 'documents', label: 'Documents Vault', icon: 'description', meta: 'Page' },
      { id: 'ai-assistant', label: 'Manav.AI Companion', icon: 'auto_awesome', meta: 'On-Device AI' },
      { id: 'settings', label: 'System & Workspace Settings', icon: 'settings', meta: 'Vault Config' },
      { id: 'profile', label: 'Executive / Admin / Employee Profile', icon: 'badge', meta: 'IAM' },
    ].filter((page) => !q || page.label.toLowerCase().includes(q) || page.meta.toLowerCase().includes(q));

    const projects = state.projects.filter(
      (project) =>
        !q || project.name.toLowerCase().includes(q) || project.tags.some((tag) => tag.toLowerCase().includes(q)),
    );
    const tasks = state.tasks.filter(
      (task) =>
        !q ||
        task.title.toLowerCase().includes(q) ||
        task.project.toLowerCase().includes(q) ||
        task.assignee.toLowerCase().includes(q),
    );
    const docs = state.documents.filter(
      (doc) => !q || doc.name.toLowerCase().includes(q) || doc.project.toLowerCase().includes(q),
    );
    return { pages, projects, tasks, docs };
  }

  function group(title, body) {
    return `
      <div class="palette-group">
        <p class="palette-group__title">${title}</p>
        ${body}
      </div>`;
  }

  function render() {
    const { pages, projects, tasks, docs } = results();
    dialog.innerHTML = `
      <div class="dialog-card palette">
        <div class="palette__search">
          ${icon('search', 'mi mi--md t-primary')}
          <h1 id="command-palette-title" class="sr-only">Workspace Command Palette</h1>
          <input id="command-search" type="search" data-action="command-input" value="${escapeHtml(query)}"
            placeholder="Jump to workspace view, task, project, document, or action..."
            class="palette__input" autocomplete="off" />
          <button type="button" class="btn btn--sm" data-action="close" aria-label="Close search">ESC</button>
        </div>

        <div class="palette__body custom-scrollbar">
          ${group(
            'Quick Actions',
            `<div class="palette__quick">
              <button type="button" class="palette__quick-item" data-action="quick-task">${icon('add_task', 'mi mi--xs t-primary')}<span>New Task</span></button>
              <button type="button" class="palette__quick-item" data-action="join-meeting">${icon('videocam', 'mi mi--xs t-primary')}<span>Join Arc Meeting</span></button>
              <button type="button" class="palette__quick-item" data-action="ask-ai">${icon('auto_awesome', 'mi mi--xs t-primary')}<span>Ask Manav.AI</span></button>
            </div>`,
          )}
          ${
            pages.length
              ? group(
                  'Navigation',
                  `<div class="palette__list">${pages
                    .slice(0, 6)
                    .map(
                      (page) => `
                      <button type="button" class="palette__row" data-action="go-page" data-page="${page.id}">
                        <span class="row">${icon(page.icon, 'mi mi--sm t-primary')}<span class="t-label-md t-medium">${page.label}</span></span>
                        <span class="t-label-sm t-outline">${page.meta}</span>
                      </button>`,
                    )
                    .join('')}</div>`,
                )
              : ''
          }
          ${
            projects.length
              ? group(
                  'Projects',
                  `<div class="palette__list">${projects
                    .slice(0, 4)
                    .map(
                      (project) => `
                      <button type="button" class="palette__row" data-action="go-project">
                        <span class="t-label-md t-medium">${escapeHtml(project.name)}</span>
                        <span class="t-code t-primary t-semibold">${project.progress}% • ${escapeHtml(project.status)}</span>
                      </button>`,
                    )
                    .join('')}</div>`,
                )
              : ''
          }
          ${
            tasks.length
              ? group(
                  'Tasks',
                  `<div class="palette__list">${tasks
                    .slice(0, 4)
                    .map(
                      (task) => `
                      <button type="button" class="palette__row" data-action="go-task">
                        <span class="t-label-md t-truncate">${escapeHtml(task.title)}</span>
                        <span class="t-label-sm t-muted shrink-0">${escapeHtml(task.project)} • ${escapeHtml(task.dueDate)}</span>
                      </button>`,
                    )
                    .join('')}</div>`,
                )
              : ''
          }
          ${
            docs.length
              ? group(
                  'Encrypted Vault Documents',
                  `<div class="palette__list">${docs
                    .slice(0, 4)
                    .map(
                      (doc) => `
                      <button type="button" class="palette__row" data-action="preview-doc" data-id="${doc.id}">
                        <span class="t-code t-medium">${escapeHtml(doc.name)}</span>
                        <span class="t-label-sm t-outline">${escapeHtml(doc.size)} • ${escapeHtml(doc.syncStatus)}</span>
                      </button>`,
                    )
                    .join('')}</div>`,
                )
              : ''
          }
        </div>

        <div class="palette__foot">
          <span class="row">${icon('lock', 'mi mi--xs t-primary')}<span>Local-index search • 0 network requests</span></span>
          <span class="t-code">⌘K to toggle</span>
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
      const open = current.commandPaletteOpen;
      if (open && !isOpen) {
        query = '';
        render();
        syncDialog(dialog, true);
        document.getElementById('command-search')?.focus();
      } else if (!open && isOpen) {
        syncDialog(dialog, false);
      }
      isOpen = open;
      void previousOverflow;
    },
  };
}
