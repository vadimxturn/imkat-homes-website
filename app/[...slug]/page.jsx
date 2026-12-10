import { notFound } from 'next/navigation';
import WpPage from '@/components/WpPage';
import { getPage, allPaths, metadataFor } from '@/lib/content';

export const dynamicParams = false;

function pathFrom(params) {
  const parts = (params.slug || []).map((s) => {
    try { return decodeURIComponent(s); } catch { return s; }
  });
  return '/' + parts.join('/') + '/';
}

export function generateStaticParams() {
  return allPaths()
    .filter((p) => p !== '/')
    .map((p) => ({ slug: p.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }) {
  const p = pathFrom(await params);
  const page = getPage(p);
  return page ? metadataFor(p, page) : {};
}

export default async function Page({ params }) {
  const page = getPage(pathFrom(await params));
  if (!page) notFound();
  return <WpPage page={page} />;
}
