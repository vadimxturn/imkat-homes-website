// The header of a site (main, home page, Reno; the office sites copy the main one with their own links), as data.
// Elementor styles every box by its data-id, so the ids of the site's header layout are part of the data.

/** A line of text in a text widget, linked or not */
export interface HeaderText {
  id: string;
  text: string;
  href?: string;
  /** Written without a paragraph (as the editor left it) */
  bare?: true;
}

/** An icon widget, linked or not */
export interface HeaderIcon {
  id: string;
  /** The icon's SVG, exactly as drawn (lib/svg.js names the icon file by its content) */
  icon: string;
  href?: string;
  rel?: string;
  target?: string;
}

/** A group of the top strip: its visibility classes and its widgets, in order */
export interface StripGroup {
  id: string;
  /** Elementor's visibility classes, such as "elementor-hidden-mobile" */
  hidden: string[];
  items: ({ kind: 'text' } & HeaderText | { kind: 'icon' } & HeaderIcon)[];
}

/** The large card of a mega-menu panel: a photo or a plain block, with a button */
export interface MegaHero {
  href: string;
  /** Plain: no photo, drawn after the cards */
  plain: boolean;
  photo?: { src: string; alt: string };
  eyebrow?: string;
  title: string;
  text: string;
  button: string;
}

export interface MegaCard {
  href: string;
  thumb: { src: string; alt: string };
  title: string;
  /** A short tag after the title ("New") */
  tag?: string;
  /** The arrow after the title */
  arrow: string;
  text: string;
}

export interface MegaPanel {
  id: string;
  /** Modifier classes of the panel, such as "imk-mega--full" */
  modifiers: string[];
  /** The hero before the cards */
  lead?: MegaHero;
  list: {
    /** Modifier classes of the card list, such as "imk-mega__list--two-rows" */
    modifiers: string[];
    /** Cards per row (the --n style) */
    columns: string;
    cards: MegaCard[];
    /** A plain hero drawn after the cards */
    trailing?: MegaHero;
  };
}

/** An item of the nav bar: a link, or a label that opens a mega-menu panel */
export interface NavItem {
  ids: { item: string; link: string; label: string; arrow?: string };
  label: string;
  /** Where the item leads (a link item) */
  href?: string;
  /** A link on the label itself (a panel item whose label leads somewhere) */
  labelHref?: string;
  /** The label written without a paragraph (as the editor left it) */
  labelBare?: true;
  /** The home item (styled as such by the theme) */
  home: boolean;
  /** The arrow after a panel item's label */
  arrow?: string;
  panel?: MegaPanel;
}

export interface HeaderButton {
  id: string;
  label: string;
  href: string;
  icon?: string;
}

export interface Header {
  /** WordPress's id of the header layout: "959", "88" (home page) */
  layoutId: string;
  strip: { id: string; hidden: string[]; groups: StripGroup[] };
  bar: {
    ids: { box: string; logoLink: string; logo: string; nav: string };
    /** Elementor's settings of the bar (sticky and transparent header), as written */
    settings: string;
    logo: { href: string; svg: string };
    nav: NavItem[];
    estimate: HeaderButton;
    menu: HeaderButton;
  };
}

/** The phone menu (a popup): logo, close button, links and groups of links, the two buttons at the foot */
export interface PhoneMenu {
  /** WordPress's id of the popup: "128" */
  popupId: string;
  logo: { href: string; svg: string };
  close: { href: string; label: string; icon: string };
  nav: ({ label: string; href: string } | { label: string; chevron: string; links: { label: string; href: string }[] })[];
  ctas: { label: string; href: string; dark: boolean; icon?: string }[];
}
