<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# TaskFlow AI

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Designed and built by Manav Tyagi.

> **Skills:** managed from the central book `Manav-Design-Rull-Book` — the source of truth for every skill. Don't edit `skills/` here; update the book and run `node scripts/sync-skills.mjs --apply`.

**An AI-assisted workspace for teams** — projects, tasks, inbox, meetings, calendar, documents and a built-in assistant, delivered as a fast React single-page app.

![React](https://img.shields.io/badge/React-19-087ea4?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square)

---

## Overview

TaskFlow AI is a front-end product prototype for a modern team workspace. Everything is client-side: a central `WorkspaceContext` holds navigation state and the workspace data, and a set of page components render each area of the product. The data layer is currently a rich mock workspace (`src/data/mockWorkspace.ts`), making it easy to demo and easy to swap for a real API later.

## Features

- **Dashboard** — a workspace overview with activity, upcoming work and quick actions.
- **Projects** — project cards with status, priority, tags, progress, team avatars and a timeline view.
- **My Tasks** — task list with assignees, due dates, priority, status, tags, attachments and a focus timer.
- **Inbox** — messages with sender roles, timestamps and read state.
- **Meetings** — three sub-views: notes, vault and chamber, plus screen-share modal support.
- **Calendar** — a workspace calendar view.
- **Documents** — a document library with an in-app preview modal.
- **AI Assistant** — a dedicated assistant page for workspace-aware help.
- **Settings & Profile** — role-aware profile (CEO / Admin / Employee) and preferences with switch controls.
- **Auth screens** — sign-in and sign-up pages.
- **Command palette** — keyboard-driven navigation and actions.
- **Quick create** — a modal for creating new items from anywhere.

## Tech Stack

| Layer | Technology |
|---|---|
| UI | React 19 + React DOM 19 |
| Language | TypeScript 5.7 (strict, `tsc --noEmit` gate) |
| Build | Vite 6 (`@vitejs/plugin-react`) |
| Styling | Tailwind CSS 3.4 + PostCSS + Autoprefixer |
| Polyfills | `@oddbird/popover-polyfill`, `input-switch-polyfill` |
| State | React Context (`WorkspaceContext`) |

## Project Structure

```
TASKFLOW AI/
├── index.html                  # Vite entry document
├── package.json                # Scripts and dependencies
├── vite.config.ts              # React plugin, esnext target
├── tailwind.config.js          # Tailwind theme extension
├── postcss.config.js           # Tailwind + autoprefixer
├── tsconfig.json               # TypeScript configuration
├── public/                     # Static assets served as-is
│   ├── logo-mark.png
│   └── meeting-logo.png
└── src/
    ├── main.tsx                # React root
    ├── App.tsx                 # Page router (switch on activePage)
    ├── index.css               # Tailwind layers + global styles
    ├── vite-env.d.ts
    ├── assets/                 # Bundled images
    ├── logo/                   # Brand artwork
    ├── context/
    │   └── WorkspaceContext.tsx # Active page + workspace state
    ├── data/
    │   └── mockWorkspace.ts    # Demo data for every page
    ├── types/
    │   └── workspace.ts        # PageId, ProjectItem, TaskItem, InboxMessage…
    ├── utils/
    │   └── polyfills.ts        # Popover / switch polyfill bootstrapping
    ├── pages/
    │   ├── DashboardPage.tsx
    │   ├── ProjectsPage.tsx
    │   ├── MyTasksPage.tsx
    │   ├── InboxPage.tsx
    │   ├── MeetingsPage.tsx
    │   ├── CalendarPage.tsx
    │   ├── DocumentsPage.tsx
    │   ├── AIAssistantPage.tsx
    │   ├── SettingsPage.tsx
    │   ├── ProfilePage.tsx
    │   └── AuthPages.tsx
    └── components/
        ├── layout/             # Header, Footer
        ├── common/             # Avatar, BrandLogos, ModalDialog, SwitchControl, ToastHost
        └── modals/             # CommandPalette, QuickCreate, DocPreview, ScreenShare, Privacy
```

## Getting Started

**Requirements:** Node.js 20+ and npm.

```bash
# from the project folder
npm install
npm run dev
```

Vite prints the local URL (usually `http://localhost:5173`). Open it in any modern browser.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check (`tsc --noEmit`) then build to `dist/` |
| `npm run preview` | Serve the production build locally |

## Deployment

The build output in `dist/` is fully static, so it deploys to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages):

```bash
npm run build
```

Then upload/serve `dist/`. Configure the host to rewrite unknown paths to `/index.html` (the app is a client-rendered SPA). The production domain is [manavportfolio.in](https://manavportfolio.in).

## Notes & Next Steps

- All data is mocked in `src/data/mockWorkspace.ts`; replace it with real API calls in `WorkspaceContext` when a backend exists.
- The app uses popover/switch polyfills for browser support; they are wired in `src/utils/polyfills.ts`.
- Accessibility: dialogs use a shared `ModalDialog`, toasts announce via `ToastHost`, and controls are real buttons/inputs.

## Skills

Project skills live in [`skills/`](skills/) at the root of this project. Add new
skills and updates there first; they are later synced into the main rule book,
[`Manav-Design-Rull-Book`](https://github.com/Manav9495/Manav-Design-Rull-Book).

## License

© Manav Tyagi. All rights reserved. This project is proprietary to the owner of this repository.

---

**Property of [manavportfolio.in](https://manavportfolio.in)**

## Licences

This repository is governed by the licence in the root [`LICENSE`](LICENSE) file
(PolyForm Noncommercial). The other licence texts are kept in the [`licences/`](licences)
directory for reference and apply only to the asset types listed for them — they do
not all govern the same files at the same time.

| Licence | Applies to | Text file |
| --- | --- | --- |
| ManavPortfolio Proprietary | UI/UX case studies · Product design concepts · Design systems | [licences/LICENSE-ManavPortfolio-Proprietary.txt](licences/LICENSE-ManavPortfolio-Proprietary.txt) |
| PolyForm Noncommercial | Personal websites · React applications | [licences/LICENSE-PolyForm-Noncommercial-1.0.0.txt](licences/LICENSE-PolyForm-Noncommercial-1.0.0.txt) |
| CC BY-NC 4.0 | AI Agent Skills · Prompt collections | [licences/LICENSE-CC-BY-NC-4.0.txt](licences/LICENSE-CC-BY-NC-4.0.txt) |
| CC BY-NC-ND 4.0 | Original illustrations | [licences/LICENSE-CC-BY-NC-ND-4.0.txt](licences/LICENSE-CC-BY-NC-ND-4.0.txt) |

For licensing or collaboration enquiries, write to
[contact@manavportfolio.in](mailto:contact@manavportfolio.in).
