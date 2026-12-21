/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Dashboard - port of src/pages/DashboardPage.tsx. */
import { actions } from '../state.js';
import { AVATARS } from '../data.js';
import { avatarHtml, escapeHtml, icon } from '../utils.js';

const CHART_SERIES = {
  Today: [
    { month: 'Jan', totalPct: 48, completedPct: 55 },
    { month: 'Feb', totalPct: 60, completedPct: 50 },
    { month: 'Mar', totalPct: 88, completedPct: 72, active: true },
    { month: 'Apr', totalPct: 54, completedPct: 42 },
    { month: 'May', totalPct: 44, completedPct: 60 },
  ],
  'This Week': [
    { month: 'Jan', totalPct: 55, completedPct: 40 },
    { month: 'Feb', totalPct: 40, completedPct: 45 },
    { month: 'Mar', totalPct: 82, completedPct: 65, active: true },
    { month: 'Apr', totalPct: 62, completedPct: 35 },
    { month: 'May', totalPct: 32, completedPct: 50 },
  ],
  'This Month': [
    { month: 'Jan', totalPct: 68, completedPct: 52 },
    { month: 'Feb', totalPct: 54, completedPct: 58 },
    { month: 'Mar', totalPct: 92, completedPct: 74, active: true },
    { month: 'Apr', totalPct: 74, completedPct: 48 },
    { month: 'May', totalPct: 49, completedPct: 62 },
  ],
};

