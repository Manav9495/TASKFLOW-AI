/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Quick create dialog - port of QuickCreateModal.tsx. */
import { actions, state } from '../state.js';
import { bindDialogEvents, bindLightDismiss, syncDialog } from '../components/dialog.js';
import { captureFocus, escapeHtml, icon, restoreFocus } from '../utils.js';

export function createQuickCreateModal(dialog) {
  let tab = 'task';
  let isOpen = false;
  const fields = {
    title: '',
    projectName: 'Primor Project',
    assignee: 'Manav A.',
    dueDate: 'Today, 17:00',
    priority: 'High',
    description: '',
  };

  const resetAndClose = () => {
    fields.title = '';
    fields.description = '';
    actions.setQuickCreateOpen(false);
  };

  const submit = () => {
    const cleanTitle = fields.title.trim();
    if (!cleanTitle) return;
    if (tab === 'task') {
      actions.addTask({
        title: cleanTitle,
        assignee: fields.assignee,
        assigneeInitials: fields.assignee
          .split(' ')
          .map((part) => part[0])
          .join('')
          .slice(0, 2),
        project: fields.projectName,
        dueDate: fields.dueDate,
        priority: fields.priority,
        status: fields.priority === 'Urgent' ? 'Due Today' : 'In Progress',
        tags: ['#local-vault'],
      });
    } else if (tab === 'project') {
      actions.addProject({
        name: cleanTitle,
        description:
          fields.description.trim() ||
          'Local-first encrypted workspace stream synced over WebRTC mesh.',
        status: 'Active Sprint',
        priority: fields.priority === 'Urgent' ? 'High Priority' : 'Normal',
        tags: ['Local-first', 'Encrypted'],
        progress: 12,
        tasksDueSoon: 3,
        dueDate: fields.dueDate,
        startWeek: 2,
        durationWeeks: 4,
        team: [{ name: fields.assignee, initials: fields.assignee.slice(0, 2).toUpperCase() }],
      });
      resetAndClose();
      actions.navigate('projects');
      return;
    } else {
      actions.addCalendarEvent({
        title: cleanTitle,
        subtitle: fields.description.trim() || 'Encrypted WebRTC Chamber',
        day: 'Thu',
        dayNum: 24,
        startHour: 15,
        durationHours: 1,
        source: 'client',
        variant: 'dark-meeting',
        badge: `#room-${Math.floor(100 + Math.random() * 900)}`,
        tag: 'E2EE Active',
      });
      actions.notify(`Scheduled chamber "${cleanTitle}" on Thu 24.`);
    }
    resetAndClose();
  };

  bindDialogEvents(dialog, {
    close: resetAndClose,
    cancel: resetAndClose,
    'set-tab': (el) => {
      tab = el.dataset.tab;
      renderPreservingFocus();
    },
    field: (el) => {
      fields[el.dataset.field] = el.value;
    },
    submit: (el, event) => {
      event.preventDefault();
      submit();
    },
  });
  bindLightDismiss(dialog, resetAndClose);
  dialog.addEventListener('close', () => {
    if (isOpen) resetAndClose();
  });

  const titleLabel = () =>
    tab === 'task' ? 'Task Title' : tab === 'project' ? 'Project Name' : 'Meeting Subject';
  const titlePlaceholder = () =>
    tab === 'task'
      ? 'e.g. Audit enclave memory registers...'
      : tab === 'project'
        ? 'e.g. Zero-Knowledge Sync Engine'
        : 'e.g. Architecture Review with Arc Co.';

  function render() {
    dialog.innerHTML = `
      <div class="dialog-card dialog-card--padded quick-create">
        <div class="dialog-head">
          <div class="row">
            <span class="qc-icon">${icon('add_circle', 'mi mi--md')}</span>
            <div>
              <h1 id="quick-create-title" class="t-headline-sm t-bold">Create in Local Vault</h1>
              <p class="t-label-sm t-muted">AES-256 SQLite WAL persistence</p>
            </div>
          </div>
          <button type="button" class="btn btn--icon" data-action="close" aria-label="Close create dialog">
            ${icon('close', 'mi mi--sm')}
          </button>
        </div>

        <div class="qc-tabs">
          ${['task', 'project', 'meeting']
            .map(
              (item) => `
              <button type="button" class="qc-tab ${tab === item ? 'is-active' : ''}" data-action="set-tab" data-tab="${item}">
                ${item}
              </button>`,
            )
            .join('')}
        </div>

        <form class="stack" data-action="submit" novalidate>
          <div class="field">
            <label class="field__label" for="qc-title">${titleLabel()}</label>
            <input id="qc-title" class="input" type="text" required data-action="field" data-field="title"
              value="${escapeHtml(fields.title)}" placeholder="${titlePlaceholder()}" />
          </div>

          <div class="grid grid--2">
            <div class="field">
              <label class="field__label" for="qc-project">${tab === 'project' ? 'Lead Owner' : 'Workspace / Project'}</label>
              <select id="qc-project" class="select" data-action="field" data-field="${tab === 'project' ? 'assignee' : 'projectName'}">
                ${
                  tab === 'project'
                    ? ['Manav A.', 'Brandie S.', 'Esther V.', 'Bessie T.']
                        .map(
                          (name) =>
                            `<option ${fields.assignee === name ? 'selected' : ''}>${name}</option>`,
                        )
                        .join('')
                    : ['Primor Project', 'Sullivan Mobile', 'Trustworth Financial', 'Alexa AI Voice Core', 'Arc Company']
                        .map(
                          (name) =>
                            `<option ${fields.projectName === name ? 'selected' : ''}>${name}</option>`,
                        )
                        .join('')
                }
              </select>
            </div>
            <div class="field">
              <label class="field__label" for="qc-due">${tab === 'meeting' ? 'Time Window' : 'Due Date'}</label>
              <input id="qc-due" class="input" type="text" data-action="field" data-field="dueDate"
                value="${escapeHtml(fields.dueDate)}" />
            </div>
          </div>

          ${
            tab === 'task'
              ? `<div class="grid grid--2">
                  <div class="field">
                    <label class="field__label" for="qc-assignee">Assignee</label>
                    <select id="qc-assignee" class="select" data-action="field" data-field="assignee">
                      ${['Manav A.', 'Brandie S.', 'Esther V.', 'Bessie T.', 'Alex M.']
                        .map(
                          (name) =>
                            `<option ${fields.assignee === name ? 'selected' : ''}>${name}</option>`,
                        )
                        .join('')}
                    </select>
                  </div>
                  <div class="field">
                    <label class="field__label" for="qc-priority">Priority</label>
                    <select id="qc-priority" class="select" data-action="field" data-field="priority">
                      ${['Urgent', 'High', 'Normal']
                        .map(
                          (priority) =>
                            `<option ${fields.priority === priority ? 'selected' : ''}>${priority}</option>`,
                        )
                        .join('')}
                    </select>
                  </div>
                </div>`
              : `<div class="field">
                  <label class="field__label" for="qc-desc">Summary / Notes</label>
                  <textarea id="qc-desc" class="textarea" rows="2" data-action="field" data-field="description"
                    placeholder="Optional encrypted summary...">${escapeHtml(fields.description)}</textarea>
                </div>`
          }

          <div class="row" style="justify-content: flex-end; padding-top: var(--space-2);">
            <button type="button" class="btn" data-action="cancel">Cancel</button>
            <button type="submit" class="btn btn--primary">Save to Local Vault</button>
          </div>
        </form>
      </div>`;
  }

  function renderPreservingFocus() {
    const focus = captureFocus();
    render();
    restoreFocus(focus);
  }

  return {
    update(current) {
      const open = current.quickCreateOpen;
      if (open && !isOpen) {
        tab = current.quickCreateTab;
        render();
        syncDialog(dialog, true);
        document.getElementById('qc-title')?.focus();
      } else if (!open && isOpen) {
        syncDialog(dialog, false);
      }
      isOpen = open;
    },
  };
}
