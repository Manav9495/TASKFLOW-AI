# Testing Report - TaskFlow AI Vanilla Migration

Date: 2026-12-21 · Environment: macOS (darwin), Chromium via the OpenCode in-app browser,
zero-dependency Node dev server on `localhost:5173`, React baseline build served on
`localhost:5174`.

Copyright © 2026 Manav Tyagi · https://manavportfolio.in · contact@manavportfolio.in

---

## 1. Static validation

| Check | Command | Result |
|---|---|---|
| Module import graph | `npm run check` | PASS - 28 JS modules, all imports resolve |
| Asset references | `npm run check` | PASS - all `assets/*` paths exist |
| React leftovers | `npm run check` | PASS - no `react`/`react-dom`/JSX/TSX references in `frontend/` |
| Duplicate ids | `npm run check` | PASS |
| Owner markers | `python3 scripts/verify-ownership.py` | PASS - all 48 project files |
| Linked CSS coverage | `npm run check` | PASS - 18 stylesheets linked |

## 2. Functional tests

Executed in the browser against the running app; every listed check returned the expected value.

| Area | Checks | Result |
|---|---|---|
| Dashboard | Quick-create task opens, submits, closes and appears in the task table; period dropdown switches to "Today"; mini AI prompt appends messages and shows a response; Start Meeting transitions to the live chamber | PASS |
| Projects | Cards → List → Gantt views; filter "Review Pending" reduces to 1 stream; git sync spinner + toast | PASS |
| My Tasks | Search "sqlite" filters groups; group-by cycles to Priority; list/board toggle; checkbox completion persists to localStorage; timer toggle | PASS |
| Inbox | 5 messages listed; selecting message 2 marks it selected; smart reply fills the composer; sent reply rendered; convert-to-task increments stored tasks; approve & merge badge; Security tab filters to 1 message | PASS |
| Meetings | Vault view renders; chamber renders; call timer ticks (00:42:18 → 00:42:19); mute toggles; chat message appears; action checkbox persists; Leave returns to Notes | PASS |
| Calendar | 11 events → 6 after disabling one source; Focus Mode leaves only focus events; Lock Focus adds an event and shows a toast; mini-calendar day selection | PASS |
| Documents | 4 pinned specs → 1 with the Security tag; graph view; pinned node opens the preview modal (Product_Brief.txt); table has 12 rows; row opens preview; workspace filter "Arc Company" → 2 rows | PASS |
| AI Assistant | Quick chip fills the prompt; sending appends 2 messages; Deploy action updates status; automation toggles to Paused; Clear Context resets to 1 message | PASS |
| Settings | Workspace title edit persists; inference runtime persists (`hybrid-enclave`); Whisper quantization persists (`INT4`); ISO switch persists; Team category shows the IAM tip toast | PASS |
| Profile | CEO view renders; role switch → Admin IAM table; node filter → 1 row; role switch → Employee view | PASS |
| Auth | App opens on `#/login`; demo credentials pre-filled (`contact@manavportfolio.in` / `TaskflowDemo!2026`); password visibility toggles; sign-in shows the "Welcome back" preloader, then stores the demo session, navigates to `#/dashboard` and the header shows `contact@manavportfolio.in`; reload keeps the dashboard; Lock Vault clears the session and returns to login; signup renders with the new-company note, shows "Welcome new", and continues to the dashboard with the company name; strength meter 1 → 4 bars | PASS |
| Modals | ⌘K opens the palette; query "primor" yields 4 rows; first row navigates to Projects and closes the palette; privacy dialog opens/closes; screen-share opens, lists 2 window sources, selects, confirms, closes and toasts | PASS |
| React Bits backdrop | LightTunnel mounts on login/signup (`.tunnel-bg` + WebGL canvas, `z-index:-1`, no fallback), is destroyed when navigating to the dashboard, and remounts on return to login | PASS |
| Preloader & ownership | Branded preloader appears on first load, hides after the minimum delay and is removed from the DOM; the MANAV PORTFOLIO wordmark (`frontend/assets/logo.svg`) and "Property of manavportfolio.in · contact@manavportfolio.in" render in the preloader and both footers; no overflow at 320/390 px | PASS |

**Known false negative in the test harness:** removing a context document keeps the list at 3 entries because the UI slices `documents.slice(0, 3)` of the remaining list (same as React). This is correct behaviour, not a defect.

## 3. Responsive validation

Checked via same-origin iframes at exact widths (media queries follow the iframe viewport), measuring
`document.scrollWidth` against `innerWidth`.

