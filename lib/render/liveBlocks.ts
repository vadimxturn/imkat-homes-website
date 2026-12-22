// The blocks of types/liveBlocks.ts, drawn with the live markup so the live page styles and scripts apply. The widget
// around each one is a component (components/sections/live/widgets.tsx).
import { withPostSlide } from '@/lib/data/postEdits';
import { attrs, card, cityCard, esc, phoneCard, photo, shortcode } from '@/lib/render/cityWidgets';
import { homeReviews } from '@/lib/reviews';
import type {
  BlogSliderData,
  CityLinksData,
  CityRegionData,
  CountdownData,
  EventsData,
  FeaturedProjectData,
  FloorPlansData,
  ModelCardsData,
  ModelFilterData,
  ModelTabsData,
  NavMenuData,
  OfficeCitiesData,
  NoteData,
  PackagesData,
  PostFilterData,
  PostInfoData,
  PostsData,
  ProjectListData,
  RatingData,
} from '@/types/liveBlocks';

const select = (id: string, options: { value: string; label: string }[]) =>
  `<select id="${id}">${options.map((o) => `<option${attrs([['value', o.value]])}>${esc(o.label)}</option>`).join('')}</select>`;

export function modelFilter(d: ModelFilterData): string {
  // the script tells the list of one category and the list of all models apart by their ids
  const one = d.category === undefined ? '' : '-category';
  const grid = `<div id="models-area-bath-grid${one}"${one && ' class="model-grid"'}></div>`;
  const loader = '<div class="models-loader" id="models-area-bath-loader" style="display:none;"><span class="spinner"></span></div>';
  return shortcode(
    `<div${attrs([['data-category', d.category]])} id="models-area-bath-wrapper${one}"><div class="model-filters">` +
      `${select(`models-bathroom-select${one}`, d.bathrooms)}${select(`models-sqft-select${one}`, d.areas)}</div>` +
      `${one ? `<div class="models-grid-wrapper-category">${loader}${grid}</div>` : grid}</div>`,
  );
}

export function featuredProject({ project: p }: FeaturedProjectData): string {
  if (!p) return shortcode('<div class="featured-model-gallery"></div>');
  return shortcode(
    '<div class="featured-model-gallery"><div class="featured-project"><div class="project-gallery slick-slider">' +
      `${p.photos.map((x) => `<div class="project-slide">${photo(x)}</div>`).join('')}</div>` +
      `<div class="project-info"><div class="project-badge">${esc(p.badge)}</div><h3 class="project-head">${esc(p.title)}</h3>` +
      `<ul class="project-meta">${p.facts.map((f) => `<li>${f.icon}<span>${esc(f.text)}</span></li>`).join('')}</ul>` +
      `<p class="project-desc">${p.description}</p><a class="view-project-button" href="${esc(p.link.href)}">${esc(p.link.label)}</a></div></div></div>`,
  );
}

export function posts({ posts: list, icons, className = 'blog_slider' }: PostsData): string {
  const cards = list.map(
    (p) =>
      `<article><a href="${esc(p.href)}"><div class="post-image">${photo(p.photo)}<div class="post-category-badge"><div class="post-categories">` +
      `<span class="post-category">${esc(p.category)}</span></div></div></div><div class="post-body-wrapper"><div class="post-title-wrapper"><h3>${esc(p.title)}</h3>` +
      `<div class="link-icon">${icons.arrow}</div></div><div class="post-publish-date">${icons.date}<p>${esc(p.date)}</p></div>` +
      '<div class="post-excerpt-wrapper"><p></p></div></div></a></article>',
  );
  return shortcode(`<div class="${esc(className)}" id="post-results">${cards.join('')}</div>`);
}

export function packages(d: PackagesData): string {
  const cards = d.packages.map(
    (p) =>
      `<div class="package-item"><a href="${esc(p.href)}"><div class="package-image">${photo(p.photo)}</div><div class="package-title-wrapper">` +
      `<h3 class="package-title">${esc(p.title)}</h3><div class="acf-package-name">${esc(p.name)}</div></div><div class="acf-short-description">${esc(p.text)}</div></a></div>`,
  );
  return shortcode(`<div class="packages-wrapper">${cards.join('')}</div>`);
}

export function modelCards({ cards, icons }: ModelCardsData): string {
  const card = (c: ModelCardsData['cards'][number]) => {
    const facts = c.facts.map((f, i) => `<p>${icons.facts[i]} ${esc(f)}</p>`).join('');
    const href = esc(c.href);
    return (
      `<div class="model-card"><div class="model-image-wrapper"><a href="${href}">${photo(c.photo)}${photo(c.hover)}</a></div><div class="model-details-wrapper"><a href="${href}">` +
      `<div class="model-title-wrapper"><h3 class="model-title">${esc(c.title)}</h3><div class="model-card-link">${icons.arrow}</div></div>` +
      `<div class="models-location-wrapper"><p>${icons.location}<span>${esc(c.location)}</span></p></div>` +
      `<div class="model-meta-wrapper desktop">${facts}</div><div class="model-meta-wrapper mobile">${facts}</div></a></div></div>`
    );
  };
  return shortcode(`<div class="models-wrapper models-grid retirement-models" id="models-grid">${cards.map(card).join('')}</div>`);
}

