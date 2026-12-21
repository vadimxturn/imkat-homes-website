// The estimate call to action at the bottom of /cities/ and every city page (owner, 2026-12-21: "make a better cta").
// A dark card: label, heading, text, three reassurances, the estimate button and the phone number, and a photo of a
// finished ADU with a small "250+ ADUs built" chip. Styles: custom.css ("Estimate CTA").
import type { ReactNode } from 'react';

const PHOTO = 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/04/01044611/Larch-Ln-exterior-edit.jpg';
const POINTS = ['Free, with no obligation', 'Priced from your actual lot', 'Licensed, bonded and insured'];

interface Props {
  id: string;
  eyebrow: ReactNode;
  title: ReactNode;
  text: ReactNode;
  href: string;
  label: string;
  phone: { e164: string; display: string };
}

export default function EstimateCta({ id, eyebrow, title, text, href, label, phone }: Props) {
  return (
    <section className="imk-ecta" aria-labelledby={id}>
      <div className="imk-ecta__card">
        <div className="imk-ecta__copy">
          <p className="imk-ecta__eyebrow">{eyebrow}</p>
          <h2 className="imk-ecta__title" id={id}>
            {title}
          </h2>
          <p className="imk-ecta__text">{text}</p>
          <ul className="imk-ecta__points">
            {POINTS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="imk-ecta__actions">
            <a className="imk-ecta__btn" href={href}>
              {label} <span aria-hidden="true">→</span>
            </a>
            <a className="imk-ecta__phone" href={`tel:${phone.e164}`}>
              <span aria-hidden="true" className="imk-ecta__phone-icon" />
              {phone.display}
            </a>
          </div>
        </div>
        <figure className="imk-ecta__photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PHOTO} alt="A finished IMKAT ADU" loading="lazy" />
          <figcaption>
            <strong>250+</strong> ADUs designed &amp; built
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