| Width | Navigation | Dashboard KPI columns | Horizontal overflow |
|---|---|---|---|
| 1440 px | desktop pill nav | 4 | None |
| 1280 px | desktop pill nav | 4 | None |
| 768 px | mobile trigger | 2 | None |
| 390 px | mobile trigger | 1 | None |
| 320 px | mobile trigger | 1 | None |

All 12 pages were checked at **320 / 390 / 768 / 1280 / 1440**: **no horizontal overflow** after fixes.

**Layout widths:** navigation and footer are capped at 1750 px, the content column at 1350 px. Measured at 1920 px: header 1750, footer 1750, content 1350 (auth pages identical); at 1440 px both shells fill the viewport while content stays 1350. No overflow.

Defects found and fixed during validation:
1. `.pill` overrode the hidden brand version badge (CSS specificity) → header too wide on mobile.
2. Settings seed-escrow row used a nowrap pill with a long hash → added `pill--wrap`.
3. Profile governance row did not wrap at 320 px → wrapped.
4. Long settings policy labels widened the page at 320 px → `min-width: 0` + wrap.
5. Header compacted below 640 px (chevron hidden, reduced gaps, smaller brand).

## 4. Data compatibility

A project record in the exact React-era localStorage shape
(`taskflow_ai_local_vault_v24:projects`) was written, the page reloaded, and the record rendered as
a project card ("Legacy React Project"). The storage key and every JSON shape are unchanged.

## 5. Accessibility

Automated in-page audit on all 12 views: images without `alt`, buttons without an accessible name,
form controls without a label, duplicate ids, empty links.

| Measure | Before fixes | After fixes |
|---|---|---|
| Total violations across 12 views | 15 | **0** |

All views now report 0. Native `<dialog>` provides focus containment and Esc handling; delegated
listeners and the `destroy()` lifecycle prevent handler leaks.

## 6. Performance comparison

React baseline = production build of `react-v2.4-baseline` (Vite, minified). Vanilla = current
`frontend/` served uncompressed by the zero-dependency dev server.

### 6.1 Payload

| Metric | React baseline | Vanilla | Delta |
|---|---|---|---|
| JS (raw) | 652,919 B | ~ (within 524,046 B total) | - |
| CSS (raw) | 53,929 B | ~ | - |
| **Code total (raw)** | **706,848 B** | **524,046 B** (unminified) | **-182,802 B (-25.9%)** |
| **Code total (gzip)** | **~166.9 KB** | **140.5 KB** | **-26.4 KB (-15.8%)** |
| Runtime framework | React 19 + React DOM | none | removed |
| Dashboard requests | 13 | 55 | +42 (HTTP/2 in production) |
| Dashboard DOM nodes | 482 | 475 | -7 |

The vanilla code is **not minified**; minification would widen the raw-size gap.

### 6.2 Load timings (3 runs averaged, localhost, cache disabled)

| Metric | React baseline | Vanilla |
|---|---|---|
| DOMContentLoaded | 129 ms | 152 ms |
| Load | 130 ms | 342 ms |
| First paint | not captured reliably | 164 ms |
| JS heap (dashboard) | ~7.0 MB | ~7.5 MB |

Interpretation: timings are near-equal up to DOMContentLoaded. The vanilla `load` event is later
on this local setup because 55 uncompressed module/style requests are served over HTTP/1.1 with no
gzip; the React build ships 7 bundled, minified files. In production Cloudflare serves HTTP/2 with
compression, and the code payload is 15.8% smaller with no framework runtime. These are
localhost numbers, not field data.

## 7. Deployment validation

`npx wrangler deploy --dry-run` (Wrangler 4.176.1, after `npm run stage`):

```text
Read 66 files from the assets directory .../dist
Total Upload: 0.34 KiB / gzip: 0.24 KiB
No bindings found.
--dry-run: exiting now.
```

Configuration is valid. **No deployment was made** - the live Worker was not touched.

## 8. Not tested / limitations

- Cross-browser testing (only Chromium was available); CSS uses widely supported features.
- Real file-picker uploads through the UI (the change handlers were verified by inspection).
- Clipboard writes (may be refused without a user gesture; handlers fail silently as in React).
- Pixel-perfect visual diffing (layout was validated structurally; screenshots are available).
- Cloudflare production deployment (requires owner credentials).
- Real backend/API/auth flows - none exist in this repository.

## 9. Conclusion

Every existing view, modal and interaction was migrated and verified. The app is
framework-free, has zero dependencies and no build step, preserves the React-era localStorage
schema, has no horizontal overflow at the five required widths and reports zero automated
accessibility violations on all 12 views.
