# Third-Party Licenses - TaskFlow AI

Index of every third-party material retained in this repository after the React → vanilla
JavaScript migration (2026-12-21). Full upstream texts are stored with each item, or at the
location noted below. Nothing in this file relicenses third-party work under Manav Portfolio terms.

Copyright © 2026 Manav Tyagi · https://manavportfolio.in · contact@manavportfolio.in

## 1 · Imported skills (`skills/`)

| Skill | Creator / upstream | License | Full text |
|---|---|---|---|
| `hallmark` | Hallmark contributors - [Nutlope/hallmark](https://github.com/Nutlope/hallmark) @ `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | MIT | `skills/hallmark/LICENSE` |
| `unslop` | Damir Sokolovsky - [heydamir/unslop](https://github.com/heydamir/unslop) @ `3e8d27c9469ea62fd28fff3a03a9c76f47e3d174` | CC BY 4.0 | `skills/unslop/LICENSE` |
| `gravitas` | GRAVITAS Contributors - [udaysharmadev/Gravitas](https://github.com/udaysharmadev/Gravitas) @ `8fb39476533275a7dab36b7e01b7884b6ec1acbe` | MIT | `skills/gravitas/LICENSE` |
| `folder-structure` | Manav Tyagi - MP Design Rule Book | © Manav Tyagi. All rights reserved (stated in `SKILL.md`) | Terms in `skills/folder-structure/SKILL.md` |
| `project-licensing` | Manav Tyagi - MP Design Rule Book | CC BY-NC 4.0 | `LICENSES/CC-BY-NC-4.0.txt` + front matter in `SKILL.md` |
| `prism` | David Haz - [React Bits](https://github.com/DavidHDev/react-bits), ported in MP Design Rule Book | MIT + Commons Clause License Condition v1.0 | `skills/prism/LICENSE.md` |
| `light-tunnel` | David Haz - [React Bits](https://github.com/DavidHDev/react-bits), ported in MP Design Rule Book | MIT + Commons Clause License Condition v1.0 | `skills/light-tunnel/LICENSE.md` |

**LightTunnel in the app:** the login/signup backdrop is the LightTunnel vanilla WebGL2 port,
copied to `frontend/vendor/light-tunnel.js` (auto-mount removed, mounted explicitly on auth
pages) and `frontend/vendor/light-tunnel.css` (scoped and recoloured). Copyright © 2026 David
Haz. MIT + Commons Clause v1.0. Modification documented in the file headers.

Provenance details (source repo, commit, content hash, modifications) are recorded in
[`docs/SKILL-PROVENANCE.md`](docs/SKILL-PROVENANCE.md).

## 2 · Fonts & icon font (loaded from Google Fonts CDN - no font binaries redistributed)

| Asset | Use | License | Upstream |
|---|---|---|---|
| Inter | UI/body typeface | SIL Open Font License 1.1 | https://fonts.google.com/specimen/Inter · https://github.com/rsms/inter |
| JetBrains Mono | Code/metrics typeface | SIL Open Font License 1.1 | https://fonts.google.com/specimen/JetBrains+Mono · https://github.com/JetBrains/JetBrainsMono |
| Material Symbols Outlined | Icon font | Apache License 2.0 | https://fonts.google.com/icons · https://github.com/google/material-design-icons |

If these fonts are ever self-hosted, their OFL and Apache-2.0 texts must be bundled with the
font files.

## 3 · Brand & visual assets

| Asset | Owner | License |
|---|---|---|
| `frontend/assets/images/logo-mark.png`, `meeting-logo.png` | Manav Tyagi (original brand artwork) | CC BY-NC-ND 4.0 per [`NOTICE.md`](NOTICE.md) |

## 4 · Avatar imagery

The Google-hosted avatar placeholders that shipped with the React demo were **removed** on
2026-12-21. The interface now renders owned initials tiles (`avatar--fallback`) with no external
image requests. No third-party portrait imagery is bundled or hotlinked.

## 5 · Removed third-party dependencies (React frontend)

The following dependencies were removed with the React implementation and are no longer part
of the project: `react` (MIT), `react-dom` (MIT), `@oddbird/popover-polyfill` (BSD-3-Clause),
`input-switch-polyfill` (Apache-2.0), `vite` (MIT), `@vitejs/plugin-react` (MIT),
`tailwindcss` (MIT), `postcss` (MIT), `autoprefixer` (MIT), `typescript` (Apache-2.0),
`@types/react` and `@types/react-dom` (MIT), plus their transitive dependencies.
Their license texts were stored in `node_modules/` and are preserved in the git history at tag
`react-v2.4-baseline`.

## 6 · No warranty

Every third-party item is provided "as is", without warranty of any kind, under its own terms.
