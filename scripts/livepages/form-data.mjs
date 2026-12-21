// A form widget's <form> as data (types/form.ts), read by the site's own reader (lib/data/elementor.ts), with the
// markup the site draws from that data (lib/render/form.ts), so scripts/livepages/blocks.py can check they agree.
// Reads ["<form …>", …] on stdin, prints [{ form, html }, …].
import fs from 'node:fs';
import './site-imports.mjs';

const { readForm } = await import('@/lib/data/elementor');
const { formHtml } = await import('@/lib/render/form');
const out = JSON.parse(fs.readFileSync(0, 'utf8')).map((el, i) => {
  const form = readForm(el, `form ${i + 1}`);
  return { form, html: formHtml(form) };
});
fs.writeFileSync(1, JSON.stringify(out));
