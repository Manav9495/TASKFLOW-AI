# Skill Provenance - TaskFlow AI

Record of every skill under `skills/`: creator, source, upstream commit, license and
modifications, as required by the Rule Book's IP rule **MDB-IP-001**.

- Central registry: [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book)
- Registry snapshot inspected: `BOOK-STATE.json` generated 2026-12-20 (79 skills)
- Imported: 2026-12-21
- Verification: every imported directory is **byte-identical** to its copy in the central
  book (`diff -rq` clean for all 7 skills).

## Imported for this migration

| Skill | Source registry entry | Upstream | Commit | License | Modifications |
|---|---|---|---|---|---|
| `folder-structure` | `manavportfolio/rull-book` (local) | Manav Tyagi | - | © Manav Tyagi. All rights reserved (per `SKILL.md`) | None |
| `gravitas` | `udaysharmadev/Gravitas` (github) | GRAVITAS Contributors | `8fb39476533275a7dab36b7e01b7884b6ec1acbe` | MIT | None |
| `project-licensing` | `manavportfolio/rull-book` (local) | Manav Tyagi | - | CC BY-NC 4.0 (per `SKILL.md`) | None |
| `unslop` | `heydamir/unslop` (github) | Damir Sokolovsky | `3e8d27c9469ea62fd28fff3a03a9c76f47e3d174` | CC BY 4.0 | None |
| `hallmark` | `Nutlope/hallmark` (github) | Hallmark contributors | `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | MIT | None |

## Pre-existing (kept, not used by the TaskFlow UI)

| Skill | Source registry entry | Upstream | License | Modifications |
|---|---|---|---|---|
| `prism` | `manavportfolio/rull-book` (local) | David Haz - React Bits | MIT + Commons Clause v1.0 | None vs. book |
| `light-tunnel` | `manavportfolio/rull-book` (local) | David Haz - React Bits | MIT + Commons Clause v1.0 | None vs. book |

## Why selective import instead of `sync-skills.mjs`

The central `scripts/sync-skills.mjs` has no per-skill filter: `--apply` copies **all** skills
into every project. The migration requires only the relevant skills, so the five directories
were copied individually from the book, preserving their exact structure and files. The
project copies can still be overwritten by a future full sync - that is expected by design.

## Verification command

```bash
# Compare a project skill with the central book copy
diff -rq "/path/to/MP-Design-Rull-Book/skills/<skill>" "skills/<skill>"
```

Full license index: [`../THIRD-PARTY-LICENSES.md`](../THIRD-PARTY-LICENSES.md).
