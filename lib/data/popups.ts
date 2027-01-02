// The popups as data, read from the captured popups in content/wp/shell*.json (still edited by session A's tools) and
// drawn again; the build stops if a popup is something its data cannot describe: the phone menu (types/header.ts) and
// the Elementor popups with their forms (types/elementor.ts, types/form.ts).
import { attr, decode, elementAt, inner, plain } from '@/lib/html/elements';
import { sameMarkup } from '@/lib/html/sameMarkup';
import { phoneMenuHtml } from '@/lib/render/phoneMenu';
import { popupHtml } from '@/lib/render/elementor';
import { readPopup } from '@/lib/data/elementor';
import type { PhoneMenu } from '@/types/header';

const SVG = /<svg\b[\s\S]*?<\/svg>/;

function children(element: string): string[] {
  const out: string[] = [];
  let rest = inner(element);
  for (;;) {
    const at = rest.search(/<[a-z]/i);
    if (at < 0) return out;
    const child = elementAt(rest, at);
    if (!child) return out;
    out.push(child);
    rest = rest.slice(at + child.length);
  }
}
const link = (a: string) => ({ label: plain(a), href: decode(attr(a, 'href') ?? '') });

/** The phone menu in this captured popup */
export function readPhoneMenu(raw: string, where: string): PhoneMenu {
  const root = raw.trim();
  const top = root.match(/<div class="imk-menu__top">[\s\S]*?<\/a>\s*<a\b[\s\S]*?<\/a>\s*<\/div>/)?.[0] ?? '';
  const [logoA, closeA] = children(top);
  const nav = root.match(/<nav class="imk-menu__nav"[\s\S]*?<\/nav>/)?.[0] ?? '';
  const ctas = root.match(/<div class="imk-menu__ctas">([\s\S]*?)<\/div>/)?.[0] ?? '';
  const menu: PhoneMenu = {
    popupId: attr(root, 'data-elementor-id') ?? '',
    logo: { href: decode(attr(logoA ?? '', 'href') ?? ''), svg: logoA?.match(SVG)?.[0] ?? '' },
    close: { href: decode(attr(closeA ?? '', 'href') ?? ''), label: decode(attr(closeA ?? '', 'aria-label') ?? ''), icon: closeA?.match(SVG)?.[0] ?? '' },
    nav: children(nav).map((item) => {
      if (!item.startsWith('<details')) return link(item);
      const summary = item.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/)?.[1] ?? '';
      return {
        label: plain(summary.replace(/<span class="imk-menu__chev">[\s\S]*?<\/span>/, '')),
        chevron: summary.match(SVG)?.[0] ?? '',
        links: [...item.matchAll(/<a class="imk-menu__sub"[^>]*>[\s\S]*?<\/a>/g)].map((m) => link(m[0])),
      };
    }),
    ctas: children(ctas).map((a) => {
      const icon = a.match(SVG)?.[0];
      return {
        label: plain(icon ? (a.match(/<span>([\s\S]*?)<\/span>/)?.[1] ?? '') : inner(a)),
        href: decode(attr(a, 'href') ?? ''),
        dark: (attr(a, 'class') ?? '').includes('imk-menu__cta--dark'),
        ...(icon !== undefined && { icon }),
      };
    }),
  };
  sameMarkup(phoneMenuHtml(menu), root, where);
  return menu;
}

// Phone menu "ADU Models" group: one "All ADU Models" link on top, pointing at the models page of the same site (owner, 2027-01-01)
/** The phone menu popup html with an "All ADU Models" link (applied in lib/content.js after the menu edits) */
export function withModelLinks(html: string): string {
  if (!html.includes('class="imk-menu"')) return html;
  return phoneMenuHtml(addModels(readPhoneMenu(html, 'phone menu (models)')));
}
function addModels(menu: PhoneMenu): PhoneMenu {
  return {
    ...menu,
    nav: menu.nav.map((item) => {
      if (!('links' in item) || !/models/i.test(item.label)) return item;
      const bed = item.links.find((l) => /bedroom/i.test(l.label));
      if (!bed) return item;
      const prefix = bed.href.replace(/[^/]*-bedroom[^/]*\/?$/, '');
      const href = `${prefix}adu-models/`;
      if (item.links.some((l) => l.href === href)) return item;
      return { ...item, links: [{ label: 'All ADU Models', href }, ...item.links] };
    }),
  };
}

/** A captured shell with each converted popup drawn from its data */
export function drawnPopups<S extends { popups: Record<string, string> }>(shell: S, where: string): S {
  const popups = Object.fromEntries(
    Object.entries(shell.popups).map(([key, html]) =>
      html.includes('class="imk-menu"')
        ? [key, phoneMenuHtml(readPhoneMenu(html, `${where} popup ${key}`))]
        : [key, popupHtml(readPopup(html, `${where} popup ${key}`))],
    ),
  );
  return { ...shell, popups };
}
