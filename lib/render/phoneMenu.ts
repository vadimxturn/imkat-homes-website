// The phone menu popup drawn from its data (types/header.ts) with the classes public/wp/css/custom.css styles
import type { PhoneMenu } from '@/types/header';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const text = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function phoneMenuHtml(m: PhoneMenu): string {
  const nav = m.nav
    .map((item) =>
      'links' in item
        ? `<details class="imk-menu__group"><summary class="imk-menu__link">${text(item.label)}<span class="imk-menu__chev">${item.chevron}</span></summary>` +
          `<div class="imk-menu__subs">${item.links.map((l) => `<a class="imk-menu__sub" href="${esc(l.href)}">${text(l.label)}</a>`).join('')}</div></details>`
        : `<a class="imk-menu__link" href="${esc(item.href)}">${text(item.label)}</a>`,
    )
    .join('');
  const ctas = m.ctas
    .map((c) => `<a class="imk-menu__cta${c.dark ? ' imk-menu__cta--dark' : ''}" href="${esc(c.href)}">${c.icon !== undefined ? `${c.icon}<span>${text(c.label)}</span>` : text(c.label)}</a>`)
    .join('');
  return (
    `<div class="imk-menu" data-elementor-type="popup" data-elementor-id="${esc(m.popupId)}"><div class="imk-menu__top">` +
    `<a class="imk-menu__logo" href="${esc(m.logo.href)}">${m.logo.svg}</a>` +
    `<a class="imk-menu__close dialog-close-button" href="${esc(m.close.href)}" aria-label="${esc(m.close.label)}">${m.close.icon}</a></div>` +
    `<nav class="imk-menu__nav" aria-label="Main menu">${nav}</nav>` +
    `<div class="imk-menu__foot"><div class="imk-menu__ctas">${ctas}</div></div></div>`
  );
}
