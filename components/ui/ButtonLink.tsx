import type { ReactNode } from 'react';

type Variant = 'solid' | 'ghost' | 'light' | 'outline-light';

const CLASS: Record<Variant, string> = {
  solid: 'imk-svc__btn',
  ghost: 'imk-svc__btn imk-svc__btn--ghost',
  light: 'imk-svc__btn imk-svc__btn--light',
  'outline-light': 'imk-svc__btn imk-svc__btn--outline-light',
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** Solid buttons point onward with an arrow; outlined ones do not */
  arrow?: boolean;
  newTab?: boolean | undefined;
}

/** A link styled as a button (`.imk-svc__btn` in custom.css) */
export default function ButtonLink({ href, children, variant = 'solid', arrow = variant === 'solid' || variant === 'light', newTab }: ButtonLinkProps) {
  return (
    <a className={CLASS[variant]} href={href} {...(newTab && { rel: 'noopener', target: '_blank' })}>
      {children}
      {arrow && (
        <>
          {' '}
          <span aria-hidden="true">→</span>
        </>
      )}
    </a>
  );
}
