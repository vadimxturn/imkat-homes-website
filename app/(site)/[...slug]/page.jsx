import { notFound } from 'next/navigation';
import WpPage from '@/components/WpPage';
import { getPage, allPaths, metadataFor, SITE_URL } from '@/lib/content';
import { getPostByPath, getAllPostPaths } from '@/cms/lib/cms';
import { renderPost, postMetadata, postSchema } from '@/cms/lib/renderPost';

// New blog posts published in the CMS get their page on first visit (then cached until edited).
export const dynamicParams = true;

function pathFrom(params) {
  const parts = (params.slug || []).map((s) => {
    try { return decodeURIComponent(s); } catch { return s; }
  });
  return '/' + parts.join('/') + '/';
}

export async function generateStaticParams() {
  const paths = new Set(allPaths().filter((p) => p !== '/'));
  for (const p of await getAllPostPaths()) paths.add(p);
  return [...paths].map((p) => ({ slug: p.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }) {
  const p = pathFrom(await params);
  const post = await getPostByPath(p);
  if (post) return postMetadata(post);
  const page = getPage(p);
  return page ? metadataFor(p, page) : {};
}

export default async function Page({ params }) {
  const p = pathFrom(await params);
  // a published CMS post wins over the captured WordPress copy of the same URL
  const post = await getPostByPath(p);
  if (post) {
    const { tpl, html } = await renderPost(post);
    return <WpPage page={{ ...tpl, schema: postSchema(post, SITE_URL) }} html={html} />;
  }
  const page = getPage(p);
  if (!page) notFound();
  return <WpPage page={page} />;
}