export const landingReviews = (): string => shortcode(homeReviews());

export function modelTabs(d: ModelTabsData): string {
  const tabs = d.tabs.map((t, i) => `<li${attrs([['class', i ? undefined : 'active'], ['data-bedroom', t.value]])}>${esc(t.label)}</li>`).join('');
  return shortcode(
    `<div id="our-models-wrapper"><div class="model-filters"><ul id="our-models-tabs">${tabs}</ul>` +
      `<div id="bathroom-filter">${select('bathroom-select', d.bathrooms)}</div></div><div id="our-models-grid"></div></div>`,
  );
}

export const postFilter = (d: PostFilterData): string =>
  shortcode(
    `<div id="post-filters">${d.topics.map((t) => `<button data-term="${esc(t.value)}">${esc(t.label)}</button>`).join('')}</div>` +
      '<div id="post-results-wrapper" style="position:relative;"><div id="post-overlay-loader" style="display:none;"><span></span></div><div id="post-results"></div></div>',
  );

export function projectList(d: ProjectListData): string {
  const wrap = (cls: string, c: { id?: string; bedrooms: string }, html: string) => `<div class="${cls}" data-bedroom="${esc(c.bedrooms)}" data-project-id="${esc(c.id ?? '')}">${html}</div>`;
  const buttons = d.filters.map((f, i) => `<button class="filter-btn${i ? '' : ' active'}" data-bedroom="${esc(f.value)}">${esc(f.label)}</button>`).join('');
  return shortcode(
    `<div class="projects-filter-wrapper"><div class="projects-filters">${buttons}</div>` +
      `<div class="projects-listing-wrapper" id="projects-wrapper">${d.cards.map((c) => wrap('project-card-wrap', c, card(c, d.icons))).join('')}</div>` +
      `<div class="projects-wrapper-new layout-mobile-grid" id="projects-wrapper-mobile">${d.small.map((c) => wrap('project-card-wrap-mg', c, phoneCard(c, d.smallIcons))).join('')}</div>` +
      '<div id="projects-sentinel"></div><div class="projects-loader" id="projects-loader" style="display:none;"><span class="loader-spinner"></span></div>' +
      '<div class="load-more-mg-wrap" id="projects-load-more-mobile-wrap"><button class="load-more-mg-btn" id="projects-load-more-mobile-btn" type="button">Load more</button></div>' +
      `${d.endMessage === undefined ? '' : `<p class="projects-end-msg" id="projects-end-msg" style="display:none;">${esc(d.endMessage)}</p>`}</div><script type="text/imkat-inline">${d.script}</script>`,
  );
}

export const floorPlans = (d: FloorPlansData): string =>
  shortcode(
    `<div class="models-floorplan-slider slick-slider">${d.plans
      .map(
        (p) =>
          `<div class="model-slide"><div class="floorplan-image"><img alt="${esc(p.alt)}" data-lazy="${esc(p.photo)}"${p.lazy ? ' loading="lazy"' : ''}/></div>` +
          `<div class="floorplan-content"><h3 class="model-title">${esc(p.title)}</h3><div class="floorplan-text">${esc(p.size)}</div></div></div>`,
      )
      .join('')}</div>`,
  );

export const note = (d: NoteData): string => {
  const tag = d.tag ?? 'p';
  return shortcode(`<${tag}${attrs([['class', d.className]])}>${esc(d.text)}</${tag}>`);
};

export const divider = (): string => '<div class="elementor-divider"><span class="elementor-divider-separator"></span></div>';

export function cityLinks(d: CityLinksData): string {
  const items = d.cities
    .map(
      (c) =>
        `<article class="${esc(c.className)}" role="listitem"><div class="elementor-post__text"><h3 class="elementor-post__title">` +
        `<a href="${esc(c.href)}" target="&quot;_blank&quot;">${esc(c.name)}</a></h3></div></article>`,
    )
    .join('');
  const list = `<div class="elementor-posts-container elementor-posts elementor-posts--skin-classic elementor-grid" role="list">${items}</div>`;
  return d.boxed ? `<div class="elementor-widget-container">${list}</div>` : list;
}

export const spacer = (): string => '<div class="elementor-spacer"><div class="elementor-spacer-inner"></div></div>';

export const countdown = (d: CountdownData): string =>
  `<div class="elementor-countdown-wrapper" data-date="${d.date}">${d.units
    .map(
      (u) =>
        `<div class="elementor-countdown-item"><span class="elementor-countdown-digits elementor-countdown-${esc(u.unit)}">${esc(d.digits ?? '')}</span> ` +
        `<span class="elementor-countdown-label">${esc(u.label)}</span></div>`,
    )
    .join('')}</div>`;

