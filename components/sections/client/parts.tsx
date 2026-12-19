// The small pieces the client's sections share: buttons, photos, heads, lists
import type { ReactNode } from 'react';
import ButtonLink from '@/components/ui/ButtonLink';
import SectionHead from '@/components/ui/SectionHead';
import type { LiveContext } from '@/components/sections/live/context';
import * as draw from '@/lib/render/cityWidgets';
import { tagProps } from '@/lib/render/outer';
import type { Cta, Fact, Head, Point } from '@/types/clientSections';
import type { Photo as PhotoData } from '@/types/cityPageWidgets';

/** A photo with the smaller copies phones can download, like every photo of the site */
export function Photo({ d, c, decorative }: { d: PhotoData; c: LiveContext; decorative?: boolean }) {
  return <img {...tagProps(c.polish(draw.photo(d), 0), `photo ${d.src}`)} aria-hidden={decorative || undefined} />;
}

type Variant = Parameters<typeof ButtonLink>[0]['variant'];

/** The first button is the main one, the others are outlined; `light`: on a dark box */
export function Ctas({ ctas, c, light }: { ctas: Cta[]; c: LiveContext; light?: boolean }) {
  const [main, other]: Variant[] = light ? ['light', 'outline-light'] : ['solid', 'ghost'];
  return (
    <div className="imk-svc__ctas">
      {ctas.map((cta, i) => (
        <CtaLink key={cta.label} cta={cta} variant={i ? other : main} c={c} />
      ))}
    </div>
  );
}

export const CtaLink = ({ cta, variant, c }: { cta: Cta; variant?: Variant; c: LiveContext }) => (
  <ButtonLink href={c.hrefOf(cta.href)} variant={variant} newTab={cta.newTab}>
    {cta.label}
  </ButtonLink>
);

export function Checks({ checks, look }: { checks: string[]; look: 'hero' | 'light' }) {
  return (
    <ul className={`imk-svc-checks imk-svc-checks--${look}`}>
      {checks.map((check) => (
        <li key={check}>{check}</li>
      ))}
    </ul>
  );
}

export function Points({ points, look }: { points: Point[]; look?: 'hero' | 'white' | undefined }) {
  return (
    <ul className={`imk-fin__list${look ? ` imk-fin__list--${look}` : ''}`}>
      {points.map((p) => (
        <li key={p.title}>
          <span aria-hidden="true" className="imk-fin__ico" dangerouslySetInnerHTML={{ __html: p.icon }} />
          <span>
            <strong>{p.title}</strong>
            {p.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

export const Phone = ({ d, c }: { d: PhotoData; c: LiveContext }) => (
  <div className="imk-fin__media imk-fin__media--phone">
    <Photo d={d} c={c} />
  </div>
);

/** An eyebrow with a line before it */
export const LineEyebrow = ({ of, children }: { of: string; children: string }) => (
  <p className={`${of}__eyebrow`}>
    <span />
    {children}
  </p>
);

export const TitleText = ({ d }: { d: Fact }) => (
  <>
    <h3>{d.title}</h3>
    <p>{d.text}</p>
  </>
);

interface SectionProps {
  head?: Head;
  tone?: 'cream' | 'dark';
  anchor?: string;
  c: LiveContext;
  children: ReactNode;
}

/** A section with its head: centred, or with a button on the right */
export function Section({ head, tone, anchor, c, children }: SectionProps) {
  return (
    <section aria-labelledby={head?.id} className={`imk-svc-sec${tone ? ` imk-svc-sec--${tone}` : ''}`} id={anchor}>
      <Inner head={head} c={c}>
        {children}
      </Inner>
    </section>
  );
}

export const Inner = ({ head, c, children }: Pick<SectionProps, 'head' | 'c' | 'children'>) => (
  <div className="imk-svc__inner">
    {head && <SectionHead {...head} layout={head.link ? 'row' : 'center'} aside={head.link && <CtaLink cta={head.link} variant="ghost" c={c} />} />}
    {children}
  </div>
);
