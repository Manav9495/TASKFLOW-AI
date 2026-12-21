/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Workspace calendar & focus planner - port of src/pages/CalendarPage.tsx. */
import { actions } from '../state.js';
import { escapeHtml, formatHour, icon } from '../utils.js';

const DAYS = [
  { day: 'Mon', num: 21 },
  { day: 'Tue', num: 22 },
  { day: 'Wed', num: 23 },
  { day: 'Thu', num: 24 },
  { day: 'Fri', num: 25 },
];

const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

const MINI_DAYS = [30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 1, 2, 3];

export function createCalendarPage({ rerender }) {
  const local = {
    viewTab: 'Week',
    selectedMiniDay: 24,
    foldWeekend: true,
    focusOnly: false,
    guardDismissed: false,
    sources: { sprints: true, focus: true, client: true, 'ai-buffer': true },
  };

  const visibleEvents = (state) =>
    state.calendarEvents.filter((event) => {
      if (!local.sources[event.source]) return false;
      if (local.focusOnly && event.variant !== 'focus') return false;
      return true;
    });

  const actionsMap = {
    'set-view': (el) => {
      local.viewTab = el.dataset.view;
      rerender();
    },
    today: () => {
      local.selectedMiniDay = 24;
      rerender();
    },
    'schedule-event': () => actions.openQuickCreate('meeting'),
    'lock-focus': () => actions.lockFocusWindows(),
    'dismiss-guard': () => {
      local.guardDismissed = true;
      rerender();
    },
    'select-day': (el) => {
      local.selectedMiniDay = Number(el.dataset.day);
      rerender();
    },
    'toggle-source': (el) => {
      const key = el.dataset.source;
      local.sources[key] = !local.sources[key];
      rerender();
    },
    'sync-now': () => actions.notify('Vault calendar cache synced (98% conflict-free).'),
    'toggle-fold': () => {
      local.foldWeekend = !local.foldWeekend;
      rerender();
    },
    'toggle-focus-only': () => {
      local.focusOnly = !local.focusOnly;
      rerender();
    },
    'reset-columns': () => {
      local.focusOnly = false;
      local.foldWeekend = true;
      local.sources = { sprints: true, focus: true, client: true, 'ai-buffer': true };
      rerender();
    },
    'open-chamber': (el) => actions.openMeetingChamber(el.dataset.title),
    export: () => actions.notify('Exported October 2024 schedule as encrypted .ics bundle.'),
  };

  function render(state) {
    const events = visibleEvents(state);

    return `
      <div class="page calendar-page">
        <div class="section-head">
          <div class="stack stack--sm">
            <span class="eyebrow">SCHEDULE &amp; FOCUS MANAGEMENT •</span>
            <h1 class="section-head__title">Workspace Calendar &amp; Focus Planner</h1>
          </div>
          <div class="row row--wrap">
            <div class="tabs">
              ${['Day', 'Week', 'Month', 'Sprint Timeline']
                .map(
                  (tab) => `
                  <button type="button" class="tab ${local.viewTab === tab ? 'is-active' : ''}" data-action="set-view" data-view="${tab}">${tab}</button>`,
                )
                .join('')}
            </div>
            <div class="pill pill--white t-label-md t-semibold">
              ${icon('chevron_left', 'mi mi--xs t-primary')}<span>October 2024</span>${icon('chevron_right', 'mi mi--xs t-primary')}
              <button type="button" class="btn btn--sm btn--emerald btn--pill" data-action="today" style="margin-left:4px;">Today</button>
            </div>
            <span class="pill pill--white t-label-sm">${icon('public', 'mi mi--xxs t-outline')} UTC-4 (EDT)</span>
            <button type="button" class="btn btn--primary btn--pill" data-action="schedule-event">+ Schedule Event</button>
          </div>
        </div>

        <div class="calendar-bento">
          <div class="card card--lg stack">
            <div class="row row--between">
              <div class="row">
                <span class="t-headline-sm t-bold">Focus Allocation Today</span>
                <span class="pill pill--soft t-bold">8h Budget</span>
              </div>
              <span class="row t-label-sm t-outline">${icon('schedule', 'mi mi--xxs')} Real-time Bandwidth</span>
            </div>
            <div class="focus-split" aria-hidden="true">
              <span style="width:56%;background:var(--primary);"></span>
              <span style="width:28%;background:var(--inverse-surface);"></span>
              <span style="width:16%;background:var(--primary-container);"></span>
            </div>
            <div class="grid grid--3">
              <div class="muted-box"><p class="t-label-sm t-primary t-semibold">• Deep Work</p><p class="t-headline-md t-bold" style="margin-top:4px;">4h 30m</p></div>
              <div class="muted-box"><p class="t-label-sm t-muted t-semibold">• Meetings</p><p class="t-headline-md t-bold" style="margin-top:4px;">2h 15m</p></div>
              <div class="muted-box"><p class="t-label-sm t-primary t-semibold">• Open Buffer</p><p class="t-headline-md t-bold" style="margin-top:4px;">1h 15m</p></div>
            </div>
          </div>

          ${
            local.guardDismissed
              ? ''
              : `<div class="card card--lg stack calendar-guard">
                  <div class="row row--between row--wrap">
                    <div class="row">
                      ${icon('smart_toy', 'mi mi--md t-primary')}
                      <span class="t-headline-sm t-bold">Manav.AI Schedule Guard</span>
                      <span class="pill pill--primary t-bold">Autonomous Optimizer</span>
                    </div>
                    <span class="pill pill--white t-code t-primary t-semibold">100% On-Device</span>
                  </div>
                  <p class="t-body-sm">
                    Identified <span class="t-bold">2 optimal uninterrupted focus windows</span> today:
                    <span class="t-primary t-semibold calendar-guard__link">10:00 AM – 12:00 PM</span> and
                    <span class="t-primary t-semibold calendar-guard__link">03:00 PM – 05:00 PM</span>. No team collisions detected.
                  </p>
                  <div class="row">
                    <button type="button" class="btn btn--primary" data-action="lock-focus">
                      ${icon('lock', 'mi mi--xs')}<span>${state.focusWindowsLocked ? 'Focus Windows Locked' : 'Lock Focus Windows'}</span>
                    </button>
                    <button type="button" class="btn btn--outline" data-action="dismiss-guard">Dismiss</button>
                  </div>
                </div>`
          }
        </div>

        <div class="calendar-layout">
          <aside class="calendar-side stack stack--lg">
            <div class="card stack">
              <div class="row row--between">
                <div class="row"><span class="t-label-md t-bold">October 2024</span><span class="badge">Mini</span></div>
                <div class="row t-outline">${icon('chevron_left', 'mi mi--xs')}${icon('chevron_right', 'mi mi--xs')}</div>
              </div>
              <div class="mini-cal">
                ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => `<span class="mini-cal__dow" key="${day}-${index}">${day}</span>`).join('')}
                ${MINI_DAYS.map((num, index) => {
                  const muted = (index === 0 && num === 30) || index > 31;
                  const active = !muted && num === local.selectedMiniDay;
                  return `<button type="button" class="mini-cal__day ${active ? 'is-active' : ''} ${muted ? 'is-muted' : ''}"
                    ${muted ? 'disabled' : `data-action="select-day" data-day="${num}"`}>${num}</button>`;
                }).join('')}
              </div>
            </div>

            <div class="card stack">
              <div class="row row--between">
                <span class="t-headline-sm t-bold">Vault Sources •</span>
                <button type="button" class="t-label-sm t-primary t-semibold" data-action="schedule-event">+ Add</button>
              </div>
              <div class="stack stack--sm">
                ${[
                  { key: 'sprints', label: 'Team Sprints (Arc Co)', dot: 'dot--primary' },
                  { key: 'focus', label: 'Local Focus Blocks', dot: 'dot--primary' },
                  { key: 'client', label: 'Client Calls & Reviews', dot: 'dot--outline', color: 'var(--inverse-surface)' },
                  { key: 'ai-buffer', label: 'AI Auto-Scheduled Buffer', dot: 'dot--container' },
                ]
                  .map(
                    (source) => `
                    <label class="source-row">
                      <span class="row t-label-md t-medium">
                        <span class="dot ${source.dot}" style="${source.color ? `background:${source.color}` : ''}"></span>
                        <span>${source.label}</span>
                      </span>
                      <input type="checkbox" class="checkbox" ${local.sources[source.key] ? 'checked' : ''}
                        data-action="toggle-source" data-source="${source.key}" />
                    </label>`,
                  )
                  .join('')}
              </div>
              <div class="row row--between" style="padding-top:8px;border-top:1px solid var(--surface-container-low);font-size:11px;">
                <span class="t-outline">E2EE Vault Offline Cache: 1.4 MB</span>
                <button type="button" class="t-primary t-bold" data-action="sync-now">Sync Now</button>
              </div>
            </div>
          </aside>

          <section class="card card--lg stack calendar-grid-card">
            <div class="row row--between row--wrap">
              <div class="row">
                ${icon('calendar_view_week', 'mi mi--sm t-primary')}
                <span class="t-headline-sm t-bold">Interactive Timeline Grid</span>
                <span class="pill pill--success t-semibold">Dynamic Right-Fold Rails</span>
              </div>
              <div class="row row--wrap">
                <button type="button" class="btn btn--sm ${local.foldWeekend ? 'btn--emerald' : 'btn--outline'}" data-action="toggle-fold">Fold Inactive</button>
                <button type="button" class="btn btn--sm ${local.focusOnly ? 'btn--primary' : 'btn--outline'}" data-action="toggle-focus-only">Focus Mode</button>
                <button type="button" class="btn btn--sm btn--outline" data-action="reset-columns">Reset Columns</button>
              </div>
            </div>

            <div class="scroll-x">
              <div class="calendar-timeline">
                <div class="calendar-timeline__main">
                  <div class="calendar-days">
                    <div class="t-code t-outline calendar-days__tz">EDT</div>
                    ${DAYS.map(
                      (day) => `
                      <div class="calendar-day-head ${day.num === local.selectedMiniDay ? 'is-active' : ''}">
                        <div>
                          <p class="calendar-day-head__name">${day.num === local.selectedMiniDay ? `${day.day} • ACTIVE FOCUS` : day.day}</p>
                          <p class="t-headline-md t-bold">${day.num}</p>
                        </div>
                        ${day.num === local.selectedMiniDay ? `<span class="calendar-day-head__count">5 Events</span>` : ''}
                      </div>`,
                    ).join('')}
                  </div>

                  <div class="calendar-hours">
                    <div class="calendar-hours__labels">
                      ${HOURS.map((hour) => `<div class="calendar-hours__label t-code t-outline">${formatHour(hour)}</div>`).join('')}
                    </div>
                    ${DAYS.map((day) => {
                      const dayEvents = events.filter((event) => event.day === day.day);
                      return `
                        <div class="calendar-col ${day.num === local.selectedMiniDay ? 'is-active' : ''}">
                          ${dayEvents
                            .map((event) => {
                              const top = (event.startHour - 8) * 72;
                              const height = Math.max(event.durationHours * 66, 60);
                              return `
                                <div class="cal-event cal-event--${event.variant}" style="top:${top}px;min-height:${height}px;">
                                  <div class="stack" style="gap:2px;">
                                    <div class="row row--between" style="font-size:10px;font-family:var(--font-mono);">
                                      <span>${formatHour(Math.floor(event.startHour))}</span>
                                      ${event.done ? '<span class="badge" style="background:var(--primary);color:#fff;">✓ Done</span>' : ''}
                                      ${event.badge ? `<span class="badge" style="background:color-mix(in srgb, var(--primary-container) 30%, transparent);color:var(--primary);">${escapeHtml(event.badge)}</span>` : ''}
                                    </div>
                                    <p class="t-label-md t-bold" style="line-height:1.2;">${escapeHtml(event.title)}</p>
                                    <p class="t-label-sm t-truncate">${escapeHtml(event.subtitle)}</p>
                                  </div>
                                  ${
                                    event.variant === 'dark-meeting'
                                      ? `<div class="row row--between" style="padding-top:8px;">
                                          <span class="t-code t-primary-fixed" style="font-size:10px;">E2EE Active</span>
                                          <button type="button" class="btn btn--sm btn--emerald" data-action="open-chamber" data-title="${escapeHtml(event.title)}">Start</button>
                                        </div>`
                                      : ''
                                  }
                                </div>`;
                            })
                            .join('')}
                        </div>`;
                    }).join('')}
                  </div>
                </div>

                ${
                  local.foldWeekend
                    ? `<button type="button" class="calendar-weekend-rail" data-action="toggle-fold" title="Expand Sat / Sun">
                        ${icon('keyboard_double_arrow_left', 'mi mi--xs')}
                        <span class="calendar-weekend-rail__label">SAT 26 • SUN 27 • FOLDED</span>
                        <span class="t-code" style="font-size:10px;">RAIL</span>
                      </button>`
                    : ''
                }
              </div>
            </div>
          </section>
        </div>

        <div class="card row row--between row--wrap calendar-status">
          <p class="t-label-sm t-muted row row--wrap">
            <span class="t-semibold" style="color:var(--on-surface);">WebRTC P2P Bridge: Ready</span>
            <span>•</span><span class="t-primary t-semibold">Calendar Health: 98% conflict-free</span>
            <span>•</span><span>Next sync in 6m (Local Daemon active)</span>
          </p>
          <div class="row">
            <button type="button" class="btn btn--sm btn--outline" data-action="toggle-focus-only">Filter Tags</button>
            <button type="button" class="btn btn--sm btn--outline" data-action="export">Export</button>
          </div>
        </div>
      </div>`;
  }

  return { render, actions: actionsMap };
}
