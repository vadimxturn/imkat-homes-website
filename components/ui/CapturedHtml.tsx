import { createElement } from 'react';
import { splitOuter, toProps } from '@/lib/render/outer';

interface CapturedHtmlProps {
  /** One element of captured HTML, with its contents */
  html: string;
  /** Named in the error when the piece is not one element */
  name: string;
}

/** Shows a piece of captured HTML as it is, without an extra wrapper around it */
export default function CapturedHtml({ html, name }: CapturedHtmlProps) {
  if (!html.trim()) return null;
  const { tag, attrs, inner } = splitOuter(html, name);
  return createElement(tag, { ...toProps(attrs), dangerouslySetInnerHTML: { __html: inner } });
}
