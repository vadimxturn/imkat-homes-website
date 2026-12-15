import sizes from '@/content/extra/image-sizes.json';

// Lets phones download a smaller copy of each large photo (srcset). content/extra/image-sizes.json lists, per photo,
// its full width and the copies that exist: "768x432" is WordPress's own copy next to the original on S3,
// "sm/<id>" with widths is a copy in public/wp/img/sm/. Photos that are not in the list are left alone.
const S3 = 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/';

// Phones get 65% of the screen width on purpose: the sharpest screens then take the 768px copy instead of 1536px.
export const CARD = '(max-width: 767px) 65vw, 640px';
export const PAGE = '(max-width: 767px) 65vw, (max-width: 1024px) 100vw, 1400px';
// menu thumbnails; the originals are up to 2.4 MB each
export const MENU = '320px';
const isCard = (tag) => /attachment-full|hover-image|project|model/.test(tag);

/** The srcset of a photo: its smaller copies listed in content/extra/image-sizes.json, or "" when it has none */
export function copies(src) {
  const path = src.startsWith(S3) ? src.slice(S3.length) : '';
  const entry = path && sizes[path];
  if (!entry) return '';
  const [full, first, ...rest] = entry;
  const list = String(first).startsWith('sm/')
    ? rest.map((w) => `/wp/img/${first}-${w}.webp ${w}w`)
    : [first, ...rest].map((size) => {
        const base = path.replace(/(-scaled|-\d+x\d+)?(\.\w+)$/, (_, cut, ext) => (COPY_OF_SCALED.test(cut || '') ? '' : cut || '') + `-${size}` + ext);
        return `${S3}${base} ${size.split('x')[0]}w`;
      });
  if (full) list.push(`${src} ${full}w`); // 0: a drawing with a huge picture inside, never offer the original
  return list.join(', ');
}
// "photo-scaled.jpg" and "photo-1024x683.jpg" have their copies named after "photo"
const COPY_OF_SCALED = /^-(scaled|\d+x\d+)$/;

// The home page's phone hero: 290 KB instead of 390 KB. "60vw" for the same reason as CARD.
const HERO = `${S3}2026/11/27135120/Fairway-DJI-0377-hero-mobile-1080`;
const lightHero = (html) => html.replace(`srcset="${HERO}.webp"`, `sizes="60vw" srcset="${HERO}-730x1536.webp 730w, ${HERO}.webp 1080w"`);

/** WordPress's "sizes" asked phones for a full-width copy; 65% of the screen is enough (see CARD) */
export const phoneSizes = (sizes) => sizes.replace(/^(\(max-width: (\d+)px\) 100vw, )/, (all, rule, w) => (+w > 600 ? `(max-width: 767px) 65vw, ${rule}` : all));

export function responsive(html, fixed) {
  return lightHero(html).replace(/<img\b[^>]*>/g, (tag) => {
    if (/\bsrcset=/i.test(tag)) {
      if (fixed) return tag;
      // captured pages ask phones for the full-width copy
      return tag.replace(/\bsizes="([^"]*)"/, (all, sizes) => `sizes="${phoneSizes(sizes)}"`);
    }
    const src = tag.match(/\bsrc="([^"]+)"/)?.[1]?.replace(/&amp;/g, '&');
    const set = src && copies(src);
    // newer pages write the drawn size into width=""; allow a little extra for sharp screens
    const drawn = +(tag.match(/\bwidth="(\d+)"/)?.[1] || 0);
    const own = drawn && drawn <= 800 ? `(max-width: 767px) 65vw, ${Math.round(drawn * 1.3)}px` : '';
    return set ? tag.replace(/\bsrc="/, `srcset="${set}" sizes="${fixed || own || (isCard(tag) ? CARD : PAGE)}" src="`) : tag;
  });
}

/** Photos further down wait until the visitor gets near them; the first few and anything marked important do not. */
export function lazyImages(html, keep = 4) {
  let n = 0;
  return html.replace(/<img\b[^>]*>/g, (tag) => (n++ < keep || /\b(loading|fetchpriority)=/.test(tag) ? tag : tag.replace(/^<img\b/, '<img loading="lazy"')));
}

/** The same for card data the browser loads later (cards.json, ajax.json). */
export function responsiveData(value) {
  if (typeof value === 'string') return value.includes('<img') ? lazyImages(responsive(value), 0) : value;
  if (Array.isArray(value)) return value.map(responsiveData);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, responsiveData(v)]));
  return value;
}
