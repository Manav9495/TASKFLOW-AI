#!/usr/bin/env node
/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * Stages the deployable static site into dist/:
 *   dist/index.html      <- the root entry document
 *   dist/frontend/**     <- css, js, vendor, assets
 * The repository root is never deployed directly, so docs/, skills/,
 * LICENSES/ and scripts/ stay off the web.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'frontend'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'index.html'), path.join(DIST, 'index.html'));
fs.cpSync(path.join(ROOT, 'frontend'), path.join(DIST, 'frontend'), { recursive: true });

console.log('Staged dist/: index.html + frontend/ (css, js, vendor, assets).');
