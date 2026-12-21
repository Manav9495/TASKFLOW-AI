<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# TaskFlow AI

> **Owned by [Manav Portfolio](https://manavportfolio.in)** — published under the
> manavportfolio.in domain. Personal project by Manav Tyagi. Educational and
> inspirational viewing is welcome; any other use requires prior written
> permission — contact [contact@manavportfolio.in](mailto:contact@manavportfolio.in) first.

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Designed and built by Manav Tyagi.

> **Skills:** managed from the central book `MP-Design-Rull-Book` — the source of truth for every skill. Don't edit `skills/` here; update the book and run `node scripts/sync-skills.mjs --apply`.

**An AI-assisted workspace for teams** — projects, tasks, inbox, meetings, calendar, documents and a built-in assistant, delivered as a dependency-free HTML/CSS/JavaScript single-page app.

![HTML5](https://img.shields.io/badge/HTML5-semantic-e34f26?style=flat-square)
![CSS3](https://img.shields.io/badge/CSS3-design%20tokens-1572b6?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022%20modules-f7df1e?style=flat-square)
![Zero dependencies](https://img.shields.io/badge/runtime%20dependencies-0-006d32?style=flat-square)

---

## Overview

TaskFlow AI is a front-end product prototype for a modern team workspace. Everything is
client-side: a central store (`frontend/js/state.js`) holds navigation state and workspace data,
and a set of page modules renders each area of the product. The data layer is a rich mock
workspace (`frontend/js/data.js`) persisted to `localStorage`, making it easy to demo and easy to
swap for a real API later.

**Framework-free:** no React, React DOM, JSX/TSX, Vite, Tailwind or TypeScript at runtime. The
frontend is plain ES modules loaded directly by the browser.

## Features

- **Dashboard** — workspace overview with KPIs, charts, activity, upcoming work and quick actions.
- **Projects** — cards, list and Gantt views with status filters, telemetry, git panel and feed.
- **My Tasks** — grouped list and Kanban board, search, focus timers, batch complete.
- **Inbox** — three-pane triage with tabs, filters, message reader, code copy, artifacts, smart replies and composer.
- **Meetings** — notes/agenda, AI session vault and a live call chamber with timer, stage, participants, copilot sidebar and controls.
- **Calendar** — focus planner, source filters, timeline grid, AI schedule guard and weekend rail.
- **Documents** — grid/list/graph views, pinned specs, search, filters, upload and a full document table.
- **AI Assistant** — chat stream, code blocks, deployable extracted actions, automations, context documents and privacy monitor.
- **Settings & Profile** — role-aware profile (CEO / Admin / Employee), vault controls, AI runtime and quantization settings.
- **Auth screens** — sign-in and sign-up UI with demo panels and password strength meter.
- **Command palette** (⌘K), **quick create**, **document preview**, **screen share** and **privacy** dialogs.

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (semantic, one shell document) |
| Styling | CSS3 — custom properties, design tokens, component stylesheets, responsive breakpoints |
| Behaviour | Vanilla JavaScript (ES2022 modules), native DOM APIs, event delegation |
| State | Central store with subscribers (`state.js`) |
| Persistence | `localStorage` (same key/schema as the previous version) |
| Routing | Hash router (`#/dashboard`, `#/projects`, …) |
| Icons | Material Symbols (Google Fonts CDN) |
| Build step | **None** |

## Project Structure

```
TASKFLOW AI/
├── index.html                   # entry document (web root is the project root in dev)
├── frontend/
│   ├── css/                     # reset, tokens, global, layout, components, one file per page
│   ├── js/
│   │   ├── app.js               # bootstrap, rendering, delegated events
│   │   ├── router.js            # hash routing
│   │   ├── state.js             # central store + actions
│   │   ├── storage.js           # localStorage persistence
│   │   ├── data.js              # mock workspace data
│   │   ├── utils.js             # escaping, ids, formatting, avatar markup
│   │   ├── components/          # header, footer, toast, dialog helpers
│   │   ├── pages/               # one module per view
│   │   └── modals/              # command palette, quick create, document preview, screen share, privacy
│   ├── vendor/                  # React Bits LightTunnel vanilla port (third-party, licensed)
│   ├── assets/                  # brand images and favicon
│   └── LICENSES/README.md        # pointer to the root license texts
├── skills/                      # synced skills from the central rule book
├── scripts/
│   ├── dev-server.mjs           # zero-dependency static server (serves the project root)
│   ├── stage-deploy.mjs         # assembles dist/ (index.html + frontend/) for deployment
│   ├── check-frontend.mjs       # import/asset/marker static checks
│   └── verify-ownership.py      # owner-marker verifier
├── docs/                        # migration, testing and provenance reports
├── wrangler.jsonc               # Cloudflare Workers static assets (serves dist/)
├── package.json                 # scripts only - no dependencies
├── LICENSE / LICENSES.md
├── NOTICE.md
├── THIRD-PARTY-NOTICES.md
└── THIRD-PARTY-LICENSES.md
```

## Getting Started

**Requirements:** Node.js 20+ (only for the local dev server and the static checks).

```bash
npm run dev
```

The zero-dependency server prints `http://localhost:5173`. Open it in any modern browser.
There is no install step and no build step.

### Demo access

The app always opens on the **login** page. The demo credentials are pre-filled:

| Field | Value |
|---|---|
| Work email | `contact@manavportfolio.in` |
| Master vault passphrase | `TaskflowDemo!2026` |

Signing in continues to the dashboard as the demo user. **Create Workspace (sign up)** is only
for adding a new company to TaskFlow; it also continues to the dashboard. This is a front-end
demo - there is no real authentication, and the demo session is stored in `localStorage`.
Use **Lock Vault** in the profile menu to return to the login page.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Serve the project root at http://localhost:5173 |
| `npm run build` | Assemble the deployable site in `dist/` (`index.html` + `frontend/`) - the command the deployment platform runs |
| `npm run check` | Validate module imports, asset paths, owner markers, duplicate ids and React leftovers |
| `npm run stage` | Alias of the build step |
| `npm run preview` | Stage and preview the Worker locally with Wrangler |
| `npm run deploy` | Stage and deploy the static frontend to Cloudflare Workers (requires Wrangler auth) |

## Deployment

The deployment is a static-assets Cloudflare Worker (`wrangler.jsonc` → `assets.directory:
./dist`). `npm run stage` copies the root `index.html` plus `frontend/` into `dist/`, so the
repository root is never served directly (docs, skills and license files stay off the web). The
previous React deployment remains available for rollback until the new version passes validation.

```bash
npx wrangler deploy --dry-run   # validate configuration
npx wrangler dev               # local preview
npx wrangler deploy            # promote after approval
```

**Rollback:** Cloudflare dashboard → Workers & Pages → `taskflow-ai` → Deployments → restore the
previous version, or `npx wrangler rollback`. The React implementation is also preserved in git
at tag `react-v2.4-baseline`.

## Testing

- Static gate: `npm run check`.
- Responsive validation at 320 / 390 / 768 / 1280 / 1440 px.
- Functional checklist and performance comparison: [`docs/TESTING-REPORT.md`](docs/TESTING-REPORT.md).
- Migration audit and feature mapping: [`docs/MIGRATION-REPORT.md`](docs/MIGRATION-REPORT.md).

## Notes

- All data is local mock data persisted in `localStorage`; replace `state.js` actions with real API calls when a backend exists.
- Existing local data from the React version is preserved (same storage key `taskflow_ai_local_vault_v24`).
- Layout widths: the navigation and footer span up to 1750px, the content column up to 1350px, both centered with fluid padding on smaller screens.
- The login/signup backdrop is the **React Bits LightTunnel**, using the vanilla WebGL2 port from this project's synced `light-tunnel` skill (MIT + Commons Clause, © David Haz). It is recoloured to the emerald palette, mounted only on the auth pages, and un-mounted on navigation. See `frontend/vendor/` and the third-party notices.
- Accessibility: native `<dialog>` focus management, labelled controls, keyboard support and delegated listeners without leaks.
- A branded preloader shows briefly on first load. The MANAV PORTFOLIO wordmark (`frontend/assets/logo.svg`) and the line "Property of manavportfolio.in · contact@manavportfolio.in" appear in the preloader and both footers.

## Skills

Project skills live in [`skills/`](skills/) at the root of this project. They are synced from the
central rule book, [`MP-Design-Rull-Book`](https://github.com/Manav9495/MP-Design-Rull-Book); see
[`RULE-BOOK.md`](RULE-BOOK.md) and [`docs/SKILL-PROVENANCE.md`](docs/SKILL-PROVENANCE.md).

## License

This repository is **mixed-license and source-available** - it is not open source. See
[`LICENSES.md`](LICENSES.md) for the full map.

| Material | License |
|---|---|
| UX/UI designs, branding, copy | ManavPortfolio Proprietary (root [`LICENSE`](LICENSE)) |
| Original HTML/CSS/JS application code | PolyForm Noncommercial 1.0.0 |
| Original skill instructions and documentation | CC BY-NC 4.0 |
| Original illustrations and design assets | CC BY-NC-ND 4.0 |
| Imported skills, fonts and icon fonts | Their original licenses (see [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md)) |

Required Notice (PolyForm Noncommercial): Copyright © 2026 Manav Tyagi · https://manavportfolio.in

For licensing or collaboration enquiries, write to
[contact@manavportfolio.in](mailto:contact@manavportfolio.in).

---

**Property of [manavportfolio.in](https://manavportfolio.in)**

Copyright (c) 2026 Manav Tyagi · [manavportfolio.in](https://manavportfolio.in) · contact@manavportfolio.in
