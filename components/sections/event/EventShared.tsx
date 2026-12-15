// Benefits, reviews, interior packages, recent projects and questions: the same on every event page of the site
import CapturedHtml from '@/components/ui/CapturedHtml';
import type { EventSectionProps } from './context';
import type { EventSharedSection } from '@/types/templates';

// The first four photos of a page load at once (lib/images.js lazyImages); the event's own photo and host come first
const EAGER = 4;

export default function EventShared({ ctx }: EventSectionProps<EventSharedSection>) {
  let eager = EAGER - 1 - (ctx.event.hostHtml ? 1 : 0);
  return (
    <>
      {ctx.shared.map((block, i) => {
        const html = ctx.polish(block, Math.max(0, eager));
        eager -= (html.match(/<img\b/g) ?? []).length; // counted after polishing: Reno reviews add photos
        return <CapturedHtml key={i} html={html} name={`shared event block ${i + 1}`} />;
      })}
    </>
  );
}
