'use client';
import Link from 'next/link';
import { mapHref } from '@/lib/links';

export function openModal(kind = 'estimate') {
  window.dispatchEvent(new CustomEvent('imkat:modal', { detail: kind }));
}

export default function SmartLink({ href, children, className, ...rest }) {
  if (href === '#estimate' || href === '#brochure') {
    return (
      <button type="button" className={className} onClick={() => openModal(href.slice(1))} {...rest}>
        {children}
      </button>
    );
  }
  const to = mapHref(href);
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    const external = to.startsWith('http') && !to.includes('imkatconstruction.com');
    return (
      <a href={to} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={to} className={className} {...rest}>
      {children}
    </Link>
  );
}
