import { getShell } from '@/lib/content';
import { svgFiles } from '@/lib/svg';

// Drawings shared by every page's footer and popups (see lib/svg.js). File names are content hashes, so cache for good.
export const dynamic = 'force-static';
export const dynamicParams = false;

const shell = getShell();
const files = svgFiles([...Object.values(shell.parts), ...Object.values(shell.popups)]);

export function generateStaticParams() {
  return Object.keys(files).map((file) => ({ file }));
}

export async function GET(_request, { params }) {
  const { file } = await params;
  return new Response(files[file], {
    headers: { 'content-type': 'image/svg+xml; charset=utf-8', 'cache-control': 'public, max-age=31536000, immutable' },
  });
}
