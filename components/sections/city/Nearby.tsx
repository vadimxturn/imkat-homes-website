import Eyebrow from '@/components/ui/Eyebrow';
import type { NearbySection } from '@/types/templates';
import type { SectionProps } from './context';
import { newCityPath, regionCity } from '@/lib/regions.mjs';

const MAP = 'https://maps.google.com/maps';

export default function Nearby({ section, ctx: { city, t, href } }: SectionProps<NearbySection>) {
  // on an office site (lib/regions.mjs): the cities' new addresses, and the office's own list
  const office = regionCity(newCityPath(city.path) || '')?.office;
  const map = `${MAP}?q=${encodeURIComponent(city.mapQuery)}&t=m&z=11&output=embed&iwloc=near`;
  return (
    <section className="imk-svc-sec imk-city-near" aria-labelledby="city-near">
      <div className="imk-svc__inner imk-city-near__grid">
        <div className="imk-city-near__copy">
          <Eyebrow>{t(section.eyebrow)}</Eyebrow>
          <h2 className="imk-svc__title" id="city-near">
            {t(section.title)}
          </h2>
          <p className="imk-svc__text">{t(section.text)}</p>
          <ul className="imk-city-chips">
            {city.nearby.map((near) => (
              <li key={near.path}>
                <a href={newCityPath(near.path) || near.path}>{near.name}</a>
              </li>
            ))}
            <li>
              <a className="is-all" href={office && section.all.href === '/cities/' ? `/${office}/cities/` : href(section.all.href)}>
                {section.all.label}
              </a>
            </li>
          </ul>
        </div>
        <div className="imk-city-map">
          <iframe src={map} title={t(section.mapTitle)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen></iframe>
        </div>
      </div>
    </section>
  );
}
