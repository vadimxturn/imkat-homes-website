// The inside of each widget of the live city pages, drawn from its data with the live markup (classes, attributes,
// drawings), so the live page styles apply. scripts/extract-city-pages.py checks with the same drawing (in Python)
// that every copied widget comes out of its data unchanged. The widget wrappers are components
// (components/sections/city-live/widgets.tsx).
import { calculatorHtml } from '@/lib/calculator/markup';
import { leadingCounties } from '@/lib/calculator/fromCompact';
import { PRESETS, START_SIZE } from '@/lib/calculator/pricing';
import type {
  AccordionData,
  ButtonData,
  CalculatorData,
  CardIcons,
  CityCard,
  Html,
  CityDirectoryData,
  CityProjectsData,
  CounterData,
  HeadingData,
  IconBoxData,
  IconData,
  IconListData,
  ImageData,
  LinkTo,
  MapData,
  ModelsData,
  Photo,
  PhoneProjectCard,
  PhoneProjectGrid,
  PhoneProjectIcons,
  ProjectCard,
  ProjectGridData,
} from '@/types/cityPageWidgets';

export const esc = (s: string | number) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const attrs = (pairs: [string, string | number | boolean | undefined][]) =>
  pairs.map(([k, v]) => (v === undefined || v === false ? '' : v === true ? ` ${k}` : ` ${k}="${esc(v)}"`)).join('');

export function photo(p: Photo): string {
  return `<img${attrs([
    ['src', p.src],
    ['alt', p.alt],
    ['width', p.width],
    ['height', p.height],
    ['class', p.className],
    ['srcset', p.srcset],
    ['sizes', p.sizes],
    ['decoding', p.decoding],
    ['loading', p.loading],
    ['fetchpriority', p.fetchpriority],
    ['title', p.title],
  ])}/>`;
}

const HEADING_CLASS = 'elementor-heading-title elementor-size-default';
// takes the count-up in place of the figure after it
const STILL = '<span class="elementor-heading-title" aria-hidden="true" style="display:none!important"></span>';
/** `copy`: the phone copy of the page title, a heading for screen readers but not a second <h1> (lib/seo.js singleH1) */
export const heading = (d: HeadingData, copy = false): string =>
  copy
    ? `<div role="heading" aria-level="1" style="text-wrap:balance" class="${HEADING_CLASS}">${d.html}</div>`
    : `${d.still ? STILL : ''}<${d.tag} class="${HEADING_CLASS}">${d.html}</${d.tag}>`;

const linkAttrs = (to: LinkTo) => attrs([['href', to.href], ['target', to.target], ['rel', to.rel]]);

export function image(d: ImageData): string {
  if (d.to) return `<a${linkAttrs(d.to)}>${'photo' in d ? photo(d.photo) : d.svg}</a>`;
  if (!('photo' in d)) return d.svg;
  if (!d.link) return photo(d.photo);
  const a = attrs([
    ['href', d.link.href],
    ['data-elementor-open-lightbox', 'yes'],
    ['data-elementor-lightbox-title', d.link.title],
    ['data-e-action-hash', d.link.actionHash],
  ]);
  return `<a${a}>${photo(d.photo)}</a>`;
}