export function rating(d: RatingData): string {
  const star = `<div class="e-icon"><div class="e-icon-wrapper e-icon-marked">${d.icon}</div><div class="e-icon-wrapper e-icon-unmarked">${d.icon}</div></div>`;
  return (
    `<div class="e-rating" itemtype="https://schema.org/Rating" itemscope="" itemprop="reviewRating"><meta itemprop="worstRating" content="${d.worst}"><meta itemprop="bestRating" content="${d.scale}">` +
    `<div class="e-rating-wrapper" itemprop="ratingValue" content="${d.rating}" role="img" aria-label="Rated ${d.rating} out of ${d.scale}">${star.repeat(d.scale)}</div></div>`
  );
}

/** The menu, and its copy that Elementor shows as a drop-down (out of the tab order); `id`: the widget's */
export function navMenu(d: NavMenuData, id: string): string {
  const list = (n: number, tab: string) =>
    `<ul id="menu-${n}-${esc(id)}" class="${esc(d.list)}">${d.items.map((i) => `<li class="${esc(i.className)}"><a href="${esc(i.href)}" class="elementor-item"${attrs([['rel', i.rel]])}${tab}>${esc(i.label)}</a></li>`).join('')}</ul>`;
  return (
    `<nav aria-label="Menu" class="${esc(d.nav)}">${list(1, '')}</nav>` +
    `<nav class="elementor-nav-menu--dropdown elementor-nav-menu__container" aria-hidden="true">${list(2, ' tabindex="-1"')}</nav>`
  );
}

export function events(d: EventsData): string {
  if (d.none !== undefined) return shortcode(`<p class="no-found">${esc(d.none)}</p>`);
  const line = (kind: 'location' | 'time' | 'date', text: string) => `<div class="event-${kind}">${d.icons[kind] ?? ''}<p>${esc(text)}</p></div>`;
  const cards = d.events.map(
    (e) =>
      `<div class="event-card"><div class="event-image">${photo(e.photo)}</div><div class="event-content">` +
      `<div class="event-title-wrapper"><h3 class="event-title"><a href="${esc(e.href)}">${esc(e.title)}</a></h3></div>` +
      `<div class="event-location-wrapper">${line('location', e.location)}</div>` +
      `<div class="event-timing-details">${line('time', e.time)}${line('date', e.date)}</div>` +
      `<div class="event-details-tab"><a class="event-link" href="${esc(e.href)}">${esc(e.more)}</a></div></div></div>`,
  );
  return shortcode(`<div class="events-grid">${cards.join('')}</div>`);
}

export function blogSlider(d: BlogSliderData): string {
  const slides = d.slides.map(withPostSlide).map(
    (p) =>
      `<div class="slide-item"><div class="slide-bg" style="background: url('${esc(p.photo)}') center / cover no-repeat,#FBF7F3;"><div class="slide-overlay"></div><div class="slide-content">` +
      `<div class="post-meta-details"><div class="featured-badge"><span>${esc(p.badge)}</span></div><div class="slide-date">${d.dateIcon}<span>${esc(p.date)}</span></div></div>` +
      `<h2 class="slide-title">${esc(p.title)}</h2><p class="slide-excerpt">${p.excerpt}</p><a class="slide-btn" href="${esc(p.href)}">${esc(p.more)}</a></div></div></div>`,
  );
  return shortcode(`<div class="featured-blog-slider">${slides.join('')}</div><script type="text/imkat-inline">${d.script}</script>`);
}

export const cityRegion = (d: CityRegionData): string =>
  shortcode(
    `<div class="adu-cities-dir adu-cities-dir--cards cities-by-region" data-region="${esc(d.region)}"><div class="adu-cities-dir__grid">` +
      `${d.cards.map((c) => cityCard(c, d.icons.arrow, 'model-city-item adu-cities-dir__card', 'cbr-extra')).join('')}</div>` +
      `<div class="adu-cities-dir__morewrap"><button class="adu-cities-dir__more cbr-more" type="button"><span>${esc(d.more)}</span>${d.icons.more}</button></div></div>` +
      `<script type="text/imkat-inline">${d.script}</script>`,
  );

export const officeCities = (d: OfficeCitiesData): string =>
  shortcode(`<div class="model-cities-wrapper">${d.cards.map((c) => cityCard(c, d.arrow, 'model-city-item', '')).join('')}</div>`);

export const postInfo = (d: PostInfoData): string =>
  `<ul class="elementor-icon-list-items elementor-post-info">${d.items
    .map(
      (i) =>
        `<li class="elementor-icon-list-item elementor-repeater-item-${esc(i.id)}"${attrs([['itemprop', i.itemprop]])}><span class="elementor-icon-list-icon">${i.icon}</span>` +
        `<span class="elementor-icon-list-text elementor-post-info__item elementor-post-info__item--type-${esc(i.type)}">${i.html}</span></li>`,
    )
    .join('')}</ul>`;
