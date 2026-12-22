// "Pick a finish package. We handle the rest." with the brochure button, in the client's design (.imk-int)
import { tagProps } from '@/lib/render/outer';
import * as draw from '@/lib/render/cityWidgets';
import type { CityPageContext } from '@/components/sections/city-live/context';

const BROCHURE = '#elementor-action%3Aaction%3Dpopup%3Aopen%26settings%3DeyJpZCI6IjU2NTAiLCJ0b2dnbGUiOmZhbHNlfQ%3D%3D';
const PHOTO = {
  src: 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/2025/12/05075836/image-7.webp',
  alt: 'ADU interior with a finished kitchen and living area',
  className: 'imk-int__img imk-int__img--main',
  decoding: 'async',
  loading: 'lazy',
} as const;
const PACKAGES = [
  ['Modern', 'Clean lines, neutral tones'],
  ['Classic', 'Warm wood, timeless details'],
  ['Premium', 'High-end materials throughout'],
];

export default function ClientEventPackages({ c }: { c: CityPageContext }) {
  return (
    <section aria-labelledby="imk-int-title" className="imk-int">
      <div className="imk-int__inner">
        <div className="imk-int__media">
          <img {...tagProps(c.polish(draw.photo(PHOTO), 0), `photo ${PHOTO.src}`)} />
        </div>
        <div className="imk-int__copy">
          <p className="imk-int__eyebrow">
            <span />
            Interior Design Packages
          </p>
          <h2 className="imk-int__title" id="imk-int-title">
            Pick a finish package. We handle the rest.
          </h2>
          <p className="imk-int__text">Curated modern, classic, and premium packages make your ADU look stunning inside and out, no endless showroom trips.</p>
          <ul className="imk-int__pkgs">
            {PACKAGES.map(([name, text]) => (
              <li key={name}>
                <strong>{name}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <a className="imk-int__btn" href={BROCHURE}>
            Download the Brochure
          </a>
          <p className="imk-int__note">Free PDF with materials, color palettes, and design styles.</p>
        </div>
      </div>
    </section>
  );
}