export function map({ address, zoom }: MapData): string {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=m&z=${zoom}&output=embed&iwloc=near`;
  return `<div class="elementor-custom-embed"><iframe${attrs([['loading', 'lazy'], ['src', src], ['title', address], ['aria-label', address]])}></iframe></div>`;
}

export function button(d: ButtonData): string {
  const a = attrs([
    ['class', `elementor-button ${d.href === undefined ? '' : 'elementor-button-link '}elementor-size-sm${d.animation ? ` elementor-animation-${d.animation}` : ''}`],
    ['href', d.href],
    ['target', d.target],
    ['rel', d.rel],
    ['role', d.href === undefined ? 'button' : undefined],
  ]);
  const icon = d.icon === undefined ? '' : `<span class="elementor-button-icon">${d.icon}</span>`;
  return `<a${a}><span class="elementor-button-content-wrapper">${icon}<span class="elementor-button-text">${d.label}</span></span></a>`;
}

export function iconList(d: IconListData): string {
  const li = d.inline ? 'elementor-icon-list-item elementor-inline-item' : 'elementor-icon-list-item';
  const rows = d.items
    .map((i) => {
      const line = `${i.icon === undefined ? '' : `<span class="elementor-icon-list-icon">${i.icon}</span>`}<span class="elementor-icon-list-text">${i.html}</span>`;
      return `<li class="${li}">${i.to ? `<a${linkAttrs(i.to)}>${line}</a>` : line}</li>`;
    })
    .join('');
  return `<ul class="${d.inline ? 'elementor-icon-list-items elementor-inline-items' : 'elementor-icon-list-items'}">${rows}</ul>`;
}

export function counter(d: CounterData): string {
  const num = attrs([
    ['class', 'elementor-counter-number'],
    ['data-delimiter', d.delimiter],
    ['data-duration', d.duration],
    ['data-from-value', d.from],
    ['data-to-value', d.to],
  ]);
  const tag = d.titleTag ?? 'div';
  const title = d.title === undefined ? '' : `<${tag} class="elementor-counter-title">${d.title}</${tag}>`;
  return (
    `<div class="elementor-counter">${title}<div class="elementor-counter-number-wrapper">` +
    `<span class="elementor-counter-number-prefix">${esc(d.prefix)}</span><span${num}>${esc(d.shown)}</span>` +
    `<span class="elementor-counter-number-suffix">${esc(d.suffix)}</span></div></div>`
  );
}

export function iconBox(d: IconBoxData): string {
  const to = d.to ? linkAttrs(d.to) : '';
  const tag = d.to ? 'a' : 'span';
  const iconLink = d.iconLabel === undefined ? '' : `${to}${attrs([['aria-label', d.iconLabel], ['tabindex', -1]])}`;
  const icon = d.icon === undefined ? '' : `<div class="elementor-icon-box-icon"><${tag} class="elementor-icon"${iconLink}>${d.icon}</${tag}></div>`;
  const title = d.title === undefined ? '' : `<${d.titleTag} class="elementor-icon-box-title"><${tag}${to}>${d.title}</${tag}></${d.titleTag}>`;
  const text = d.description === undefined ? '' : `<p class="elementor-icon-box-description">${d.description}</p>`;
  return `<div class="elementor-icon-box-wrapper">${icon}<div class="elementor-icon-box-content">${title}${text}</div></div>`;
}

export const icon = (d: IconData): string => {
  const tag = d.to ? 'a' : 'div';
  return `<div class="elementor-icon-wrapper"><${tag} class="elementor-icon"${d.to ? linkAttrs(d.to) : ''}>${d.svg}</${tag}></div>`;
};

export const shortcode = (html: string) => `<div class="elementor-shortcode">${html}</div>`;

export const reviews = (): string => shortcode('');

export function models(d: ModelsData): string {
  const tabs = d.tabs.map((t) => `<li${attrs([['class', t.active ? 'active' : undefined], ['data-bedroom', t.bedroom]])}>${esc(t.label)}</li>`).join('');
  return shortcode(`<div class="models-wrapper" data-count="${esc(d.count)}" id="models-wrapper"><ul id="models-tabs">${tabs}</ul><div class="models-grid" id="models-grid"></div></div>`);
}

export function card(d: ProjectCard, shared: CardIcons): string {
  const i = { ...shared, ...d.icons };
  const href = esc(d.href);
  const facts = d.facts.map((f) => `<div class="${esc(f.kind)}">${i[f.kind]}<p>${esc(f.text)}</p></div>`).join('');
  return (
    `<div class="project-item"><div class="project-image"><a href="${href}">${photo(d.photo)}${photo(d.hover)}</a></div>` +
    `<div class="project-details-tab"><a href="${href}"><div class="project-title-tab"><h2 class="project-title">${esc(d.title)}</h2>${i.arrow}</div>` +
    `<div class="project-location">${i.location}<p>${esc(d.location)}</p></div><div class="project-meta">${facts}</div></a></div></div>`
  );
}

export function phoneCard(c: PhoneProjectCard, shared: PhoneProjectIcons): string {
  const i = { ...shared, ...c.icons };
  return (
    `<div class="project-item-mg"><div class="project-image-mg"><a href="${esc(c.href)}">${photo(c.photo)}</a></div><div class="project-details-mg">` +
    `<div class="project-title-row-mg"><h3 class="project-title-mg"><a href="${esc(c.href)}">${esc(c.title)}</a></h3>` +
    `<a aria-label="${esc(i.arrowLabel)}" class="project-arrow-mg" href="${esc(c.href)}">${i.arrow}</a></div>` +
    `<div class="project-location-mg">${i.location}<p>${esc(c.location)}</p></div><div class="project-meta-mg">` +
    c.facts.map((t, n) => `<span class="meta-item-mg">${i.facts[n]} ${esc(t)}</span>`).join('') +
    '</div></div></div>'
  );
}

function phoneGrid(d: PhoneProjectGrid): string {
  const cards = d.cards.map((c) => phoneCard(c, d.icons)).join('');
  return (
    `<div class="projects-mobile-grid-container" data-initial-count="${esc(d.initialCount)}" data-page="${esc(d.page)}" data-per-page="${esc(d.perPage)}" data-total="${esc(d.total)}">` +
    `<div class="projects-wrapper-new layout-mobile-grid" id="${esc(d.listId)}">${cards}</div>` +
    `<div class="load-more-mg-wrap"><button class="load-more-mg-btn" id="${esc(d.buttonId)}" type="button">${esc(d.button)}</button></div></div>`
  );
}

export const projectGrid = (d: ProjectGridData): string =>
  shortcode(`<div class="projects-wrapper">${d.cards.map((c) => card(c, d.icons)).join('')}</div>${d.phone ? phoneGrid(d.phone) : ''}`);

export function cityProjects(d: CityProjectsData): string {
  const i = d.icons;
  const cards = d.cards.map((c) => `<div class="project-card-wrap${c.hidden ? ' is-hidden' : ''}" data-project-id="${esc(c.id ?? '')}">${card(c, i)}</div>`).join('');
  const more = d.more
    ? `<div class="city-region-projects__more-wrap"><button class="city-region-projects__more" data-remaining="${esc(d.more.remaining)}" type="button">` +
      `<span class="city-region-projects__more-label">${esc(d.more.label)}</span>${i.more}</button></div>`
    : '';
  return shortcode(
    `<section class="city-region-projects" data-initial="${esc(d.initial)}"><div class="city-region-projects__head">` +
      `<h2 class="city-region-projects__title">${esc(d.title)}</h2><div class="city-region-projects__head-right"><p class="city-region-projects__desc">${esc(d.description)}</p>` +
      `<a class="city-region-projects__viewall" href="${esc(d.viewAll.href)}"><span>${esc(d.viewAll.label)}</span>${i.viewAll}</a></div></div>` +
      `<div class="city-region-projects__grid">${cards}</div>${more}</section>`,
  );
}

export function accordion(d: AccordionData): string {
  const items = d.items
    .map((it, n) => {
      const id = `e-n-accordion-item-${it.item}`;
      const summary = attrs([
        ['class', 'e-n-accordion-item-title'],
        ['data-accordion-index', n + 1],
        ['tabindex', n === 0 ? 0 : -1],
        ['aria-expanded', it.open ? 'true' : 'false'],
        ['aria-controls', id],
      ]);
      return (
        `<details id="${id}" class="e-n-accordion-item"${it.open ? ' open' : ''}><summary${summary}>` +
        `<span class="e-n-accordion-item-title-header"><div class="e-n-accordion-item-title-text">${it.question}</div></span>` +
        `<span class="e-n-accordion-item-title-icon"><span class="e-opened">${d.icons.opened}</span><span class="e-closed">${d.icons.closed}</span></span></summary>` +
        `<div role="region" aria-labelledby="${id}" class="elementor-element elementor-element-${it.container} e-con-full e-flex e-con e-child" data-id="${it.container}" data-element_type="container" data-e-type="container">` +
        `<div class="elementor-element elementor-element-${it.widget} elementor-widget elementor-widget-text-editor" data-e-type="widget" data-element_type="widget" data-id="${it.widget}" data-widget_type="text-editor.default">${it.answer}</div></div></details>`
      );
    })
    .join('');
  const schema = d.schema === undefined ? '' : `<script type="application/ld+json">${d.schema}</script>`;
  return `<div class="e-n-accordion" aria-label="${esc(d.label)}">${items}</div>${schema}`;
}

/** The site's calculator (lib/calculator/), starting on the live calculator's choices, like lib/calculator/fromCompact.ts */
export const calculator = (d: CalculatorData): string =>
  shortcode(
    calculatorHtml({
      head: d.head,
      size: d.size || START_SIZE,
      presets: d.presets.length ? d.presets : [...PRESETS],
      county: d.county,
      firstCounties: leadingCounties(d.counties),
    }),
  );

/** A city card of a list: `cls` its classes, `extra` the one of the cards a "Show more" button shows */
export function cityCard(c: CityCard, arrow: Html, cls: string, extra: string): string {
  return (
    `<div class="${cls}${c.extra ? ` ${extra}` : ''}"${attrs([['data-city', c.city]])}>${c.photo ? `<div class="model-city-image">${photo(c.photo)}</div>` : ''}` +
    `<div class="model-city-meta"><div class="model-city-title-wrapper"><h3 class="model-city-title">${esc(c.title)}</h3>` +
    `<div class="model-city-link-wrapper"><a${attrs([['aria-label', c.label]])} href="${esc(c.href)}">${c.arrow ?? arrow}</a></div></div>` +
    (c.description === undefined ? '' : `<div class="model-city-description">${c.description}</div>`) +
    '</div></div>'
  );
}

export function cityDirectory(d: CityDirectoryData): string {
  const i = d.icons;
  const cards = d.cards.map((c) => cityCard(c, i.arrow, 'model-city-item adu-cities-dir__card', 'is-extra')).join('');
  const m = d.more;
  return shortcode(
    `<div class="adu-cities-dir adu-cities-dir--cards"><div class="adu-cities-dir__searchwrap"><label class="adu-cities-dir__search">${i.search}` +
      `<input aria-label="${esc(d.search.label)}" placeholder="${esc(d.search.placeholder)}" type="text"/></label></div>` +
      `<section class="adu-cities-dir__region" data-region="${esc(d.region)}"><div class="adu-cities-dir__grid">${cards}</div>` +
      `<div class="adu-cities-dir__morewrap"><button class="adu-cities-dir__more" data-less="${esc(m.less)}" data-more="${esc(m.more)}" type="button"><span>${esc(m.label)}</span>${i.more}</button></div></section>` +
      `<p class="adu-cities-dir__empty" hidden>${d.empty}</p></div><script type="text/imkat-inline">${d.script}</script>`,
  );
}
