// The site headers as data (types/header.ts), read from the captured header layouts in content/wp/shell*.json, which
// session A's tools still edit (menus, mega-menu panels). The nav items, panels and cards are read in order, so adding
// or removing one needs no change here. Each header is drawn again and compared with what it was read from: the build
// stops if a change there is something the data cannot describe.
import { attr, decode, elementAt, inner, plain } from '@/lib/html/elements';
import { sameMarkup } from '@/lib/html/sameMarkup';
import { headerHtml } from '@/lib/render/header';
import type { Header, HeaderButton, HeaderIcon, HeaderText, MegaCard, MegaHero, MegaPanel, NavItem, StripGroup } from '@/types/header';

const BREAKPOINTS = ['widescreen', 'desktop', 'tablet', 'mobile'];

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

const classes = (el: string) => (attr(el, 'class') ?? '').split(/\s+/).filter(Boolean);
const idOf = (el: string) => attr(el, 'data-id') ?? '';
const hiddenOf = (el: string) => classes(el).filter((c) => c.startsWith('elementor-hidden-'));
const isWidget = (el: string, type: string) => classes(el).includes(`elementor-widget-${type}`);
const SVG = /<svg\b[\s\S]*?<\/svg>/;
const svg = (html: string) => html.match(SVG)?.[0];

function textOf(widget: string): HeaderText {
  const a = widget.match(/<a\b[^>]*>([\s\S]*?)<\/a>/);
  const href = a && attr(a[0], 'href');
  const bare = !/<p\b/.test(widget);
  return { id: idOf(widget), text: plain(a ? a[1]! : inner(widget)), ...(href != null && { href: decode(href) }), ...(bare && { bare: true as const }) };
}

function iconOf(widget: string): HeaderIcon {
  const a = widget.match(/<a class="elementor-icon"[^>]*>/)?.[0];
  const [href, rel, target] = a ? [attr(a, 'href'), attr(a, 'rel'), attr(a, 'target')] : [];
  return {
    id: idOf(widget),
    icon: svg(widget) ?? '',
    ...(href !== undefined && { href: decode(href) }),
    ...(rel !== undefined && { rel }),
    ...(target !== undefined && { target }),
  };
}

function heroOf(a: string): MegaHero {
  const img = a.match(/<img\b[^>]*>/)?.[0];
  const span = (cls: string) => a.match(new RegExp(`<span class="${cls}">([\\s\\S]*?)</span>`))?.[1];
  const eyebrow = span('imk-mega__eyebrow');
  return {
    href: decode(attr(a, 'href') ?? ''),
    plain: classes(a).includes('imk-mega__hero--plain'),
    ...(img && { photo: { src: decode(attr(img, 'src') ?? ''), alt: decode(attr(img, 'alt') ?? '') } }),
    ...(eyebrow !== undefined && { eyebrow: plain(eyebrow) }),
    title: plain(span('imk-mega__hero-title') ?? ''),
    text: plain(span('imk-mega__hero-text') ?? ''),
    button: plain(span('imk-mega__btn') ?? ''),
  };
}

function cardOf(a: string): MegaCard {
  const img = a.match(/<img\b[^>]*>/)?.[0] ?? '';
  const title = a.match(/<span class="imk-mega__item-title">([\s\S]*?)<\/span>/)?.[1] ?? '';
  const tag = title.match(/<em>([\s\S]*?)<\/em>/)?.[1];
  return {
    href: decode(attr(a, 'href') ?? ''),
    thumb: { src: decode(attr(img, 'src') ?? ''), alt: decode(attr(img, 'alt') ?? '') },
    title: plain(title.replace(/<em>[\s\S]*?<\/em>/, '').replace(SVG, '')),
    ...(tag !== undefined && { tag: plain(tag) }),
    arrow: svg(title) ?? '',
    text: plain(a.match(/<span class="imk-mega__item-text">([\s\S]*?)<\/span>/)?.[1] ?? ''),
  };
}

function panelOf(wrap: string): MegaPanel {
  const [mega] = children(wrap);
  const parts = children(mega ?? '');
  const list = parts.find((p) => classes(p).includes('imk-mega__list')) ?? '';
  const lead = parts.find((p) => classes(p).includes('imk-mega__hero'));
  const inList = children(list);
  const last = inList[inList.length - 1];
  const trailing = last && classes(last).includes('imk-mega__hero') ? last : undefined;
  return {
    id: idOf(wrap),
    modifiers: classes(mega ?? '').filter((c) => c !== 'imk-mega'),
    ...(lead && { lead: heroOf(lead) }),
    list: {
      modifiers: classes(list).filter((c) => c !== 'imk-mega__list' && c !== 'imk-mega__list--cards'),
      columns: attr(list, 'style')?.match(/--n:\s*([^;]+)/)?.[1]?.trim() ?? '',
      cards: inList.filter((c) => classes(c).includes('imk-mega__item')).map(cardOf),
      ...(trailing && { trailing: heroOf(trailing) }),
    },
  };
}

