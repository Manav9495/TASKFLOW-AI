/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Projects - port of src/pages/ProjectsPage.tsx. */
import { actions } from '../state.js';
import { avatarHtml, escapeHtml, icon } from '../utils.js';

const FEED = [
  { icon: 'picture_as_pdf', bg: 'feed-icon--secondary', title: 'Product_Brief_v2.pdf synced', sub: 'Brandie C. • Primor Project', time: '12m ago' },
  { icon: 'task_alt', bg: 'feed-icon--primary', title: 'Architecture_spec.md approved', sub: 'Esther S. • Trustworth', time: '46m ago' },
  { icon: 'deployed_code', bg: 'feed-icon--neutral', title: 'Test build v0.4.1 compiled', sub: 'Automated CI runner • Sullivan', time: '2h ago' },
  { icon: 'folder_zip', bg: 'feed-icon--tertiary', title: 'Brand_Kit_Q2_Assets.zip packaged', sub: 'Design System Sync • Marketing', time: '5h ago' },
];

export function createProjectsPage({ rerender }) {
  const local = { viewMode: 'cards', statusFilter: 'All', filterOpen: false, sortAsc: true, syncingGit: false };
  let syncTimer = 0;

  const visibleProjects = (state) => {
    const filtered =
      local.statusFilter === 'All'
        ? state.projects
        : state.projects.filter(
            (project) =>
              project.status === local.statusFilter || project.priority === local.statusFilter,
          );
    return local.sortAsc ? filtered : [...filtered].reverse();
  };

  const statusPill = (status) => {
    if (status === 'In Progress') return 'pill--success';
    if (status === 'Active Sprint') return 'pill--neutral';
    if (status === 'Review Pending') return 'pill--tertiary';
    return 'pill--neutral';
  };

  const actionsMap = {
    'set-view': (el) => {
      local.viewMode = el.dataset.view;
      rerender();
    },
    'toggle-filter': () => {
      local.filterOpen = !local.filterOpen;
      rerender();
    },
    'set-filter': (el) => {
      local.statusFilter = el.dataset.filter;
      local.filterOpen = false;
      rerender();
    },
    'new-project': () => actions.openQuickCreate('project'),
    'toggle-sort': () => {
      local.sortAsc = !local.sortAsc;
      rerender();
    },
    'go-tasks': () => actions.navigate('my-tasks'),
    'go-inbox': () => actions.navigate('inbox'),
    'git-sync': () => {
      local.syncingGit = true;
      rerender();
      syncTimer = window.setTimeout(() => {
        local.syncingGit = false;
        actions.notify('Synced local repository with remote mirror (0 conflicts).');
      }, 600);
    },
  };

  function render(state) {
    const projects = visibleProjects(state);

    const telemetry = `
      <div class="grid grid--4">
        <div class="metric">
          <div class="metric__top"><span>Total Projects</span><span class="metric__icon">${icon('folder_copy', 'mi mi--xs')}</span></div>
          <div class="row" style="align-items:baseline;"><span class="metric__value">${state.projects.length + 8}</span><span class="t-label-sm t-muted">tracked</span></div>
          <div class="progress progress--sm" style="height:8px;">
            <div class="progress__bar" style="width:57%"></div>
            <div class="progress__bar progress__bar--secondary" style="width:28%"></div>
            <div class="progress__bar progress__bar--muted" style="width:15%"></div>
          </div>
          <div class="row row--between t-label-sm t-muted">
            <span class="row"><span class="dot dot--primary dot--sm"></span>8 in flight</span>
            <span class="row"><span class="dot dot--secondary dot--sm"></span>4 closed</span>
            <span class="row"><span class="dot dot--outline dot--sm"></span>2 review</span>
          </div>
        </div>
        <div class="metric">
          <div class="metric__top"><span>Sprint Velocity</span><span class="pill pill--success">${icon('trending_up', 'mi mi--xxs')}+12%</span></div>
          <div class="row" style="align-items:baseline;"><span class="metric__value">88.4%</span><span class="t-label-sm t-outline">pts / cycle</span></div>
          <div class="spark-bars" aria-hidden="true">
            <span style="height:40%"></span><span style="height:55%"></span><span style="height:48%"></span>
            <span style="height:68%"></span><span class="is-secondary" style="height:75%"></span><span class="is-primary" style="height:88%"></span>
          </div>
        </div>
        <div class="metric">
          <div class="metric__top"><span>Encrypted Storage</span><span class="metric__icon">${icon('security', 'mi mi--xs material-symbols-filled')}</span></div>
          <div class="row" style="align-items:baseline;"><span class="metric__value">14.2 <span class="t-body-md t-muted" style="font-weight:400;">/ 50 GB</span></span><span class="t-label-sm t-primary t-medium">28.4%</span></div>
          <div class="progress progress--sm" style="height:8px;"><div class="progress__bar" style="width:28.4%"></div></div>
          <div class="row row--between t-label-sm t-muted"><span>AES-256 Partition</span><span class="t-code t-outline t-semibold">35.8 GB FREE</span></div>
        </div>
        <div class="metric">
          <div class="metric__top"><span>Milestones</span><span class="pill pill--neutral t-semibold">3 Due Week</span></div>
          <div class="stack" style="gap:6px;">
            <div class="row row--between t-body-sm"><span class="t-medium t-truncate">Sullivan Mobile RC1</span><span class="t-code t-error t-semibold">2d</span></div>
            <div class="row row--between t-body-sm"><span class="t-medium t-truncate">Primor Core Audit</span><span class="t-code t-primary t-semibold">4d</span></div>
            <div class="row row--between t-body-sm"><span class="t-muted t-truncate">Q2 Product Roadmap</span><span class="t-code t-outline">6d</span></div>
          </div>
        </div>
      </div>`;

    const projectCard = (project) => `
      <div class="project-card" data-action="go-tasks" role="button" tabindex="0">
        <div class="row row--between row--start">
          <span class="pill ${statusPill(project.status)}">
            <span class="dot ${project.status === 'In Progress' ? 'dot--primary' : project.status === 'Active Sprint' ? 'dot--secondary' : 'dot--outline'} dot--sm"></span>
            ${escapeHtml(project.status)}
          </span>
          <span class="t-outline">${icon('more_horiz', 'mi mi--sm')}</span>
        </div>
        <h2 class="t-headline-sm t-bold project-card__title">${escapeHtml(project.name)}</h2>
        <p class="t-body-sm t-muted t-truncate">${escapeHtml(project.description)}</p>
        <div class="row row--wrap" style="margin-top:12px;">
          ${project.tags
            .map(
              (tag) =>
                `<span class="pill ${tag === 'High Priority' ? 'pill--danger' : 'pill--neutral'}">${escapeHtml(tag)}</span>`,
            )
            .join('')}
        </div>
        <div class="project-card__foot">
          <div class="row row--between t-label-sm" style="margin-bottom:6px;">
            <span class="t-muted t-medium">Progress</span>
            <span class="t-code t-bold">${project.progress}%</span>
          </div>
          <div class="progress progress--sm" style="height:8px;"><div class="progress__bar" style="width:${project.progress}%"></div></div>
          <div class="row row--between" style="margin-top:12px;">
            <div class="avatar-stack">
              ${project.team
                .slice(0, 3)
                .map((member) =>
                  avatarHtml({ src: member.avatar, alt: member.name, initials: member.initials, className: 'avatar avatar--sm' }),
                )
                .join('')}
              ${project.team.length > 3 ? `<span class="avatar avatar--sm avatar--fallback">+${project.team.length - 3}</span>` : ''}
            </div>
            <span class="row t-label-sm ${project.status === 'Review Pending' ? 't-error t-medium' : 't-muted'}">
              ${icon(project.status === 'Review Pending' ? 'alarm' : 'event', 'mi mi--xxs')}
              <span>${escapeHtml(project.dueDate)}</span>
            </span>
          </div>
        </div>
      </div>`;

    return `
      <div class="page projects-page">
        <div class="section-head">
          <div class="stack stack--sm">
            <div class="row row--wrap">
              <span class="eyebrow eyebrow--outline">PROJECT MANAGEMENT &amp; TIMELINES</span>
              <span class="dot dot--outline dot--sm"></span>
              <span class="eyebrow row"><span class="dot dot--pulse dot--sm"></span>VAULT: SECURE</span>
            </div>
            <div class="row row--wrap">
              <h1 class="section-head__title">Active Projects &amp; Workspaces</h1>
              <span class="pill pill--neutral t-medium">${state.projects.length + 2} Active Workspaces</span>
              <span class="pill pill--mint">${icon('verified_user', 'mi mi--xxs material-symbols-filled t-primary')} Local Vault Synced</span>
            </div>
          </div>

          <div class="row row--wrap">
            <div class="tabs" role="tablist" aria-label="Project layout views">
              ${[
                { id: 'cards', label: 'Cards', icon: 'grid_view' },
                { id: 'list', label: 'List', icon: 'view_list' },
                { id: 'gantt', label: 'Gantt', icon: 'timeline' },
              ]
                .map(
                  (view) => `
                  <button type="button" role="tab" aria-selected="${local.viewMode === view.id}"
                    class="tab ${local.viewMode === view.id ? 'is-active' : ''}" data-action="set-view" data-view="${view.id}">
                    ${icon(view.icon, 'mi mi--xs')}<span>${view.label}</span>
                  </button>`,
                )
                .join('')}
            </div>

            <div class="menu-anchor">
              <button type="button" class="btn btn--outline" data-action="toggle-filter">
                ${icon('tune', 'mi mi--xs t-outline')}
                <span>${local.statusFilter === 'All' ? 'Filter' : escapeHtml(local.statusFilter)}</span>
                ${icon('expand_more', 'mi mi--xxs t-outline')}
              </button>
              ${
                local.filterOpen
                  ? `<div class="dropdown filter-menu">
                      ${['All', 'In Progress', 'Active Sprint', 'Review Pending', 'Planning', 'Backlog', 'High Priority']
                        .map(
                          (option) => `
                          <button type="button" class="dropdown__item ${local.statusFilter === option ? 'is-active' : ''}"
                            data-action="set-filter" data-filter="${option}">${option}</button>`,
                        )
                        .join('')}
                    </div>`
                  : ''
              }
            </div>

            <button type="button" class="btn btn--primary btn--pill" data-action="new-project">
              ${icon('add_circle', 'mi mi--sm')}<span>New Project</span>
            </button>
          </div>
        </div>

        ${telemetry}

        <div class="projects-layout">
          <div class="projects-main">
            <div class="row row--between">
              <div class="row">
                <span class="t-headline-sm t-bold">Priority Streams</span>
                <span class="pill pill--neutral t-semibold">Active Cycle 14</span>
              </div>
              <button type="button" class="row t-label-sm t-outline" data-action="toggle-sort">
                <span>Sort: Due Date</span>
                ${icon(local.sortAsc ? 'arrow_downward' : 'arrow_upward', 'mi mi--xxs')}
              </button>
            </div>

            ${
              local.viewMode === 'cards'
                ? `<div class="project-grid">${projects.map(projectCard).join('')}</div>`
                : local.viewMode === 'list'
                  ? `<div class="card card--lg table-wrap">
                      <table class="table">
                        <thead><tr><th>Workspace Stream</th><th>Status</th><th>Progress</th><th>Due</th></tr></thead>
                        <tbody>
                          ${projects
                            .map(
                              (project) => `
                              <tr class="project-row" data-action="go-tasks">
                                <td>
                                  <p class="t-label-md t-bold">${escapeHtml(project.name)}</p>
                                  <p class="t-label-sm t-muted">${escapeHtml(project.description)}</p>
                                </td>
                                <td><span class="pill pill--neutral t-semibold">${escapeHtml(project.status)}</span></td>
                                <td style="width:176px;">
                                  <div class="row">
                                    <div class="progress progress--sm grow"><div class="progress__bar" style="width:${project.progress}%"></div></div>
                                    <span class="t-code t-bold">${project.progress}%</span>
                                  </div>
                                </td>
                                <td class="t-code t-muted" style="white-space:nowrap;">${escapeHtml(project.dueDate)}</td>
                              </tr>`,
                            )
                            .join('')}
                        </tbody>
                      </table>
                    </div>`
                  : `<div class="card card--lg stack">
                      <div class="gantt-head">
                        <span class="gantt-head__name">Project Stream</span>
                        <div class="gantt-head__weeks">${['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'].map((week) => `<span>${week}</span>`).join('')}</div>
                      </div>
                      ${projects
                        .map(
                          (project) => `
                          <div class="gantt-row">
                            <div class="gantt-row__name">
                              <p class="t-label-md t-bold t-truncate">${escapeHtml(project.name)}</p>
                              <p class="t-label-sm t-muted">Due ${escapeHtml(project.dueDate)}</p>
                            </div>
                            <div class="gantt-row__track">
                              <div class="gantt-bar" style="grid-column: ${project.startWeek} / span ${Math.min(project.durationWeeks, 9 - project.startWeek)};">
                                <span class="t-truncate">${escapeHtml(project.status)}</span><span>${project.progress}%</span>
                              </div>
                            </div>
                          </div>`,
                        )
                        .join('')}
                    </div>`
            }
          </div>

          <aside class="projects-side">
            <div class="card">
              <div class="row row--between" style="margin-bottom:12px;">
                <div class="row"><span class="dot dot--container" style="width:10px;height:10px;box-shadow:0 0 0 4px color-mix(in srgb, var(--secondary-container) 20%, transparent);"></span><span class="t-headline-sm t-bold">Git Environment</span></div>
                <span class="pill pill--neutral t-code">Local repo</span>
              </div>
              <div class="muted-box stack stack--sm">
                <div class="row row--between t-label-sm"><span class="row t-muted">${icon('commit', 'mi mi--xxs t-primary')} Branch</span><span class="t-code t-bold">main</span></div>
                <div class="row row--between t-label-sm"><span class="row t-muted">${icon('check_circle', 'mi mi--xxs t-primary')} Status</span><span class="t-semibold" style="color:var(--on-secondary-container);">Clean working tree</span></div>
                <div class="row row--between t-label-sm"><span class="row t-muted">${icon('difference', 'mi mi--xxs t-outline')} Pending Commits</span><span class="t-code t-outline t-semibold">0 uncommitted</span></div>
              </div>
              <div class="row row--between" style="margin-top:12px;">
                <span class="t-label-sm t-outline">Last pull: 4m ago</span>
                <button type="button" class="row t-label-sm t-primary t-semibold" data-action="git-sync">
                  ${icon('sync', `mi mi--xxs ${local.syncingGit ? 'animate-spin' : ''}`)}
                  <span>${local.syncingGit ? 'Syncing...' : 'Sync Remote'}</span>
                </button>
              </div>
            </div>

            <div class="card">
              <div class="row row--between" style="margin-bottom:12px;">
                <h2 class="t-headline-sm t-bold">Workspace Feed</h2>
                <button type="button" class="t-label-sm t-primary t-medium" data-action="go-inbox">View Log</button>
              </div>
              <div class="stack" style="gap:12px;">
                ${FEED.map(
                  (item) => `
                  <div class="feed-item">
                    <span class="feed-icon ${item.bg}">${icon(item.icon, 'mi mi--xs')}</span>
                    <div class="grow">
                      <span class="t-body-sm t-medium t-truncate" style="display:block;">${item.title}</span>
                      <span class="t-label-sm t-muted">${item.sub}</span>
                      <span class="t-code t-outline" style="display:block;margin-top:2px;">${item.time}</span>
                    </div>
                  </div>`,
                ).join('')}
              </div>
              <div class="row row--between t-label-sm muted-box" style="margin-top:16px;">
                <span class="row t-medium">${icon('auto_awesome', 'mi mi--xs t-primary')}<span>Manav.AI indexing active</span></span>
                <span class="t-code t-outline t-semibold">100% IDLE</span>
              </div>
            </div>
          </aside>
        </div>
      </div>`;
  }

  return {
    render,
    actions: actionsMap,
    destroy() {
      window.clearTimeout(syncTimer);
    },
  };
}
