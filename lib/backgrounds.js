import fs from 'node:fs';
import path from 'node:path';
import copies from '@/content/extra/background-sizes.json';

// Section background photos are set in the stylesheets, where every phone used to download the desktop file.
// content/extra/background-sizes.json lists, per photo, its width and the smaller copies WordPress stored next to
// it on S3: [width, [phone copy, width] or 0, [desktop copy, width] or 0].
// image-set(… <n>x) tells the browser the copy stands for the full-size photo, so position and size stay the same.
// Browsers that do not know it skip the line and use the original.
const S3 = 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/';
const URL_ = /url\(\s*(["']?)(https:\/\/imkat-media\.s3\.amazonaws\.com\/wp-content\/uploads\/([^"')]+))\1\s*\)/g;
const PHONE = 1, DESKTOP = 2;

/** the value with its photos replaced by smaller copies, or '' when there is none */
function smaller(value, kind) {
  let found = false;
  const out = value.replace(URL_, (all, _q, _url, file) => {
    const entry = copies[file];
    const copy = entry && (entry[kind] || (kind === PHONE && entry[DESKTOP]));
    if (!copy) return all;
    found = true;
    const [name, width] = copy;
    return `image-set(url("${S3}${file.slice(0, file.lastIndexOf('/') + 1)}${name}") ${+(width / entry[0]).toFixed(4)}x)`;
  });
  return found ? out : '';
}

// "a:b;c:url(data:image/png;base64,…)" -> declarations, without cutting inside brackets or quotes
const declarations = (body) => body.match(/(?:[^;"'(]|"[^"]*"|'[^']*'|\((?:[^()"']|"[^"]*"|'[^']*'|\([^()]*\))*\))+/g) || [];

export function lightBackgrounds(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  return clean.replace(/([^{};]+)\{([^{}]*)\}/g, (all, selector, body) => {
    if (!body.includes(S3) || /^\s*(@|from\b|to\b|\d)/.test(selector)) return all;
    const list = declarations(body);
    const backgrounds = list.filter((d) => /^\s*background/i.test(d));
    const desktop = list.flatMap((d) => {
      const light = /^\s*background/i.test(d) && smaller(d, DESKTOP);
      return light ? [d, light] : [d];
    });
    const phone = backgrounds.map((d) => smaller(d, PHONE) || d);
    let out = desktop.length > list.length ? `${selector}{${desktop.join(';')}}` : all;
    if (phone.some((d, i) => d !== backgrounds[i])) out += `@media (max-width:767px){${selector.trim()}{${phone.join(';')}}}`;
    return out;
  });
}

/** the same for a background in a style="" attribute; site-extra.css uses --imk-phone-bg on phones */
export function lightInline(html) {
  return html.replace(/style=(?:"([^"]*url\([^"]*)"|'([^']*url\([^']*)')/g, (all, double, single) => {
    const style = double ?? single.replace(/"/g, "'");
    const plain = style.replace(/&quot;|&#x27;|&#39;/g, "'");
    const image = plain.match(/url\([^)]*\)/)[0];
    const phone = smaller(image, PHONE);
    if (!phone) return all;
    const desktop = smaller(plain, DESKTOP);
    return `style="${[plain.replace(/;\s*$/, ''), desktop && desktop.replace(/;\s*$/, ''), `--imk-phone-bg:${phone}`].filter(Boolean).join(';').replace(/"/g, "'")}"`;
  });
}

// --- which stylesheets change: those are served from /wp-css/ (app/wp-css), the rest stay plain files ---
const PUBLIC = path.join(process.cwd(), 'public');
const known = new Map();

/** the lighter version of /wp/…/x.css, or null when the file has no heavy background photo */
export function lightCss(href) {
  if (!known.has(href)) {
    let out = null;
    const file = path.join(PUBLIC, href);
    if (/^\/wp\/[\w./-]+\.css$/.test(href) && fs.existsSync(file)) {
      const css = fs.readFileSync(file, 'utf8');
      const light = css.includes(S3) ? lightBackgrounds(css) : css;
      // the file moves to another address, so its relative links need the full one
      if (light.includes('image-set(url("' + S3)) {
        const dir = path.posix.dirname(href);
        out = light.replace(/url\(\s*(["']?)(?![a-z]+:|\/|#|%23)([^"')]+)\1\s*\)/gi, (_, q, u) => `url(${q}${path.posix.join(dir, u)}${q})`);
      }
    }
    known.set(href, out);
  }
  return known.get(href);
}
export const cssHref = (href) => (lightCss(href) ? href.replace(/^\/wp\//, '/wp-css/') : href);

export function lightCssFiles(dir = '/wp') {
  return fs.readdirSync(path.join(PUBLIC, dir), { withFileTypes: true }).flatMap((e) => {
    const href = `${dir}/${e.name}`;
    if (e.isDirectory()) return lightCssFiles(href);
    return e.name.endsWith('.css') && lightCss(href) ? [href] : [];
  });
}

// --- hero photo: a background is only found after the stylesheets are read, so the page announces it up front ---
const heroRules = new Map();

/** every background photo rule of a stylesheet: { media, targets: the sections it is for, url or null } */
function rulesOf(href) {
  if (!heroRules.has(href)) {
    const file = path.join(PUBLIC, href);
    const css = lightCss(href) || (fs.existsSync(file) ? fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '') : '');
    const rules = [];
    const open = [];
    for (const [, head, brace, body] of css.matchAll(/([^{}]*)([{}])(?:([^{}]*)(?=\}))?/g)) {
      if (brace === '}') { open.pop(); continue; }
      open.push(head.trim());
      const image = body && /elementor-element-/.test(head) && body.match(/background(?:-image)?\s*:[^;]*(?:url\([^)]*\)|\bnone\b)[^;]*/gi)?.pop();
      if (image) {
        rules.push({
          media: open.slice(0, -1).filter((h) => h.startsWith('@media')),
          targets: head.split(',').filter((s) => !/:hover/.test(s)).map((s) => ({
            id: s.match(/elementor-element-([0-9a-f]{6,8})\b(?!.*elementor-element-[0-9a-f]{6,8}\b)/)?.[1],
            // the page has to have these: one stylesheet can style the same section differently per page
            needs: (s.replace(/:not\([^)]*\)/g, '').match(/\.[\w-]+/g) || []).map((c) => c.slice(1)).filter((c) => !c.startsWith('elementor-motion-effects')),
          })).filter((t) => t.id),
          url: image.match(/url\(\s*["']?([^"')]+)/)?.[1] || null,
        });
      }
    }
    heroRules.set(href, rules);
  }
  return heroRules.get(href);
}
const fits = (media, width) => media.every((m) => !/min-resolution|orientation|print|height/.test(m)
  && [...m.matchAll(/(min|max)-width:\s*([\d.]+)px/g)].every(([, side, px]) => (side === 'min' ? width >= +px : width <= +px)));

/** the photo behind the first section: [phone, desktop], either may be missing */
export function heroPhotos(hrefs, html, bodyClass = '') {
  const top = html.slice(0, 60000);
  // a real <img> as hero: the browser finds it by itself
  if ((top.match(/<img\b[^>]*fetchpriority="high"[^>]*>/gi) || []).some((t) => +(t.match(/\bheight="(\d+)"/)?.[1] || 999) > 300)) return [];
  const names = new Set(`${bodyClass} ${[...html.matchAll(/class="([^"]*)"/g)].map((m) => m[1]).join(' ')}`.split(/\s+/));
  const ids = [...new Set([...top.matchAll(/data-id="([0-9a-f]{6,8})"/g)].map((m) => m[1]))].slice(0, 6);
  const photos = [390, 1366].map((width) => {
    const found = {};
    for (const href of hrefs) for (const r of rulesOf(href)) if (fits(r.media, width)) for (const t of r.targets) if (t.needs.every((c) => names.has(c))) found[t.id] = r.url;
    // a photo written on the section itself wins over the stylesheets (a project's main photo changed in the CMS)
    for (const id of ids) { const own = top.match(new RegExp(`data-id="${id}"[^>]*\\sstyle="background-image:\\s*url\\('([^']+)'`))?.[1]; if (own) found[id] = own; }
    return found[ids.find((id) => found[id] && /\.(webp|png|jpe?g|avif)$/i.test(found[id]))];
  });
  if (photos[0] || photos[1]) return photos;
  const slide = top.match(/class="slide-bg" style="([^"]*)"/)?.[1];
  return slide ? [slide.match(/--imk-phone-bg:.*?url\('([^']+)/)?.[1], slide.replace(/--imk-phone-bg.*/, '').match(/.*url\('([^']+)/)?.[1]] : [];
}
