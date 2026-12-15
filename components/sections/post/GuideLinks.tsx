// A short list of links in place of the related-post cards
import type { PostSectionProps } from './context';
import type { GuideLinksSection } from '@/types/templates';

export default function GuideLinks({ section, ctx }: PostSectionProps<GuideLinksSection>) {
  return (
    <section className="imk-reno-more">
      <h2>{ctx.t(section.title)}</h2>
      <ul>
        {section.links.map((link) => (
          <li key={link.href}>
            <a href={ctx.href(link.href)}>{ctx.t(link.label)}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
