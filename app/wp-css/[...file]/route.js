import { lightCss, lightCssFiles } from '@/lib/backgrounds';

// Stylesheets with smaller background photos (see lib/backgrounds.js). /wp-css/x.css is the light version of /wp/x.css.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return lightCssFiles().map((href) => ({ file: href.slice('/wp/'.length).split('/') }));
}

export async function GET(_request, { params }) {
  const { file } = await params;
  return new Response(lightCss('/wp/' + file.join('/')), { headers: { 'content-type': 'text/css; charset=utf-8' } });
}