export function createDashboardPage({ rerender }) {
  const local = {
    period: 'This Week',
    periodOpen: false,
    aiQuery: '',
    aiMode: 'Reasoning',
    aiResponse: null,
    connectingMeeting: false,
  };
  let connectTimer = 0;
  let latestState = null;

  const openDocByName = (name, state) => {
    const found =
      state.documents.find((doc) => doc.name.toLowerCase() === name.toLowerCase()) ??
      state.documents[0];
    if (found) actions.setPreviewDoc(found);
  };

  const handleRunMiniAi = () => {
    const clean = local.aiQuery.trim();
    if (!clean) return;
    actions.sendAiPrompt(`[${local.aiMode}] ${clean}`);
    local.aiResponse = `Local inference (${local.aiMode}): Indexed ${latestState?.tasks.length ?? 0} live queue items & ${latestState?.projects.length ?? 0} encrypted streams. 0 outbound bytes.`;
    local.aiQuery = '';
    rerender();
  };

  const actionsMap = {
    'go-tasks': () => actions.navigate('my-tasks'),
    'go-projects': () => actions.navigate('projects'),
    'go-documents': () => actions.navigate('documents'),
    'go-ai': () => actions.navigate('ai-assistant'),
    'go-meetings': () => actions.navigate('meetings'),
    'toggle-period': () => {
      local.periodOpen = !local.periodOpen;
      rerender();
    },
    'set-period': (el) => {
      local.period = el.dataset.period;
      local.periodOpen = false;
      rerender();
    },
    'ai-query': (el) => {
      local.aiQuery = el.value;
    },
    'ai-mode': (el) => {
      local.aiMode = el.dataset.mode;
      rerender();
    },
    'run-mini-ai': handleRunMiniAi,
    'preview-doc': (el) => openDocByName(el.dataset.name, latestState),
    'start-meeting': () => {
      local.connectingMeeting = true;
      rerender();
      connectTimer = window.setTimeout(() => {
        local.connectingMeeting = false;
        actions.openMeetingChamber('Sprint Planning & Architecture Sync with Arc Company');
      }, 500);
    },
    'suggest-prompt': (el) => {
      actions.sendAiPrompt(`${el.dataset.title}: ${el.dataset.sub}`);
      actions.notify(`Dispatched "${el.dataset.title}" to Manav.AI.`);
      actions.navigate('ai-assistant');
    },
    'open-privacy': () => actions.setPrivacyModalOpen(true),
    'open-quick-meeting': () => actions.openQuickCreate('meeting'),
    'open-quick-task': () => actions.openQuickCreate('task'),
  };

  function render(state) {
    latestState = state;
    const completedTasks = state.tasks.filter((task) => task.status === 'Completed').length + 185;
    const pendingTasks = state.tasks.filter((task) => task.status !== 'Completed').length + 41;
    const totalTasks = completedTasks + pendingTasks;
    const completionRate = ((completedTasks / totalTasks) * 100).toFixed(1);
    const series = CHART_SERIES[local.period];

    return `
      <div class="page dashboard">
        <section class="dash-hero">
          <div>
            <div class="row" style="margin-bottom: 4px;">
              <span class="dot dot--pulse"></span>
              <p class="eyebrow eyebrow--outline">Your workspace, all in one place</p>
            </div>
            <h1 class="section-head__title">Welcome back, Manav <span class="dash-hero__wave">👋</span></h1>
            <p class="section-head__sub">Here's what's happening with your local projects and tasks today.</p>
          </div>
          <div class="row row--wrap">
            <div class="dash-date">
              <span class="dot dot--primary"></span>
              <span class="t-label-md t-semibold">Wednesday, May 15</span>
              <span class="pill pill--neutral">Local Mode</span>
            </div>
            <button type="button" class="btn btn--emerald" data-action="open-quick-task">
              ${icon('add', 'mi mi--sm')}<span>Create New</span>
            </button>
          </div>
        </section>

        <section class="grid grid--4">
          <button type="button" class="kpi" data-action="go-tasks">
            <div class="kpi__top"><span>Total Tasks</span><span class="kpi__icon">${icon('north_east', 'mi mi--xs')}</span></div>
            <div class="kpi__value-row">
              <span class="t-metric">${totalTasks}</span>
              <span class="mini-bars" aria-hidden="true">
                <span style="height:12px"></span><span style="height:20px"></span><span style="height:8px"></span>
                <span class="is-primary" style="height:24px"></span><span class="is-container" style="height:16px"></span>
                <span class="is-primary" style="height:20px"></span><span style="height:12px"></span>
              </span>
            </div>
            <p class="kpi__foot">${icon('done_all', 'mi mi--xxs t-primary')} Across all projects</p>
          </button>

          <button type="button" class="kpi" data-action="go-tasks">
            <div class="kpi__top"><span>Pending Tasks</span><span class="kpi__icon">${icon('north_east', 'mi mi--xs')}</span></div>
            <div class="kpi__value-row">
              <span class="t-metric">${pendingTasks}</span>
              <span class="mini-bars mini-bars--blocks" aria-hidden="true">
                <span class="is-container animate-pulse" style="height:16px"></span>
                <span class="is-secondary" style="height:16px"></span>
                <span style="height:16px"></span><span style="height:16px"></span>
              </span>
            </div>
            <p class="kpi__foot">${icon('pending_actions', 'mi mi--xxs t-primary')} Awaiting completion</p>
          </button>

          <button type="button" class="kpi" data-action="go-tasks">
            <div class="kpi__top"><span>Completed Tasks</span><span class="kpi__icon">${icon('north_east', 'mi mi--xs')}</span></div>
            <div class="kpi__value-row">
              <span class="t-metric">${completedTasks}</span>
              <span class="pill pill--neutral t-primary t-semibold">${completionRate}%</span>
            </div>
            <div class="progress progress--sm" style="margin-top:12px;">
              <div class="progress__bar" style="width:${completionRate}%"></div>
            </div>
          </button>

          <button type="button" class="kpi" data-action="go-projects">
            <div class="kpi__top"><span>Active Projects</span><span class="kpi__icon">${icon('north_east', 'mi mi--xs')}</span></div>
            <div class="kpi__value-row">
              <span class="t-metric">${state.projects.length + 6}</span>
              <span class="pill pill--neutral"><span class="dot dot--primary"></span> 3 on track</span>
            </div>
            <p class="kpi__foot">${icon('folder_open', 'mi mi--xxs t-primary')} Currently running locally</p>
          </button>
        </section>

        <div class="dash-layout">
            <div class="dash-col dash-col--5">

      <section class="card card--lg dash-chart">
            <div class="card__head">
              <div>
                <h2 class="card__title">Project Overview</h2>
                <p class="card__sub">Monthly velocity and throughput</p>
              </div>
              <div class="menu-anchor">
                <button type="button" class="btn btn--sm" data-action="toggle-period" aria-expanded="${local.periodOpen}">
                  <span>${local.period}</span>${icon('expand_more', 'mi mi--xs')}
                </button>
                ${
                  local.periodOpen
                    ? `<div class="dropdown period-menu">
                        ${['Today', 'This Week', 'This Month']
                          .map(
                            (option) => `
                            <button type="button" class="dropdown__item ${local.period === option ? 'is-active' : ''}"
                              data-action="set-period" data-period="${option}">${option}</button>`,
                          )
                          .join('')}
                      </div>`
                    : ''
                }
              </div>
            </div>

            <div class="bar-chart">
              <div class="bar-chart__axis t-label-sm t-outline" aria-hidden="true">
                <span>600</span><span>400</span><span>200</span><span>0</span>
              </div>
              <div class="bar-chart__plot">
                ${series
                  .map(
                    (bar) => `
                    <div class="bar-chart__group">
                      <div class="bar-chart__track ${bar.active ? 'is-active' : ''}" style="height:${bar.totalPct}%">
                        <div class="bar-chart__fill ${bar.active ? 'chart-hatch' : ''}" style="height:${bar.completedPct}%"></div>
                      </div>
                      <span class="bar-chart__label ${bar.active ? 'is-active' : ''}">${bar.month}</span>
                    </div>`,
                  )
                  .join('')}
              </div>
            </div>

            <div class="chart-legend">
              <span class="row"><span class="dot dot--container" style="width:10px;height:10px;"></span><span class="t-label-sm t-medium">Completed</span></span>
              <span class="row"><span class="dot" style="width:10px;height:10px;background:var(--surface-container-highest);"></span><span class="t-label-sm t-muted t-medium">In Progress</span></span>
            </div>
          </section>

              <section class="card card--lg">
              <div class="card__head">
                <div>
                  <h2 class="card__title">Recent Tasks</h2>
                  <p class="card__sub">Assigned sync queue</p>
                </div>
                <button type="button" class="btn btn--icon" data-action="go-tasks" aria-label="View all tasks">${icon('more_vert', 'mi mi--sm')}</button>
              </div>
              <div class="table-wrap">
                <table class="table">
                  <thead>
                    <tr><th>Assignee &amp; Task</th><th>Project</th><th>Due</th><th class="t-right">Receipt</th></tr>
                  </thead>
                  <tbody>
                    ${state.tasks
                      .slice(0, 3)
                      .map(
                        (task) => `
                        <tr class="task-row">
                          <td>
                            <div class="row">
                              ${avatarHtml({ src: task.assigneeAvatar, alt: task.assignee, initials: task.assigneeInitials, className: 'avatar avatar--sm' })}
                              <div class="grow">
                                <p class="t-label-md t-semibold t-truncate">${escapeHtml(task.assignee)}</p>
                                <p class="t-label-sm t-muted t-truncate">${escapeHtml(task.title)}</p>
                              </div>
                            </div>
                          </td>
                          <td><span class="pill pill--neutral">${escapeHtml(task.project)}</span></td>
                          <td class="t-label-sm" style="white-space:nowrap;">${escapeHtml(task.dueDate)}</td>
                          <td class="t-right">
                            <button type="button" class="btn btn--sm" data-action="preview-doc" data-name="${escapeHtml(task.attachment ?? 'Receipt.pdf')}">
                              ${icon(task.attachmentIcon ?? 'description', 'mi mi--xxs')}
                              <span>${escapeHtml(task.attachment ?? 'Receipt.pdf')}</span>
                            </button>
                          </td>
                        </tr>`,
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <div class="dash-col dash-col--3">
            <section class="card card--lg">
              <div class="card__head">
                <h2 class="card__title">Task Statistics</h2>
                <span class="pill pill--neutral">Monthly</span>
              </div>
              <div class="row" style="align-items:baseline; margin-bottom:4px;">
                <span class="t-metric">506</span>
                <span class="t-label-sm t-primary t-semibold row">${icon('arrow_upward', 'mi mi--xxs')} +4.3%</span>
              </div>
              <p class="t-label-sm t-muted" style="margin-bottom:16px;">Total recorded project activity</p>

              <div class="stacked-bar" role="img" aria-label="Completed 65%, in progress 25%, pending 10%">
                <span class="stacked-bar__seg" style="width:65%;background:var(--primary);"></span>
                <span class="stacked-bar__seg" style="width:25%;background:var(--primary-container);"></span>
                <span class="stacked-bar__seg" style="width:10%;background:var(--surface-container-highest);"></span>
              </div>
              <div class="row row--between t-label-sm t-muted" style="margin-block: 12px 16px;">
                <span class="row"><span class="dot dot--primary dot--sm"></span>Done</span>
                <span class="row"><span class="dot dot--container dot--sm"></span>Active</span>
                <span class="row"><span class="dot dot--sm" style="background:var(--surface-container-highest)"></span>Queue</span>
              </div>

              <div class="stack stack--sm">
                <button type="button" class="stat-doc" data-action="preview-doc" data-name="Product_Brief.txt">
                  <div class="row row--between">
                    <div class="row">
                      <span class="stat-doc__icon">${icon('draft', 'mi mi--xs')}</span>
                      <span>
                        <p class="t-label-sm t-semibold">Product_Brief.txt</p>
                        <p class="t-label-sm t-muted">24.19 KB • In progress</p>
                      </span>
                    </div>
                    <span class="t-label-sm t-primary t-bold">43%</span>
                  </div>
                  <div class="progress progress--sm"><div class="progress__bar progress__bar--container" style="width:43%"></div></div>
                </button>

                <button type="button" class="stat-doc" data-action="preview-doc" data-name="Q2_Roadmap.pdf">
                  <div class="row row--between">
                    <div class="row">
                      <span class="stat-doc__icon">${icon('task_alt', 'mi mi--xs')}</span>
                      <span>
                        <p class="t-label-sm t-semibold">Q2_Roadmap.pdf</p>
                        <p class="t-label-sm t-muted">1.2 MB • Synced local</p>
                      </span>
                    </div>
                    <span class="t-label-sm t-primary t-bold">100%</span>
                  </div>
                  <div class="progress progress--sm"><div class="progress__bar" style="width:100%"></div></div>
                </button>
              </div>
            </section>

            <section class="card card--lg">
              <div class="card__head" style="margin-bottom:12px;">
                <h2 class="card__title">Active Projects</h2>
                <span class="pill pill--neutral">${state.projects.length} Total</span>
              </div>
              <div class="stack stack--sm">
                ${state.projects
                  .slice(0, 4)
                  .map(
                    (project, index) => `
                    <button type="button" class="project-mini ${index === 0 ? 'is-featured' : ''}" data-action="go-projects">
                      <span class="row">
                        <span class="project-mini__rank ${index === 0 ? 'is-featured' : ''}">${index + 1}</span>
                        <span>
                          <p class="t-label-md t-bold">${escapeHtml(project.name)}</p>
                          <p class="t-label-sm ${index === 0 ? 't-primary t-medium' : 't-muted'}">${project.tasksDueSoon} Tasks due soon</p>
                        </span>
                      </span>
                      ${icon('more_vert', 'mi mi--xs t-muted')}
                    </button>`,
                  )
                  .join('')}
              </div>
            </section>
          </div>

          <div class="dash-col dash-col--4">
            <section class="card card--lg">
              <div class="card__head">
                <h2 class="card__title">Meeting Notes</h2>
                <button type="button" class="btn btn--icon" data-action="open-quick-meeting" title="Schedule Meeting">${icon('add', 'mi mi--sm')}</button>
              </div>

              <div class="meeting-card">
                <div class="row row--between row--start">
                  <div>
                    <span class="pill pill--mint meeting-card__live">Live in 15 mins</span>
                    <h3 class="t-headline-sm t-bold">Meeting with Arc Company</h3>
                    <p class="t-label-sm meeting-card__time">Time: 02.00 pm - 04.00 pm</p>
                  </div>
                  <button type="button" class="btn btn--icon" data-action="go-meetings" aria-label="Open meetings overview" style="color:var(--inverse-on-surface)">${icon('more_vert', 'mi mi--sm')}</button>
                </div>

                <div class="row" style="margin-top:16px;">
                  <div class="avatar-stack" style="--ring:var(--inverse-surface)">
                    ${avatarHtml({ src: AVATARS.alex, alt: 'Alex', initials: 'AM', className: 'avatar avatar--sm' })}
                    ${avatarHtml({ src: AVATARS.creative, alt: 'Brandie', initials: 'BS', className: 'avatar avatar--sm' })}
                    <span class="avatar avatar--sm avatar--fallback" style="background:var(--primary-container);color:var(--on-primary-container);">+6</span>
                  </div>
                  <span class="t-label-sm meeting-card__time">8 synced attendees</span>
                </div>

                <button type="button" class="btn btn--emerald btn--block" data-action="start-meeting" style="margin-top:20px;">
                  ${icon(local.connectingMeeting ? 'refresh' : 'videocam', `mi mi--sm ${local.connectingMeeting ? 'animate-spin' : ''}`)}
                  <span>${local.connectingMeeting ? 'Connecting local room...' : 'Start Meeting'}</span>
                </button>
              </div>
            </section>

            <section class="card card--lg">
              <div class="row row--between" style="margin-bottom:16px;">
                <div class="row">
                  <span class="metric__icon">${icon('neurology', 'mi mi--sm')}</span>
                  <div>
                    <span class="t-headline-sm t-bold">Manav.AI</span>
                    <span class="t-label-sm t-muted" style="display:block;">On-device Companion</span>
                  </div>
                </div>
                <span class="pill pill--neutral t-primary"><span class="dot dot--pulse dot--sm"></span>Active</span>
              </div>

              <div class="ai-greeting">
                <span class="ai-greeting__avatar">${icon('smart_toy', 'mi mi--md')}</span>
                <div>
                  <p class="t-label-md t-bold">Good Morning, Manav.</p>
                  <p class="t-label-sm t-muted">How can I assist your workflow today?</p>
                </div>
              </div>

              <div class="ai-input-wrap">
                <input id="dash-ai-input" class="input" type="text" aria-label="Ask Manav.AI about your tasks" data-action="ai-query"
                  value="${escapeHtml(local.aiQuery)}" placeholder="Ask Manav.AI anything about your tasks..." />
                <button type="button" class="ai-send" data-action="run-mini-ai" title="Execute Query">${icon('arrow_upward', 'mi mi--xs')}</button>
              </div>

              ${
                local.aiResponse
                  ? `<div class="ai-response t-label-sm">
                      <span>${escapeHtml(local.aiResponse)}</span>
                      <button type="button" class="t-primary t-bold" data-action="go-ai">Open →</button>
                    </div>`
                  : ''
              }

              <div class="row row--wrap" style="margin-bottom:16px;">
                ${[
                  { id: 'Reasoning', icon: 'psychology' },
                  { id: 'Search Docs', icon: 'manage_search' },
                  { id: 'Analyze', icon: 'analytics' },
                ]
                  .map(
                    (chip) => `
                    <button type="button" class="chip ${local.aiMode === chip.id ? 'is-active' : ''}" data-action="ai-mode" data-mode="${chip.id}">
                      ${icon(chip.icon, 'mi mi--xxs t-primary')}<span>${chip.id}</span>
                    </button>`,
                  )
                  .join('')}
              </div>

              <div class="stack stack--sm">
                ${[
                  { icon: 'checklist', title: 'Task Overview', sub: `Summarize today's ${pendingTasks} pending tasks` },
                  { icon: 'insights', title: 'Project Efficiency', sub: 'Evaluate Primor velocity bottlenecks' },
                  { icon: 'group', title: 'Team Performance', sub: 'Track assigned loads across 8 members' },
                ]
                  .map(
                    (item) => `
                    <button type="button" class="ai-suggestion" data-action="suggest-prompt" data-title="${item.title}" data-sub="${escapeHtml(item.sub)}">
                      ${icon(item.icon, 'mi mi--xs t-primary')}
                      <span>
                        <p class="t-label-sm t-bold">${item.title}</p>
                        <p class="t-label-sm t-muted">${item.sub}</p>
                      </span>
                    </button>`,
                  )
                  .join('')}
              </div>

              <div class="ai-privacy">
                <button type="button" class="row row--start" data-action="open-privacy">
                  ${icon('verified_user', 'mi mi--xs t-primary')}
                  <p class="t-label-sm t-muted"><span class="t-semibold" style="color:var(--on-surface)">Local-First Sandbox:</span> Task telemetry never leaves local storage. Click for verification details.</p>
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>`;
  }

  return {
    render,
    actions: actionsMap,
    destroy() {
      window.clearTimeout(connectTimer);
    },
  };
}
