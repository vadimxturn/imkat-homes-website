#!/usr/bin/env node
// Writes the texts and addresses of the header menu, phone menu and footer into content/settings/menus.json (main site and
// office sites) and menus-reno.json, read from content/wp/shell.json and shell-reno.json. The site puts what is changed in
// these files into its menus (lib/html/menuFields.mjs, which also says how the files are written).
//
//   node scripts/extract-menus.mjs                     write a file that is missing; existing files are not touched
//   node scripts/extract-menus.mjs --check             list the values that differ from the shell (edits), and fail when
//                                                      the items of a file are not those of the shell
//   node scripts/extract-menus.mjs --reset main|reno   write that file again from the shell; its edits are lost
//
// After a change of the menus in a shell file run --check. When an item was added, removed, moved or renamed there, note
// the edits it lists, run --reset for that site, and put the edits back.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { menuEdits, readMenus, writeMenus } from '../lib/html/menuFields.mjs';
import { withBothAdus } from '../lib/menu.js';

const json = (f) => JSON.parse(readFileSync(f, 'utf8'));
const SITES = {
  // the main menu lists both kinds of ADU (lib/menu.js), as on the site
  main: { shell: 'content/wp/shell.json', file: 'content/settings/menus.json', prefix: '', as: withBothAdus },
  reno: { shell: 'content/wp/shell-reno.json', file: 'content/settings/menus-reno.json', prefix: 'reno:', as: (s) => s },
};
const [mode, only] = process.argv.slice(2);
if ((mode && !['--check', '--reset'].includes(mode)) || (mode === '--reset' && !SITES[only])) {
  console.error('usage: node scripts/extract-menus.mjs [--check | --reset main|reno]');
  process.exit(2);
}

/** Every item with other values, to prove that each can be written and read again */
const changed = (v, k) => {
  if (Array.isArray(v)) return v.map((x) => changed(x));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([key, x]) => [key, changed(x, key)]));
  if (k === 'address') return v.startsWith('/') ? `/x${v}` : v.replace(/^http:/, 'https:').replace(/(\?|$)/, 'x$1');
  return ['text', 'tag', 'eyebrow', 'description', 'button'].includes(k) ? `${v} & "x"` : v;
};
/** The values without the ids, which are made from the texts */
const values = (menus) => JSON.stringify(menus, (k, v) => (k === 'id' ? undefined : v));

let failed = false;
for (const [site, { shell: from, file, prefix, as }] of Object.entries(SITES)) {
  const shell = as(json(from));
  const menus = readMenus(shell, prefix, from);
  const other = changed(menus);
  const written = writeMenus(shell, prefix, menuEdits(shell, prefix, other, file));
  if (values(readMenus(written, prefix, from)) !== values(other)) {
    console.error(`${from}: not every value can be written and read again`);
    process.exit(1);
  }
  if (mode === '--reset' ? site === only : !existsSync(file) && mode !== '--check') {
    writeFileSync(file, JSON.stringify(menus, null, 2) + '\n');
    console.log(`${file}: written`);
    continue;
  }
  if (!existsSync(file)) { console.error(`${file}: missing`); failed = true; continue; }
  try {
    const edits = Object.entries(menuEdits(shell, prefix, json(file), file)).flatMap(([place, list]) => list.map((e) => `  ${place}: "${e.was}" is now "${e.now}"`));
    console.log(edits.length ? `${file}: differs from the shell\n${[...new Set(edits)].join('\n')}` : `${file}: matches the shell`);
  } catch (e) {
    console.error(e.message);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
