/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * Global header - port of src/components/layout/Header.tsx.
 * Local menu state lives in this closure, like the React useState values.
 */
import { actions, state } from '../state.js';
import { AVATARS } from '../data.js';
import { avatarHtml, escapeHtml, icon } from '../utils.js';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'projects', label: 'Projects' },
  { id: 'my-tasks', label: 'My Tasks' },
  { id: 'inbox', label: 'Inbox' },
  { id: 'meetings', label: 'Meetings' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'documents', label: 'Documents' },
  { id: 'ai-assistant', label: 'AI Assistant', icon: 'auto_awesome' },
];

export function createHeader({ rerender }) {
  let notifOpen = false;
  let profileMenuOpen = false;
  let mobileNavOpen = false;

  const closeMenus = () => {
    notifOpen = false;
    profileMenuOpen = false;
    mobileNavOpen = false;
  };

  document.addEventListener('click', (event) => {
    const root = document.getElementById('header-root');
    if (!root || root.contains(event.target)) return;
    if (notifOpen || profileMenuOpen || mobileNavOpen) {
      closeMenus();
      rerender();
    }
  });

  const actionsMap = {
    'toggle-mobile-nav': () => {
      mobileNavOpen = !mobileNavOpen;
      notifOpen = false;
      profileMenuOpen = false;
      rerender();
    },
    'toggle-notif': () => {
      notifOpen = !notifOpen;
      profileMenuOpen = false;
      mobileNavOpen = false;
      rerender();
    },
    'toggle-profile': () => {
      profileMenuOpen = !profileMenuOpen;
      notifOpen = false;
      mobileNavOpen = false;
      rerender();
    },
    'open-command': () => {
      closeMenus();
      actions.setCommandPaletteOpen(true);
    },
    'open-privacy': () => {
      closeMenus();
      actions.setPrivacyModalOpen(true);
    },
    nav: (el) => {
      closeMenus();
      actions.navigate(el.dataset.page);
    },
    'open-inbox': () => {
      closeMenus();
      actions.navigate('inbox');
    },
    'open-settings': () => {
      closeMenus();
      actions.navigate('settings');
    },
    'set-role': (el) => {
      closeMenus();
      actions.setProfileRole(el.dataset.role);
      actions.navigate('profile');
    },
    'open-signup': () => {
      closeMenus();
      actions.navigate('signup');
    },
    'lock-vault': () => {
      closeMenus();
      actions.notify('Vault locked cleanly. Zero plaintext retained.', 'info');
      actions.signOutDemo();
    },
  };

  function navLink(item, { mobile = false } = {}) {
    const isCurrent = state.activePage === item.id;
    const unreadCount = state.inboxMessages.filter((message) => message.unread).length;
    const iconPart = item.icon ? icon(item.icon, 'mi mi--xs') : '';
    if (mobile) {
      return `
        <li>
          <button type="button" class="nav-pop__item ${isCurrent ? 'is-active' : ''}"
            data-action="nav" data-page="${item.id}" aria-current="${isCurrent ? 'page' : 'false'}">
            <span class="nav-pop__label">
              ${isCurrent ? '<span class="dot dot--primary"></span>' : ''}
              <span>${item.label}</span>
            </span>
            ${iconPart}
          </button>
        </li>`;
    }
    return `
      <li>
        <button type="button" class="nav-pill__link ${isCurrent ? 'is-active' : ''}"
          data-action="nav" data-page="${item.id}" aria-current="${isCurrent ? 'page' : 'false'}">
          ${isCurrent ? '<span class="dot dot--primary"></span>' : ''}
          <span>${item.label}</span>
          ${item.id === 'inbox' && unreadCount > 0 && !isCurrent ? `<span class="dot dot--primary" aria-label="${unreadCount} unread"></span>` : ''}
          ${iconPart}
        </button>
      </li>`;
  }

  function activeUser() {
    if (state.session?.email) {
      return {
        name: state.session.name ?? 'Manav Portfolio',
        sub: state.session.email,
        avatar: AVATARS.manav,
        initials: 'MP',
      };
    }
    if (state.profileRole === 'admin') {
      return { name: 'Bessie A.', sub: 'Admin (Ops) Enclave', avatar: AVATARS.bessie, initials: 'BA' };
    }
    if (state.profileRole === 'employee') {
      return { name: 'Brandie S.', sub: 'Lead Systems Enclave', avatar: AVATARS.brandie, initials: 'BS' };
    }
    return { name: 'Manav A.', sub: 'Encrypted Session', avatar: AVATARS.manav, initials: 'MA' };
  }

  function render(root) {
    const unreadCount = state.inboxMessages.filter((message) => message.unread).length;
    const current = NAV_ITEMS.find((item) => item.id === state.activePage)?.label ?? 'Menu';
    const user = activeUser();

    root.innerHTML = `
      <div class="header">
        <div class="header__inner">
          <button type="button" class="brand" data-action="nav" data-page="dashboard" aria-label="Taskflow AI home">
            <span class="brand__mark"><img src="./frontend/assets/images/logo-mark.png" alt="Taskflow AI logo" width="36" height="36" /></span>
            <span class="brand__text">Taskflow<span class="brand__accent">AI</span></span>
            <span class="pill pill--neutral brand__version">v2.4 Local-first</span>
          </button>

          <nav class="header__nav" aria-label="Primary">
            <button type="button" class="nav-trigger" data-action="toggle-mobile-nav"
              aria-expanded="${mobileNavOpen}" aria-haspopup="true">
              ${icon('menu', 'mi mi--xs')}
              <span>${escapeHtml(current)}</span>
            </button>

            <ul class="nav-pop ${mobileNavOpen ? 'is-open' : ''}">
              ${NAV_ITEMS.map((item) => navLink(item, { mobile: true })).join('')}
            </ul>

            <ul class="nav-pill">
              ${NAV_ITEMS.map((item) => navLink(item)).join('')}
            </ul>
          </nav>

          <div class="header__actions">
            <button type="button" class="search-trigger" data-action="open-command">
              ${icon('search', 'mi mi--sm search-trigger__icon')}
              <span class="search-trigger__text">Search workspace...</span>
              <kbd class="kbd">⌘K</kbd>
            </button>

            <button type="button" class="vault-pill" data-action="open-privacy" title="Inspect Local Encryption Core">
              <span class="dot dot--pulse"></span>
              ${icon('lock', 'mi mi--xs')}
              <span class="vault-pill__label">Local Vault</span>
            </button>

            <div class="header__tool-group">
              <div class="menu-anchor">
                <button type="button" class="icon-btn" data-action="toggle-notif"
                  title="Notifications" aria-label="Notifications" aria-expanded="${notifOpen}">
                  ${icon('notifications', 'mi mi--sm')}
                  ${unreadCount > 0 ? '<span class="icon-btn__dot"></span>' : ''}
                </button>
                ${
                  notifOpen
                    ? `<div class="dropdown dropdown--notif">
                        <div class="dropdown__head">
                          <span class="t-label-md t-bold">Enclave Notifications</span>
                          <button type="button" class="link" data-action="open-inbox">Open Inbox</button>
                        </div>
                        <div class="dropdown__list">
                          ${state.inboxMessages
                            .slice(0, 3)
                            .map(
                              (message) => `
                              <button type="button" class="notif-item" data-action="open-inbox">
                                <span class="notif-item__top">
                                  <span class="notif-item__sender">${escapeHtml(message.sender)}</span>
                                  <span class="notif-item__time">${escapeHtml(message.timestamp)}</span>
                                </span>
                                <span class="notif-item__title">${escapeHtml(message.title)}</span>
                              </button>`,
                            )
                            .join('')}
                        </div>
                      </div>`
                    : ''
                }
              </div>

              <button type="button" class="icon-btn ${state.activePage === 'settings' ? 'is-active' : ''}"
                data-action="open-settings" title="System & Workspace Settings"
                aria-label="System & Workspace Settings">
                ${icon('settings', 'mi mi--sm')}
              </button>
            </div>

            <div class="menu-anchor">
              <button type="button" class="profile-pill" data-action="toggle-profile" aria-expanded="${profileMenuOpen}">
                ${avatarHtml({
                  src: user.avatar,
                  alt: user.name,
                  initials: user.initials,
                  className: 'avatar avatar--sm profile-pill__avatar',
                })}
                <span class="profile-pill__meta">
                  <span class="profile-pill__name">${escapeHtml(user.name)}</span>
                  <span class="profile-pill__sub">${escapeHtml(user.sub)}</span>
                </span>
                ${icon('expand_more', 'mi mi--xs profile-pill__chevron')}
              </button>

              ${
                profileMenuOpen
                  ? `<div class="dropdown dropdown--profile">
                      <div class="dropdown__profile-head">
                        <p class="t-label-md t-bold">${escapeHtml(user.name)}</p>
                        <p class="t-code t-primary">Ed25519: 0x9f4a...7c2e</p>
                      </div>
                      <button type="button" class="dropdown__item" data-action="set-role" data-role="ceo">
                        ${icon('shield_person', 'mi mi--xs t-primary')}<span>CEO (Executive) Profile</span>
                      </button>
                      <button type="button" class="dropdown__item" data-action="set-role" data-role="admin">
                        ${icon('admin_panel_settings', 'mi mi--xs t-primary')}<span>Admin (Ops) — Bessie A.</span>
                      </button>
                      <button type="button" class="dropdown__item" data-action="set-role" data-role="employee">
                        ${icon('badge', 'mi mi--xs t-muted')}<span>Employee Profile View</span>
                      </button>
                      <button type="button" class="dropdown__item" data-action="open-settings">
                        ${icon('tune', 'mi mi--xs t-muted')}<span>Vault &amp; System Settings</span>
                      </button>
                      <div class="dropdown__divider">
                        <button type="button" class="dropdown__item" data-action="open-signup">
                          ${icon('domain_add', 'mi mi--xs t-primary')}<span>Create New Workspace</span>
                        </button>
                        <button type="button" class="dropdown__item dropdown__item--danger" data-action="lock-vault">
                          ${icon('lock', 'mi mi--xs')}<span>Lock Vault / Sign In UI</span>
                        </button>
                      </div>
                    </div>`
                  : ''
              }
            </div>
          </div>
        </div>
      </div>`;
  }

  return {
    render,
    actions: actionsMap,
    bind(root) {
      for (const type of ['click', 'input', 'change', 'keydown', 'submit']) {
        root.addEventListener(type, (event) => {
          const el = event.target.closest('[data-action]');
          if (!el || !root.contains(el)) return;
          actionsMap[el.dataset.action]?.(el, event);
        });
      }
    },
  };
}
