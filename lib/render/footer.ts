// The footer drawn from its data (types/footer.ts) with the classes, ids and settings of Elementor's footer layout,
// so the theme's styles and public/wp/js/app.js work on it unchanged.
import { imgTag } from '@/lib/render/gallery';
import type { Footer, FooterColumn, FooterIconLine, FooterLink } from '@/types/footer';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const text = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rel = (r?: string) => (r ? ` rel="${esc(r)}"` : '');

const BACKGROUND = '{"background_background":"classic"}';
const MENU_SETTINGS = '{"layout":"vertical","submenu_icon":{"value":"<i class=\\"fas fa-caret-down\\" aria-hidden=\\"true\\"><\\/i>","library":"fa-solid"}}';

function box(id: string, level: 'parent' | 'child', inside: string, background = false): string {
  const settings = background ? ` data-settings="${esc(BACKGROUND)}"` : '';
  return (
    `<div class="elementor-element elementor-element-${id} e-con-full e-flex e-con e-${level}" data-e-type="container" ` +
    `data-element_type="container" data-id="${id}"${settings}>${inside}</div>`
  );
}

function widget(id: string, type: string, inside: string, extra: string[] = [], settings?: string): string {
  const classes = ['elementor-element', `elementor-element-${id}`, ...extra, 'elementor-widget', `elementor-widget-${type}`].join(' ');
  return (
    `<div class="${classes}" data-e-type="widget" data-element_type="widget" data-id="${id}"` +
    `${settings ? ` data-settings="${esc(settings)}"` : ''} data-widget_type="${type}.default">${inside}</div>`
  );
}

const heading = (id: string, lines: string[]) =>
  widget(id, 'heading', `<h2 class="elementor-heading-title elementor-size-default">${lines.map(text).join('<br>')}</h2>`);

function iconLines(id: string, lines: FooterIconLine[]): string {
  const items = lines.map((line) => {
    const inside = `<span class="elementor-icon-list-icon">${line.icon}</span><span class="elementor-icon-list-text">${text(line.text)}</span>`;
    return `<li class="elementor-icon-list-item">${line.href ? `<a href="${esc(line.href)}"${rel(line.rel)}>${inside}</a>` : inside}</li>`;
  });
  return widget(id, 'icon-list', `<ul class="elementor-icon-list-items">${items.join('')}</ul>`, [
    'elementor-align-start',
    'elementor-icon-list--layout-traditional',
    'elementor-list-item-link-full_width',
  ]);
}

// Elementor draws each menu twice: the list shown, and a dropdown copy kept for narrow screens (hidden here)
function menu(id: string, links: FooterLink[]): string {
  const items = (hidden: boolean) =>
    links
      .map((l) => `<li class="menu-item"><a${rel(l.rel)} href="${esc(l.href)}" class="elementor-item"${hidden ? ' tabindex="-1"' : ''}>${text(l.label)}</a></li>`)
      .join('');
  return widget(
    id,
    'nav-menu',
    `<nav aria-label="Menu" class="elementor-nav-menu--main elementor-nav-menu__container elementor-nav-menu--layout-vertical e--pointer-none">` +
      `<ul id="menu-1-${id}" class="elementor-nav-menu sm-vertical">${items(false)}</ul></nav>` +
      `<nav class="elementor-nav-menu--dropdown elementor-nav-menu__container" aria-hidden="true">` +
      `<ul id="menu-2-${id}" class="elementor-nav-menu sm-vertical">${items(true)}</ul></nav>`,
    ['elementor-nav-menu__align-start', 'elementor-nav-menu--dropdown-none'],
    MENU_SETTINGS,
  );
}

const column = (c: FooterColumn) =>
  box(c.ids.box, 'child', heading(c.ids.title, [c.title]) + (c.menu ? menu(c.ids.list, c.menu) : iconLines(c.ids.list, c.lines ?? [])));

/** The whole footer element */
export function footerHtml(f: Footer): string {
  const ig = f.instagram;
  const button = ig.button;
  const instagram = box(
    ig.ids.box,
    'parent',
    box(
      ig.ids.inner,
      'child',
      widget(ig.ids.eyebrow, 'text-editor', `<p>${text(ig.eyebrow)}</p>`) +
        heading(ig.ids.title, ig.title) +
        widget(ig.ids.text, 'text-editor', ig.textHtml) +
        widget(
          ig.ids.button,
          'button',
          `<a class="elementor-button elementor-button-link elementor-size-sm" href="${esc(button.href)}"${rel(button.rel)}>` +
            `<span class="elementor-button-content-wrapper">${button.icon ? `<span class="elementor-button-icon">${button.icon}</span>` : ''}` +
            `<span class="elementor-button-text">${text(button.label)}</span></span></a>`,
          ['elementor-align-justify', 'elementor-mobile-align-justify'],
        ),
      true,
    ) + box(ig.ids.feedBox, 'child', widget(ig.ids.feed, 'html', '')),
    true,
  );

  const m = f.marquee;
  const copies = m.copies
    .map((c) => `<div class="marquee-group"${c.hidden ? ' aria-hidden="true"' : ''}>${c.phrases.map((p) => `<span>${text(p)}</span>${m.separator}`).join('')}</div>`)
    .join('');
  const marquee = box(
    m.ids.box,
    'parent',
    widget(m.ids.widget, 'html', `<div class="marquee-wrapper"><div class="marquee">${copies}</div></div>${m.style !== undefined ? `<style>${m.style}</style>` : ''}`),
  );

  const b = f.brand;
  const logo = 'photo' in b.logo ? imgTag(b.logo.photo, `attachment-large size-large wp-image-${b.logo.mediaId}`) : `<a href="${esc(b.logo.href)}">${b.logo.svg}</a>`;
  const brand = box(
    b.ids.box,
    'child',
    widget(b.ids.logo, 'image', logo) + widget(b.ids.tagline, 'text-editor', b.taglineHtml) + iconLines(b.ids.contact, b.contact),
  );
  const [groupA, groupB] = f.columns;
  const columns = box(
    f.links.ids.columns,
    'child',
    box(f.links.ids.groupA, 'child', groupA.map(column).join('')) + box(f.links.ids.groupB, 'child', groupB.map(column).join('')),
  );
  const bt = f.bottom;
  const bottom = box(
    bt.ids.box,
    'child',
    widget(bt.ids.copyright, 'text-editor', `<p>${text(bt.copyright)}</p>`) +
      widget(bt.ids.credit, 'text-editor', `<p><a href="${esc(bt.credit.href)}"${rel(bt.credit.rel)}>${text(bt.credit.label)}</a></p>`),
    bt.background,
  );
  const links = box(f.links.ids.box, 'parent', box(f.links.ids.inner, 'child', brand + columns, true) + bottom, true);

  return (
    `<footer data-elementor-type="footer" data-elementor-id="${f.layoutId}" class="elementor elementor-${f.layoutId} elementor-location-footer" ` +
    `data-elementor-post-type="elementor_library">${instagram}${marquee}${links}</footer>`
  );
}
