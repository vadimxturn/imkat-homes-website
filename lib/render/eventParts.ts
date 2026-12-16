// Event page pieces built from data (types/event.ts) with the page's own classes
import type { EventHost } from '@/types/event';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** "Meet your host": photo, name, role and a short biography */
export const hostHtml = (host: EventHost) =>
  `<div class="imk-ev__host"><img alt="${esc(host.photo.alt)}" loading="lazy" src="${esc(host.photo.src)}"/>` +
  `<div><strong>${esc(host.name)}</strong><span>${esc(host.role)}</span><p>${esc(host.bio)}</p></div></div>`;
