// The captured menu sends "Attached ADUs" to /detached-adu/. Both kinds have their own page, so the menu lists both.
const PHOTO = 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/02/05075437/DSC9339-scaled-1.webp';

const card = /<a class="imk-mega__item" href="\/detached-adu\/">[\s\S]*?<\/a>/g;
function panel(html) {
  return html
    .replace(card, (a) => {
      if (!a.includes('>Attached ADUs<')) return a;
      const detached = a
        .replace(/(<img[^>]*class="imk-mega__thumb"[^>]*src=")[^"]*/, `$1${PHOTO}`)
        .replace('>Attached ADUs<', '>Detached ADUs<')
        .replace(/(imk-mega__item-text">)[^<]*/, '$1Separate backyard homes with full privacy.');
      const attached = a.replace('/detached-adu/', '/attached-adu/').replace(/(imk-mega__item-text">)[^<]*/, '$1Joined to your house, with their own entrance.');
      return `${detached}${attached}`;
    })
    // nine tiles: five columns, with the estimate tile two columns wide (public/wp/css/site-extra.css)
    .replace(/(<div class="imk-mega__list imk-mega__list--cards imk-mega__list--two-rows)(" style="--n:)4("><a class="imk-mega__item" href="\/adu-retirement\/">)/g, '$1 imk-mega__list--nine$25$3');
}
const popup = (html) => html.replace('<a class="imk-menu__sub" href="/detached-adu/">Detached ADUs</a>', (a) => a + '<a class="imk-menu__sub" href="/attached-adu/">Attached ADUs</a>');

const each = (set, fn) => Object.fromEntries(Object.entries(set).map(([k, html]) => [k, fn(html)]));
export const withBothAdus = (shell) => ({ ...shell, parts: each(shell.parts, panel), popups: each(shell.popups, popup) });
