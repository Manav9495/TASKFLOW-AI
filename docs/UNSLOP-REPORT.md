# Unslop Report - TaskFlow AI

> **Status: superseded.** On 2026-12-21 the project owner asked to restore the reference design
> shown in the original page screenshots. The visual changes described below were reverted
> across the pages (reference density, labels, glows, demo panels), while the owned initials
> avatars and the layout-width fixes were kept. This file is kept as a record of the run.

Run: 2026-12-21 · Scope: app-wide design-system polish + Login and Dashboard in detail.
Skill: `unslop` by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.
Verdict from the audit: **light slop → polish mode**. Features, content order and brand kept.

## Direction

- **Product:** a local-first encrypted workspace where a small team keeps projects, tasks, meetings, documents and an on-device assistant together.
- **Character:** private, exact, quietly technical.
- **World:** a locked desk at night - ink-tinted neutrals, paper labels, one emerald indicator like a hardware LED.
- **Moments:** the live meeting chamber (dark stage) and the document inspector; the dashboard chart is the data moment.
- **Signature:** a single `local` status marker - small filled dot plus mono meta - instead of pulsing dots everywhere.

## Passes

1. **Spacing.** Control paddings snapped to the 4px scale (header 12, nav/tabs 8x12, chips and tags 4x8, icon buttons 8). Equal things share size; card padding stays 16/20/24.
2. **Color.** Glows removed from active navigation, tabs and CTAs; radial washes removed from the meeting, assistant and profile heroes; status pills moved from saturated fills to neutral surfaces with semantic hairlines; the stacked bar is now one accent plus neutral steps; featured project rows and card corners are neutral.
3. **Icons.** All emoji removed (waving hand, rocket, thumbs up, check marks). The sparkle icon was replaced with a plain chat glyph in 13 places. No colored icon chips in KPI cards; one icon size per row.
4. **Copy.** Greeting headlines replaced by context titles (`Workspace overview`, `Sign in to TaskFlow`). Removed the enterprise badge, the "Trusted by 450+ scale-ups" claim and exclamation marks. Changes now state their reference (`+4.3% vs last month`). Shorter placeholders and labels. Sign-up is framed as adding a company.
5. **Type.** Headings 500; `t-bold` capped at 600, `t-semibold` and metrics at 500 with tabular figures; the uppercase tracked utility no longer transforms text; hierarchy from size and color.
6. **Layout.** The main chart was promoted out of a 5-column rail to a full-width row (41% → 100% of content, 300px tall), with the 5/3/4 workspace row below. Fixed a 1024-1279px column wrap. Login keeps the asymmetric preview/form split.
7. **Details.** Tag radius 6, controls 8, cards 12-16, dialogs 16; sparkline bars removed from KPI and project stat cards; counts are quiet text; `transition-all` replaced with named properties throughout.
8. **Visuals.** The fake video player on Login was replaced with a real product preview built in code: a sprint-planning transcript, extracted action items, and a local-only meta row. No generated imagery - app screens get their moment from the product itself.
9. **Motion.** Removed 18 looping pulse/ping animations; one easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`); only short, purpose-driven transitions; reduced-motion respected.

## Follow-ups (applied 2026-12-21)

- Sentence-case pass on the remaining ALL-CAPS labels across Inbox, Meetings, Calendar, Documents, Assistant, Settings and Profile (identifiers and file-format tags intentionally stay uppercase).
- Sign-up now reuses the Login product preview (`productPreview()`), and its old mock video panel was removed.
- Google-hosted avatar placeholders were removed; the app renders owned initials tiles, and the Profile hero/peer portraits are initials too. Zero external avatar requests.
- The LightTunnel backdrop stays because it was explicitly requested; it respects reduced motion and is scoped to auth pages.

## Verification

- Login and Dashboard render with no console errors.
- No horizontal overflow at 320 and 390 px.
- Login → welcome preloader → Dashboard flow still works.
- `npm run check` and the ownership verifier pass.
