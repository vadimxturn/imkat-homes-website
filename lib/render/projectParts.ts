// The markup of a project's video and of its plan card ("ADU model behind this build"), built from data
// (types/project.ts) with the classes WordPress and the theme used, so their scripts and CSS work unchanged.
import { PLAN_AREA, PLAN_ARROW, PLAN_BATHS, PLAN_BEDS, PLAY } from '@/lib/render/projectIcons';
import type { PlanCard, ProjectVideo } from '@/types/project';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** JSON as PHP writes it (slashes escaped), for an attribute in single quotes */
const phpJson = (value: unknown) => JSON.stringify(value).replace(/\//g, '\\/').replace(/'/g, '&#39;');

export const VIDEO_ID = '0f8b416';

/** Elementor's YouTube widget: the cover photo with a play button, the player opens in place */
export function videoWidget(video: ProjectVideo): string {
  const settings = {
    youtube_url: video.youtubeUrl,
    show_image_overlay: 'yes',
    video_type: 'youtube',
    controls: 'yes',
    // WordPress writes an empty cover as empty texts
    image_overlay: video.cover ? { id: video.cover.id, url: video.cover.src } : { id: '', url: '' },
  };
  return (
    `<div class="elementor-element elementor-element-${VIDEO_ID} project-video elementor-widget elementor-widget-video" data-e-type="widget" data-element_type="widget" data-id="${VIDEO_ID}" data-settings='${phpJson(settings)}' data-widget_type="video.default">\n` +
    '<div class="elementor-wrapper elementor-open-inline">\n' +
    '<div class="elementor-video"></div> ' +
    (video.cover
      ? `<div class="elementor-custom-embed-image-overlay" style="background-image: url(${esc(video.cover.src)});">\n` +
        `<div aria-label="Play Video" class="elementor-custom-embed-play" role="button" tabindex="0">\n${PLAY} </div>\n</div>\n`
      : '') +
    '</div>\n</div>'
  );
}

/** The card of the plan the home was built from; `label` is its heading */
export function planCardHtml(card: PlanCard, label: string): string {
  const { photo } = card;
  const img = `<img alt="${esc(photo.alt)}"${photo.loading ? ` loading="${photo.loading}"` : ''} src="${esc(photo.src)}"/>`;
  const fact = (icon: string, text: string) => `<span>${icon}${esc(text)}</span>`;
  return (
    `<div class="adu-project-model-card"><a href="${esc(card.href)}" target="_blank">` +
    `<div class="adu-project-model-header">${esc(label)}</div>` +
    `<div class="adu-mode-body"><div class="adu-image">${img}</div>` +
    `<div class="adu-model-content"><h3>${esc(card.name)}</h3><div class="adu-model-meta">` +
    fact(PLAN_AREA, card.area) + fact(PLAN_BEDS, card.bedrooms) + fact(PLAN_BATHS, card.bathrooms) +
    `</div></div><div class="adu-arrow">${PLAN_ARROW}</div></div></a></div>`
  );
}