function navItemOf(item: string): NavItem {
  const [link, wrap] = children(item);
  const [label, arrow] = children(link ?? '');
  const labelText = textOf(label ?? '');
  const href = item.startsWith('<a') ? attr(item, 'href') : undefined;
  return {
    ids: { item: idOf(item), link: idOf(link ?? ''), label: labelText.id, ...(arrow && { arrow: idOf(arrow) }) },
    label: labelText.text,
    ...(href !== undefined && { href: decode(href) }),
    ...(labelText.href !== undefined && { labelHref: labelText.href }),
    ...(labelText.bare && { labelBare: true as const }),
    home: classes(item).includes('home-get-prefix'),
    ...(arrow && { arrow: svg(arrow) ?? '' }),
    ...(wrap && { panel: panelOf(wrap) }),
  };
}

function buttonOf(widget: string): HeaderButton {
  const a = widget.match(/<a\b[^>]*>/)?.[0] ?? '';
  const icon = widget.match(/<span class="elementor-button-icon">\s*(<svg\b[\s\S]*?<\/svg>)/)?.[1];
  return {
    id: idOf(widget),
    label: plain(widget.match(/<span class="elementor-button-text">([\s\S]*?)<\/span>/)?.[1] ?? ''),
    href: decode(attr(a, 'href') ?? ''),
    ...(icon !== undefined && { icon }),
  };
}

// What the header leaves out: the class a script adds on scroll, WP Rocket's lazy-render mark (lib/render/polish.ts
// removes it from every page anyway)
const withoutScriptMarks = (html: string) =>
  html.replace(/ data-wpr-lazyrender="[^"]*"/g, '').replace(/ class="([^"]*)"/g, (_, c: string) => ` class="${c.split(/\s+/).filter((x) => x && x !== 'e-lazyloaded').join(' ')}"`);

/** The header in this captured header element: its last strip and bar, the copies WordPress hid at every width left out */
export function readHeader(raw: string, where: string): Header {
  const root = raw.trim();
  const fail = (what: string): never => {
    throw new Error(`${where}: ${what}`);
  };
  const parents = children(root);
  if (parents.length < 2) fail('no top strip and bar');
  const [stripEl, barEl] = parents.slice(-2) as [string, string];
  for (const hidden of parents.slice(0, -2)) {
    if (!BREAKPOINTS.every((b) => classes(hidden).includes(`elementor-hidden-${b}`))) fail(`a visible part (${idOf(hidden)}) before the strip and bar`);
  }
  const groups: StripGroup[] = children(stripEl).map((g) => ({
    id: idOf(g),
    hidden: hiddenOf(g),
    items: children(g).map((w) => (isWidget(w, 'icon') ? { kind: 'icon' as const, ...iconOf(w) } : { kind: 'text' as const, ...textOf(w) })),
  }));
  const barParts = children(barEl);
  const logoLink = barParts.find((p) => classes(p).includes('site-logo')) ?? fail('no logo');
  const nav = barParts.find((p) => classes(p).includes('custom-nav')) ?? fail('no nav');
  const buttons = barParts.filter((p) => isWidget(p, 'button'));
  if (barParts.length !== 4 || buttons.length !== 2) fail('a bar that is not logo, nav and two buttons');
  const [logoWidget] = children(logoLink);
  const header: Header = {
    layoutId: attr(root, 'data-elementor-id') ?? '',
    strip: { id: idOf(stripEl), hidden: hiddenOf(stripEl), groups },
    bar: {
      ids: { box: idOf(barEl), logoLink: idOf(logoLink), logo: idOf(logoWidget ?? ''), nav: idOf(nav) },
      settings: decode(attr(barEl, 'data-settings') ?? ''),
      logo: { href: decode(attr(logoLink, 'href') ?? ''), svg: svg(logoWidget ?? '') ?? '' },
      nav: children(nav).map(navItemOf),
      estimate: buttonOf(buttons[0]!),
      menu: buttonOf(buttons[1]!),
    },
  };
  const open = root.match(/^<header\b[^>]*>/)?.[0] ?? '';
  sameMarkup(headerHtml(header), withoutScriptMarks(`${open}${stripEl}${barEl}</header>`), where);
  return header;
}

function withHome(h: Header, home?: string): Header {
  return home ? { ...h, bar: { ...h.bar, logo: { ...h.bar.logo, href: home } } } : h;
}

/** A captured shell with each header layout in it drawn from its data; `home` replaces the logo's link */
export function drawnHeaders<S extends { parts: Record<string, string> }>(shell: S, where: string, home?: string): S {
  const parts = Object.fromEntries(
    Object.entries(shell.parts).map(([key, html]) =>
      html.includes('elementor-location-header') ? [key, headerHtml(withHome(readHeader(html, `${where} ${key}`), home))] : [key, html],
    ),
  );
  return { ...shell, parts };
}
