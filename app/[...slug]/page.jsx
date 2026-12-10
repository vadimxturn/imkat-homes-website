import { notFound } from 'next/navigation';
import PageSections from '@/components/Sections';
import { getPage, allPaths } from '@/lib/content';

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
  const path = pathFrom(await params);
  const page = getPage(path);
  if (!page) return {};
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: path },
    openGraph: { title: page.title, description: page.description, images: page.ogImage ? [page.ogImage] : [] },
  };
}

export default async function Page({ params }) {
  const path = pathFrom(await params);
  const page = getPage(path);
  if (!page) notFound();
  return (
    <>
      <PageSections sections={page.sections} path={path} />
      {page.schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: s }} />
      ))}
    </>
  );
}
