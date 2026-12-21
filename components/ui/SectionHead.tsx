import type { ReactNode } from 'react';
import Eyebrow from './Eyebrow';

interface SectionHeadProps {
  eyebrow: string;
  title: string;
  /** id of the title, named by the section's aria-labelledby */
  id?: string | undefined;
  text?: string;
  /** "center" for a centred head, "row" for a head with a link on the right */
  layout?: 'center' | 'row';
  /** Shown next to the head in the "row" layout */
  aside?: ReactNode;
}

/** Eyebrow, title and intro of a section */
export default function SectionHead({ eyebrow, title, id, text, layout = 'center', aside }: SectionHeadProps) {
  const copy = (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="imk-svc__title" id={id}>
        {title}
      </h2>
      {text !== undefined && <p className="imk-svc__text">{text}</p>}
    </>
  );
  if (layout === 'row') {
    return (
      <div className="imk-svc__head imk-svc__head--row">
        <div>{copy}</div>
        {aside}
      </div>
    );
  }
  return <div className="imk-svc__head imk-svc__head--center">{copy}</div>;
}
