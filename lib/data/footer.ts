// The site footers as data (types/footer.ts), read from the captured footer layouts in content/wp/shell*.json, which
// session A's tools still edit (menus, counts). Each footer is drawn again and compared with what it was read from, so
// the build stops if a change there is something the data cannot describe.
import { attr, byDataId, decode, inner, plain } from '@/lib/html/elements';
import { readImg } from '@/lib/data/photos';
import { sameMarkup } from '@/lib/html/sameMarkup';
import { footerHtml } from '@/lib/render/footer';
import type { Footer, FooterColumn, FooterIconLine, FooterLink } from '@/types/footer';

// What WordPress wrote that the footer leaves out, as nothing styles or scripts it: its menu bookkeeping classes, the
// "current page" marks it left on Home on every page, the class a script adds on scroll, and a browser add-on's tag
const WORDPRESS_ONLY = [
  /^menu-item-(?:type-|object-|\d|home$|privacy-policy$)/,
  /^page[_-]item/,
  /^current[_-](?:menu-item|page-item|page_item)$/,
  /^current_page_item$/,
  /^elementor-item-active$/,
  /^e-lazyloaded$/,
];
function withoutWordpressOnly(html: string): string {
  return html
    .replace(/<gwmw\b[^>]*><\/gwmw>/g, '')
    .replace(/ aria-current="page"/g, '')
    .replace(/ class="([^"]*)"/g, (_, cls: string) => ` class="${cls.split(/\s+/).filter((c) => c && !WORDPRESS_ONLY.some((re) => re.test(c))).join(' ')}"`);
}

const SVG = /<svg\b[\s\S]*?<\/svg>/;

function iconLines(list: string): FooterIconLine[] {
  return [...list.matchAll(/<li class="elementor-icon-list-item">([\s\S]*?)<\/li>/g)].map(([, li]) => {
    const a = li!.match(/<a\b[^>]*>/)?.[0];
    const href = a && attr(a, 'href');
    const rel = a && attr(a, 'rel');
    return {
      text: plain(li!.match(/<span class="elementor-icon-list-text">([\s\S]*?)<\/span>/)?.[1] ?? ''),
      ...(href !== undefined && { href: decode(href) }),
      ...(rel !== undefined && { rel }),
      icon: li!.match(SVG)?.[0] ?? '',
    };
  });
}

function menu(widget: string): FooterLink[] {
  const list = widget.match(/<ul id="menu-1-[^"]*"[^>]*>([\s\S]*?)<\/ul>/)?.[1] ?? '';
  return [...list.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(([, a, label]) => {
    const rel = attr(`<a${a}>`, 'rel');
    return { label: plain(label!), href: decode(attr(`<a${a}>`, 'href') ?? ''), ...(rel !== undefined && { rel }) };
  });
}

/** The footer in this captured footer element */
export function readFooter(raw: string, where: string): Footer {
  const ids = [...raw.matchAll(/\bdata-id="(\w+)"/g)].map((m) => m[1]!);
  if (ids.length !== 40) throw new Error(`${where}: ${ids.length} Elementor boxes, the footer layout has 40`);
  const el = (i: number) => byDataId(raw, ids[i]!) ?? '';
  const id = (i: number) => ids[i]!;
  const firstP = (html: string) => plain(html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? '');

  const buttonA = el(5).match(/<a\b[^>]*>/)?.[0] ?? '';
  const buttonIcon = el(5).match(/<span class="elementor-button-icon">\s*(<svg\b[\s\S]*?<\/svg>)/)?.[1];
  const buttonRel = attr(buttonA, 'rel');
  const marquee = el(9);
  const style = marquee.match(/<style>([\s\S]*?)<\/style>/)?.[1];
  const logoWidget = el(13);
  const logoImg = logoWidget.match(/<img\b[^>]*>/)?.[0];
  const logo = logoImg
    ? { photo: readImg(logoImg), mediaId: Number(attr(logoImg, 'class')?.match(/\bwp-image-(\d+)/)?.[1]) }
    : { href: decode(attr(logoWidget.match(/<a\b[^>]*>/)?.[0] ?? '', 'href') ?? ''), svg: logoWidget.match(SVG)?.[0] ?? '' };
  const columnAt = (i: number): FooterColumn => {
    const list = el(i + 2);
    const isMenu = list.includes('elementor-widget-nav-menu');
    return {
      ids: { box: id(i), title: id(i + 1), list: id(i + 2) },
      title: plain(inner(el(i + 1))),
      ...(isMenu ? { menu: menu(list) } : { lines: iconLines(list) }),
    };
  };
  const creditA = el(39).match(/<a\b[^>]*>([\s\S]*?)<\/a>/);
  const creditRel = creditA && attr(creditA[0], 'rel');

  const footer: Footer = {
    layoutId: attr(raw, 'data-elementor-id') ?? '',
    instagram: {
      ids: { box: id(0), inner: id(1), eyebrow: id(2), title: id(3), text: id(4), button: id(5), feedBox: id(6), feed: id(7) },
      eyebrow: firstP(el(2)),
      title: (el(3).match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? '').split(/<br\s*\/?>/).map(plain),
      textHtml: inner(el(4)).trim(),
      button: {
        label: plain(el(5).match(/<span class="elementor-button-text">([\s\S]*?)<\/span>/)?.[1] ?? ''),
        href: decode(attr(buttonA, 'href') ?? ''),
        ...(buttonRel !== undefined && { rel: buttonRel }),
        ...(buttonIcon !== undefined && { icon: buttonIcon }),
      },
    },
    marquee: {
      ids: { box: id(8), widget: id(9) },
      copies: [...marquee.matchAll(/<div class="marquee-group"( aria-hidden="true")?>([\s\S]*?)<\/div>/g)].map(([, hidden, group]) => ({
        phrases: [...group!.matchAll(/<span>([\s\S]*?)<\/span>/g)].map((m) => plain(m[1]!)),
        hidden: Boolean(hidden),
      })),
      separator: marquee.match(SVG)?.[0] ?? '',
      ...(style !== undefined && { style }),
    },
    brand: {
      ids: { box: id(12), logo: id(13), tagline: id(14), contact: id(15) },
      logo,
      taglineHtml: inner(el(14)).trim(),
      contact: iconLines(el(15)),
    },
    links: { ids: { box: id(10), inner: id(11), columns: id(16), groupA: id(17), groupB: id(27) } },
    columns: [
      [columnAt(18), columnAt(21), columnAt(24)],
      [columnAt(28), columnAt(31), columnAt(34)],
    ],
    bottom: {
      ids: { box: id(37), copyright: id(38), credit: id(39) },
      background: attr(el(37), 'data-settings') !== undefined,
      copyright: firstP(el(38)),
      credit: { label: plain(creditA?.[1] ?? ''), href: decode(attr(creditA?.[0] ?? '', 'href') ?? ''), ...(creditRel != null && { rel: creditRel }) },
    },
  };
  sameMarkup(footerHtml(footer), withoutWordpressOnly(raw.trim()), where);
  return footer;
}

/** A captured shell with each footer layout in it drawn from its data */
export function drawnFooters<S extends { parts: Record<string, string> }>(shell: S, where: string): S {
  const parts = Object.fromEntries(
    Object.entries(shell.parts).map(([key, html]) =>
      html.includes('elementor-location-footer') ? [key, footerHtml(readFooter(html, `${where} ${key}`))] : [key, html],
    ),
  );
  return { ...shell, parts };
}
