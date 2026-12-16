// The header drawn from its data (types/header.ts) with the classes, ids and settings of Elementor's header layout,
// so the theme's styles and public/wp/js/app.js (sticky bar, mega menus, menu popup) work on it unchanged.
import type { Header, HeaderButton, HeaderIcon, HeaderText, MegaCard, MegaHero, MegaPanel, NavItem, StripGroup } from '@/types/header';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const text = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const opt = (name: string, value?: string) => (value === undefined ? '' : ` ${name}="${esc(value)}"`);

const BACKGROUND = '{"background_background":"classic"}';
const PANEL = '{"background_background":"classic","position":"absolute"}';

function box(id: string, level: 'parent' | 'child', classes: string[], inside: string, o: { settings?: string; href?: string; after?: string[] } = {}): string {
  const tag = o.href === undefined ? 'div' : 'a';
  const cls = ['elementor-element', `elementor-element-${id}`, 'e-con-full', ...classes, 'e-flex', 'e-con', `e-${level}`, ...(o.after ?? [])];
  return `<${tag} class="${cls.join(' ')}" data-e-type="container" data-element_type="container" data-id="${id}"${opt('data-settings', o.settings)}${opt('href', o.href)}>${inside}</${tag}>`;
}

function widget(id: string, type: string, inside: string, extra: string[] = []): string {
  const cls = ['elementor-element', `elementor-element-${id}`, ...extra, 'elementor-widget', `elementor-widget-${type}`];
  return `<div class="${cls.join(' ')}" data-e-type="widget" data-element_type="widget" data-id="${id}" data-widget_type="${type}.default">${inside}</div>`;
}

const line = (t: { text: string; href?: string; bare?: true }) => {
  const inside = t.href === undefined ? text(t.text) : `<a href="${esc(t.href)}">${text(t.text)}</a>`;
  return t.bare ? inside : `<p>${inside}</p>`;
};
const textWidget = (t: HeaderText) => widget(t.id, 'text-editor', line(t));

function iconWidget(i: HeaderIcon): string {
  const inside = i.href === undefined
    ? `<div class="elementor-icon">${i.icon}</div>`
    : `<a class="elementor-icon" href="${esc(i.href)}"${opt('rel', i.rel)}${opt('target', i.target)}>${i.icon}</a>`;
  return widget(i.id, 'icon', `<div class="elementor-icon-wrapper">${inside}</div>`, ['elementor-view-default']);
}

const group = (g: StripGroup) =>
  box(g.id, 'child', g.hidden, g.items.map((item) => (item.kind === 'text' ? textWidget(item) : iconWidget(item))).join(''));

function hero(h: MegaHero): string {
  const photo = h.photo ? `<img alt="${esc(h.photo.alt)}" class="imk-mega__hero-img" decoding="async" loading="lazy" src="${esc(h.photo.src)}"/>` : '';
  return (
    `<a class="imk-mega__hero${h.plain ? ' imk-mega__hero--plain' : ''}" href="${esc(h.href)}">${photo}<span class="imk-mega__hero-body">` +
    (h.eyebrow !== undefined ? `<span class="imk-mega__eyebrow">${text(h.eyebrow)}</span>` : '') +
    `<span class="imk-mega__hero-title">${text(h.title)}</span><span class="imk-mega__hero-text">${text(h.text)}</span>` +
    `<span class="imk-mega__btn">${text(h.button)}</span></span></a>`
  );
}

const card = (c: MegaCard) =>
  `<a class="imk-mega__item" href="${esc(c.href)}"><img alt="${esc(c.thumb.alt)}" class="imk-mega__thumb" decoding="async" loading="lazy" src="${esc(c.thumb.src)}"/>` +
  `<span class="imk-mega__item-body"><span class="imk-mega__item-title">${text(c.title)}${c.tag !== undefined ? `<em>${text(c.tag)}</em>` : ''}${c.arrow}</span>` +
  `<span class="imk-mega__item-text">${text(c.text)}</span></span></a>`;

const panel = (p: MegaPanel) =>
  box(
    p.id,
    'child',
    ['mega-menu', 'elementor-hidden-tablet', 'elementor-hidden-mobile'],
    `<div class="${['imk-mega', ...p.modifiers].join(' ')}">${p.lead ? hero(p.lead) : ''}` +
      `<div class="${['imk-mega__list', 'imk-mega__list--cards', ...p.list.modifiers].join(' ')}" style="--n:${esc(p.list.columns)}">` +
      `${p.list.cards.map(card).join('')}${p.list.trailing ? hero(p.list.trailing) : ''}</div></div>`,
    { settings: PANEL, after: ['imk-mega-wrap'] },
  );

function navItem(n: NavItem): string {
  const label = widget(n.ids.label, 'text-editor', line({ text: n.label, href: n.labelHref, bare: n.labelBare }));
  const arrow = n.arrow !== undefined && n.ids.arrow ? widget(n.ids.arrow, 'icon', `<div class="elementor-icon-wrapper"><div class="elementor-icon">${n.arrow}</div></div>`, ['elementor-view-default']) : '';
  const link = box(n.ids.link, 'child', ['nav-link'], label + arrow);
  return box(n.ids.item, 'child', ['nav-item-has-mega', ...(n.home ? ['home-get-prefix'] : [])], link + (n.panel ? panel(n.panel) : ''), { href: n.href });
}

const button = (b: HeaderButton, extra: string[]) =>
  widget(
    b.id,
    'button',
    `<a class="elementor-button elementor-button-link elementor-size-sm" href="${esc(b.href)}"><span class="elementor-button-content-wrapper">` +
      `${b.icon !== undefined ? `<span class="elementor-button-icon">${b.icon}</span>` : ''}<span class="elementor-button-text">${text(b.label)}</span></span></a>`,
    extra,
  );

/** The whole header element */
export function headerHtml(h: Header): string {
  const strip = box(h.strip.id, 'parent', h.strip.hidden, h.strip.groups.map(group).join(''), { settings: BACKGROUND });
  const b = h.bar;
  const logo = box(b.ids.logoLink, 'child', ['site-logo'], widget(b.ids.logo, 'image', b.logo.svg), { href: b.logo.href });
  const nav = box(b.ids.nav, 'child', ['custom-nav', 'elementor-hidden-tablet', 'elementor-hidden-mobile'], b.nav.map(navItem).join(''));
  const bar = box(
    b.ids.box,
    'parent',
    ['she-header-yes'],
    logo +
      nav +
      button(b.estimate, ['elementor-hidden-tablet', 'elementor-hidden-mobile']) +
      button(b.menu, ['elementor-tablet-align-right', 'elementor-hidden-widescreen', 'elementor-hidden-desktop']),
    { settings: b.settings },
  );
  return (
    `<header class="elementor elementor-${h.layoutId} elementor-location-header" data-elementor-id="${h.layoutId}" ` +
    `data-elementor-post-type="elementor_library" data-elementor-type="header">${strip}${bar}</header>`
  );
}
