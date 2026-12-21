#!/usr/bin/env node
/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * Static quality gate for the vanilla frontend (zero dependencies).
 * Checks: ES-module import graph, asset references, React leftovers,
 * duplicate ids, owner markers and CSS link coverage.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FRONTEND = path.join(ROOT, 'frontend');
const INDEX = path.join(ROOT, 'index.html');
const MARKER = 'MP-OWNER-MARKER:6e78a41e3bb9b320';
const errors = [];
const warnings = [];

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

const files = walk(FRONTEND);
const jsFiles = files.filter((file) => file.endsWith('.js'));
const cssFiles = files.filter((file) => file.endsWith('.css'));
const htmlFiles = [...files.filter((file) => file.endsWith('.html')), INDEX];

/* 1. Import graph */
for (const file of jsFiles) {
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) {
    const resolved = path.resolve(path.dirname(file), match[1]);
    if (!fs.existsSync(resolved)) {
      errors.push(`Missing import: ${path.relative(ROOT, file)} -> ${match[1]}`);
    }
  }
}

/* 2. Asset references (document-root paths and frontend-relative paths) */
const assetPattern =
  /(?:\.\/|\/)((?:frontend\/)?assets\/[A-Za-z0-9_./-]+\.(?:png|jpg|jpeg|svg|webp|woff2|ico))/g;
for (const file of [...htmlFiles, ...cssFiles, ...jsFiles]) {
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(assetPattern)) {
    const ref = match[1];
    const resolved = ref.startsWith('frontend/')
      ? path.join(ROOT, ref)
      : path.join(FRONTEND, ref);
    if (!fs.existsSync(resolved)) {
      errors.push(`Missing asset: ${path.relative(ROOT, file)} -> ${ref}`);
    }
  }
}

/* 3. React leftovers */
for (const file of [...files, INDEX]) {
  if (!['.js', '.html', '.css'].includes(path.extname(file))) continue;
  const source = fs.readFileSync(file, 'utf8');
  if (/from\s+['"]react(-dom)?['"]/.test(source) || /ReactDOM|React\.createElement|jsx\b/.test(source)) {
    errors.push(`React leftover in ${path.relative(ROOT, file)}`);
  }
}

/* 4. HTML checks */
for (const file of htmlFiles) {
  const source = fs.readFileSync(file, 'utf8');
  const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length) {
    errors.push(`Duplicate ids in ${path.basename(file)}: ${[...new Set(duplicates)].join(', ')}`);
  }
  if (!source.includes('<!doctype html>')) errors.push(`${path.basename(file)} missing doctype`);
  if (!source.includes('lang="en"')) errors.push(`${path.basename(file)} missing lang attribute`);
}

/* 5. Owner markers (vendor/ holds third-party code with its own copyright header) */
for (const file of [...jsFiles, ...cssFiles, ...htmlFiles]) {
  if (path.relative(FRONTEND, file).split(path.sep)[0] === 'vendor') continue;
  if (!fs.readFileSync(file, 'utf8').includes(MARKER)) {
    errors.push(`Missing owner marker: ${path.relative(ROOT, file)}`);
  }
}

/* 6. CSS coverage: every stylesheet linked from the root document */
const indexHtml = fs.readFileSync(INDEX, 'utf8');
const linked = [...indexHtml.matchAll(/href="\.\/([^"]+\.css)"/g)].map((match) => match[1]);
for (const link of linked) {
  if (!fs.existsSync(path.join(ROOT, link))) errors.push(`Linked stylesheet missing: ${link}`);
}
for (const file of cssFiles) {
  const rel = `frontend/${path.relative(FRONTEND, file).split(path.sep).join('/')}`;
  if (!linked.includes(rel)) warnings.push(`Stylesheet not linked from index.html: ${rel}`);
}

/* Report */
for (const warning of warnings) console.warn(`warn  ${warning}`);
if (errors.length) {
  for (const error of errors) console.error(`fail  ${error}`);
  console.error(`\n${errors.length} problem(s) found.`);
  process.exit(1);
}
console.log(
  `OK: ${jsFiles.length} JS modules, ${cssFiles.length} CSS files, ${htmlFiles.length} HTML document(s) - imports, assets, markers and ids valid.`,
);
