/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** My Tasks - port of src/pages/MyTasksPage.tsx. */
import { actions } from '../state.js';
import { avatarHtml, escapeHtml, icon } from '../utils.js';

export function createTasksPage({ rerender }) {
  const local = { search: '', groupBy: 'Status', viewLayout: 'list' };
  let latestState = null;

  const filtered = (state) => {
    const query = local.search.trim().toLowerCase();
    if (!query) return state.tasks;
    return state.tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.project.toLowerCase().includes(query) ||
        task.assignee.toLowerCase().includes(query) ||
        task.tags.some((tag) => tag.toLowerCase().includes(query)),
    );
  };

  const grouped = (state) => {
    const map = new Map();
    for (const task of filtered(state)) {
      const key =
        local.groupBy === 'Status' ? task.status : local.groupBy === 'Priority' ? task.priority : task.project;
      const list = map.get(key) ?? [];
      list.push(task);
      map.set(key, list);
    }
    return [...map.entries()];
  };

  const actionsMap = {
    search: (el) => {
      local.search = el.value;
      rerender();
    },
    'cycle-group': () => {
      local.groupBy =
        local.groupBy === 'Status' ? 'Priority' : local.groupBy === 'Priority' ? 'Project' : 'Status';
      rerender();
    },
    'toggle-layout': () => {
      local.viewLayout = local.viewLayout === 'list' ? 'board' : 'list';
      rerender();
    },
    'batch-complete': () => actions.batchCompleteDueToday(),
    'add-task': () => actions.openQuickCreate('task'),
    'toggle-task': (el) => actions.toggleTaskComplete(el.dataset.id),
    'toggle-timer': (el) => actions.toggleTaskTimer(el.dataset.id),
    'preview-doc': (el) => {
      const found =
        latestState.documents.find((doc) => doc.name === el.dataset.name) ?? latestState.documents[0];
      if (found) actions.setPreviewDoc(found);
    },
  };

  const priorityPill = (priority) =>
    priority === 'Urgent'
      ? 'pill--danger'
      : priority === 'High'
        ? 'pill--success'
        : 'pill--neutral';

  function taskRow(task) {
    return `
      <div class="task-item">
        <div class="task-item__main">
          <input type="checkbox" class="checkbox" ${task.status === 'Completed' ? 'checked' : ''}
            data-action="toggle-task" data-id="${task.id}" aria-label="Mark ${escapeHtml(task.title)} complete" />
          <div class="grow">
            <p class="t-body-md t-semibold ${task.status === 'Completed' ? 'is-done' : ''}">${escapeHtml(task.title)}</p>
            <div class="row row--wrap" style="margin-top:4px;">
              <span class="pill pill--neutral">${escapeHtml(task.project)}</span>
              ${task.tags.map((tag) => `<span class="t-code t-outline">${escapeHtml(tag)}</span>`).join('')}
              ${task.aiNote ? `<span class="task-item__ai t-label-sm t-primary">• ${escapeHtml(task.aiNote)}</span>` : ''}
            </div>
          </div>
        </div>
        <div class="task-item__side">
          ${
            task.attachment
              ? `<button type="button" class="btn btn--sm" data-action="preview-doc" data-name="${escapeHtml(task.attachment)}">
                  ${icon('description', 'mi mi--xxs')}<span>${escapeHtml(task.attachment)}</span>
                </button>`
              : ''
          }
          <button type="button" class="timer-pill ${task.timerActive ? 'is-active' : ''}" data-action="toggle-timer" data-id="${task.id}">
            ${icon(task.timerActive ? 'pause' : 'play_arrow', 'mi mi--xxs')}<span>${task.focusMinutes ?? 30}m</span>
          </button>
          <span class="pill ${priorityPill(task.priority)}">${task.priority}</span>
          <span class="t-code t-muted" style="white-space:nowrap;">${escapeHtml(task.dueDate)}</span>
          ${avatarHtml({ src: task.assigneeAvatar, alt: task.assignee, initials: task.assigneeInitials, className: 'avatar avatar--sm' })}
        </div>
      </div>`;
  }

  function boardCard(task) {
    return `
      <div class="kanban-card">
        <div class="row row--between row--start">
          <span class="pill pill--neutral">${escapeHtml(task.project)}</span>
          <input type="checkbox" class="checkbox" ${task.status === 'Completed' ? 'checked' : ''}
            data-action="toggle-task" data-id="${task.id}" aria-label="Toggle ${escapeHtml(task.title)}" />
        </div>
        <p class="t-body-sm t-semibold" style="margin-top:8px;">${escapeHtml(task.title)}</p>
        <div class="row row--between" style="margin-top:10px;">
          <span class="row" style="gap:6px;">
            ${avatarHtml({ src: task.assigneeAvatar, alt: task.assignee, initials: task.assigneeInitials, className: 'avatar avatar--xs' })}
            <span class="t-label-sm t-muted">${escapeHtml(task.assignee)}</span>
          </span>
          <span class="t-code t-outline" style="font-size:11px;">${escapeHtml(task.dueDate)}</span>
        </div>
      </div>`;
  }

  function render(state) {
    latestState = state;
    const dueTodayCount = state.tasks.filter((task) => task.status === 'Due Today').length;
    const inProgressCount = state.tasks.filter((task) => task.status === 'In Progress').length;
    const reviewCount = state.tasks.filter((task) => task.status === 'Review Queue').length;
    const completedCount = state.tasks.filter((task) => task.status === 'Completed').length;

    return `
      <div class="page tasks-page">
        <div class="section-head">
          <div class="stack stack--sm">
            <div class="row row--wrap">
              <span class="eyebrow" style="background:var(--surface-container);padding:2px 10px;border-radius:var(--radius-full);">Personal Workspace &amp; Assigned Queue</span>
              <span class="dot dot--outline dot--sm"></span>
              <span class="t-label-sm" style="color:var(--tertiary);">Session synced: 2m ago</span>
            </div>
            <div class="row row--wrap">
              <h1 class="section-head__title">My Tasks &amp; Action Items</h1>
              <span class="pill pill--neutral t-semibold">${state.tasks.length - completedCount + 41} Pending Items</span>
              <span class="pill pill--white t-primary t-semibold">${icon('auto_awesome', 'mi mi--xs material-symbols-filled')} Prioritized by AI</span>
            </div>
          </div>

          <div class="row row--wrap">
            <div class="input-group" style="background:var(--surface-container-lowest);box-shadow:var(--shadow-sm);">
              ${icon('search', 'mi mi--sm t-outline')}
              <input id="task-search" type="text" aria-label="Filter tasks or tags" data-action="search" value="${escapeHtml(local.search)}" placeholder="Filter tasks or #tags..." />
              <kbd class="kbd">⌘F</kbd>
            </div>
            <button type="button" class="btn btn--outline" data-action="cycle-group">
              ${icon('tune', 'mi mi--xs')}<span>Group: ${local.groupBy}</span>${icon('expand_more', 'mi mi--xs t-outline')}
            </button>
            <button type="button" class="btn btn--outline" data-action="toggle-layout">
              ${icon(local.viewLayout === 'list' ? 'view_kanban' : 'view_list', 'mi mi--xs t-primary')}
              <span>${local.viewLayout === 'list' ? 'Board' : 'List'}</span>
            </button>
            <button type="button" class="btn btn--outline" data-action="batch-complete">
              ${icon('done_all', 'mi mi--xs')}<span>Batch Complete</span>
            </button>
            <button type="button" class="btn btn--primary" data-action="add-task">
              ${icon('add', 'mi mi--sm')}<span>Add Task</span>
            </button>
          </div>
        </div>

        <div class="grid grid--4">
          <div class="metric">
            <div class="metric__top"><span>Due Today</span>
              <span class="pill pill--danger">${icon('warning', 'mi mi--xxs')} Urgent</span>
            </div>
            <div class="row" style="align-items:baseline;"><span class="metric__value">${dueTodayCount + 4}</span><span class="t-label-sm t-muted">tasks flagged</span></div>
            <div class="row row--between t-body-sm t-muted"><span>3 Critical deadlines</span><span class="t-code t-primary">Before 17:00</span></div>
            <div class="progress progress--sm"><div class="progress__bar progress__bar--error" style="width:70%"></div></div>
          </div>
          <div class="metric">
            <div class="metric__top"><span>In Progress</span>
              <span class="pill pill--neutral t-primary t-semibold"><span class="dot dot--primary"></span>Live Focus</span>
            </div>
            <div class="row" style="align-items:baseline;"><span class="metric__value">${inProgressCount + 14}</span><span class="t-label-sm t-muted">active flow</span></div>
            <div class="row row--between t-body-sm t-muted"><span>5 with focus timers</span><span class="t-code">32 hrs alloc</span></div>
            <div class="progress progress--sm"><div class="progress__bar progress__bar--container" style="width:52%"></div></div>
          </div>
          <div class="metric">
            <div class="metric__top"><span>Review Queue</span>
              <span class="pill pill--neutral">${icon('history_edu', 'mi mi--xxs')} Verification</span>
            </div>
            <div class="row" style="align-items:baseline;"><span class="metric__value">${reviewCount + 7}</span><span class="t-label-sm t-muted">awaiting audit</span></div>
            <div class="row row--between t-body-sm t-muted"><span>4 Client documents</span><span class="t-code">~2h turnaround</span></div>
            <div class="progress progress--sm"><div class="progress__bar" style="width:35%;background:var(--tertiary-container)"></div></div>
          </div>
          <div class="metric">
            <div class="metric__top"><span>Completed This Week</span>
              <span class="pill pill--neutral t-primary t-bold">${icon('trending_up', 'mi mi--xxs')}+18%</span>
            </div>
            <div class="row" style="align-items:baseline;"><span class="metric__value t-primary">${completedCount + 23}</span><span class="t-label-sm t-muted">tasks closed</span></div>
            <div class="row row--between t-body-sm t-muted"><span>Zero overdue carry</span><span class="t-code t-primary">Local WAL</span></div>
            <div class="progress progress--sm"><div class="progress__bar" style="width:86%"></div></div>
          </div>
        </div>

        ${
          local.viewLayout === 'list'
            ? `<div class="stack">
                ${grouped(state)
                  .map(
                    ([groupTitle, items]) => `
                    <section class="card card--lg">
                      <div class="row" style="padding-bottom:4px;">
                        <span class="dot dot--container" style="width:10px;height:10px;"></span>
                        <h2 class="t-headline-sm t-bold">${escapeHtml(groupTitle)}</h2>
                        <span class="pill pill--neutral t-code">${items.length}</span>
                      </div>
                      <div class="task-list">
                        ${items.map(taskRow).join('')}
                      </div>
                    </section>`,
                  )
                  .join('')}
              </div>`
            : `<div class="kanban">
                ${['Due Today', 'In Progress', 'Review Queue', 'Completed']
                  .map((column) => {
                    const columnTasks = filtered(state).filter((task) => task.status === column);
                    return `
                      <div class="kanban__col">
                        <div class="row row--between" style="padding-inline:4px;">
                          <h2 class="t-headline-sm t-bold">${column}</h2>
                          <span class="pill pill--white t-code t-bold">${columnTasks.length}</span>
                        </div>
                        <div class="stack stack--sm">
                          ${columnTasks.map(boardCard).join('')}
                        </div>
                      </div>`;
                  })
                  .join('')}
              </div>`
        }
      </div>`;
  }

  return { render, actions: actionsMap };
}
