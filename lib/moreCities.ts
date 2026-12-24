// City pages that only existed on the old /sacramento/ and /bay-area/ office sites (content/extra/cities.json).
// Their content is drawn by components/templates/CityTemplate.tsx; here they get their page record: title,
// description, structured data, and the header, footer and styles of the reference city page.
import moreCities from "@/content/extra/cities.json";
import { liveCopy } from "@/lib/clientDesign";
import { localBusinessSchema } from "@/lib/schema/business";
import type { PageRecord } from "@/types/content";
import { withMainPhone } from "@/lib/text/phone";

const LIKE = "/cities/auburn-adu-builder/";
// a city copied from its live office page (tools/recapture.py) is on the city template 29170, like this main city page
const LIKE_COPY = "/cities/alameda-adu-builder/";
const ARROW =
  '<svg fill="none" height="20" viewBox="0 0 20 20" width="20"><path clip-rule="evenodd" d="M15.4143 5.76188L5.34257 15.8337L4.16406 14.6552L14.2358 4.58337L15.4143 5.76188Z" fill="white" fill-rule="evenodd"></path><path clip-rule="evenodd" d="M5.83594 4.16663H15.8359V14.1666H14.1693V5.83329H5.83594V4.16663Z" fill="white" fill-rule="evenodd"></path></svg>';

interface OfficeCity {
  name: string;
  title: string;
  description: string;
  hero: string;
}
const CITIES = withMainPhone(moreCities as Record<string, OfficeCity>);

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function buildMoreCities(
  pages: Record<string, PageRecord>,
): Record<string, PageRecord> {
  const like = pages[LIKE];
  if (!like)
    throw new Error(
      `lib/moreCities.ts: reference city page ${LIKE} is missing`,
    );
  const likeCopy = pages[LIKE_COPY];
  if (!likeCopy)
    throw new Error(
      `lib/moreCities.ts: reference city page ${LIKE_COPY} is missing`,
    );
  const faq = like.schema.find((x) => x.includes("FAQPage"));
  return Object.fromEntries(
    Object.entries(CITIES).map(([p, city]) => {
      const copy = (liveCopy(p) as { file: string } | undefined)?.file.match(
        /^content\/wp\/html\/(.+)\.html$/,
      )?.[1];
      if (copy) {
        // the live office page's own body; its questions are its own, so no borrowed FAQ data
        return [
          p,
          {
            ...likeCopy,
            id: copy,
            title: city.title,
            description: city.description,
            ogImage: city.hero,
            bodyClass: likeCopy.bodyClass.replace(/postid-\d+ /, ""),
            schema: [
              localBusinessSchema({
                site: "main",
                path: p,
                placeName: city.name,
                description: city.description,
                areaType: "City",
              }),
            ],
          },
        ];
      }
      return [
        p,
        {
          ...like,
          id: `extra:${p}`,
          title: city.title,
          description: city.description,
          ogImage: city.hero,
          bodyClass: like.bodyClass.replace(/postid-\d+ /, ""),
          schema: [
            faq,
            localBusinessSchema({
              site: "main",
              path: p,
              placeName: city.name,
              description: city.description,
              areaType: "City",
            }),
          ].filter((s): s is string => Boolean(s)),
        },
      ];
    }),
  );
}

/** Adds these cities to the searchable list on /cities/. */
export function listMoreCities(html: string): string {
  const card = ([p, c]: [string, OfficeCity]) =>
    `<div class="model-city-item adu-cities-dir__card is-extra" data-city="${esc(c.name.toLowerCase())}"><div class="model-city-image"><img alt="${esc(c.name)}" src="${c.hero}" loading="lazy"/></div><div class="model-city-meta"><div class="model-city-title-wrapper"><h3 class="model-city-title">${esc(c.name)}, CA</h3><div class="model-city-link-wrapper"><a aria-label="${esc(c.name)}" href="${p}">${ARROW}</a></div></div></div></div>`;
  const missing = Object.entries(CITIES).filter(
    ([p]) => !html.includes(`href="${p}"`),
  );
  return html
    .replace(
      /<\/div>\s*<div class="adu-cities-dir__morewrap">/,
      (end) => missing.map(card).join("") + end,
    )
    .replace(
      /Show (\d+) more/g,
      (_, n: string) => `Show ${Number(n) + missing.length} more`,
    );
}
