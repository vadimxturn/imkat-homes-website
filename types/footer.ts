// The footer of a site (main, Reno; the office sites use the main one with their own phone and links), as data.
// Elementor styles every box by its data-id, so the ids of the site's footer layout are part of the data.
import type { SizedPhoto } from './photo';

export interface FooterLink {
  label: string;
  href: string;
  /** "privacy-policy", "nofollow" */
  rel?: string;
}

/** A line with an icon, linked or not: phone, email, licence, social network */
export interface FooterIconLine {
  text: string;
  href?: string;
  rel?: string;
  /** The icon's SVG, exactly as drawn (lib/svg.js names the icon file by its content) */
  icon: string;
}

/** A column of the link area: a heading over a menu or over icon lines */
export interface FooterColumn {
  ids: { box: string; title: string; list: string };
  title: string;
  menu?: FooterLink[];
  lines?: FooterIconLine[];
}

export interface Footer {
  /** WordPress's id of the footer layout: "759" (main), "31262" (Reno) */
  layoutId: string;
  instagram: {
    ids: { box: string; inner: string; eyebrow: string; title: string; text: string; button: string; feedBox: string; feed: string };
    eyebrow: string;
    /** The heading's lines */
    title: string[];
    /** Rich text, as written in the editor */
    textHtml: string;
    button: { label: string; href: string; rel?: string; icon?: string };
  };
  marquee: {
    ids: { box: string; widget: string };
    /** The phrases of each copy of the strip; a copy only repeated for the scrolling is hidden from screen readers */
    copies: { phrases: string[]; hidden: boolean }[];
    /** The star drawn between phrases */
    separator: string;
    /** Styles written inside the strip (Reno) */
    style?: string;
  };
  brand: {
    ids: { box: string; logo: string; tagline: string; contact: string };
    logo: { photo: SizedPhoto; mediaId: number } | { href: string; svg: string };
    /** Rich text, as written in the editor */
    taglineHtml: string;
    contact: FooterIconLine[];
  };
  /** The dark link area: brand on the left, the columns on the right, the bottom bar under them */
  links: { ids: { box: string; inner: string; columns: string; groupA: string; groupB: string } };
  /** Two groups of three columns */
  columns: [FooterColumn[], FooterColumn[]];
  bottom: {
    ids: { box: string; copyright: string; credit: string };
    /** Whether the bar has its own background setting */
    background: boolean;
    copyright: string;
    credit: FooterLink;
  };
}
