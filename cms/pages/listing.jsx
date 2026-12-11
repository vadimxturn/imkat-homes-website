import { notFound } from 'next/navigation';
import WpPage from '@/components/WpPage';
import { getPage, metadataFor } from '@/lib/content';
import { siteOf } from '@/cms/lib/cms';
import { listingHtml } from '@/cms/lib/renderEntries';

// Pages that list CMS entries (events, projects). Rebuilt hourly so past events drop off,
// and right away when an entry is edited (see cms/lib/revalidate.js).
export function listingRoute(path) {
  return {
    revalidate: 3600,
    generateMetadata: async () => {
      const page = getPage(path);
      return page ? metadataFor(path, page) : {};
    },
    Page: async function ListingPage() {
      const page = getPage(path);
      if (!page) notFound();
      const html = await listingHtml(path, siteOf(path));
      return <WpPage page={page} html={html ?? undefined} />;
    },
  };
}
