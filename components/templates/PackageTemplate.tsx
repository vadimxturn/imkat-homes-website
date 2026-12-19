// An interior package's page (/packages/…/, /reno/packages/…/) as on https://imkatconstruction.com: the Elementor root of
// the live layout (25011), then its sections in order, each drawn from content/package-pages.json.
import type { ComponentType } from 'react';
import { getPackagePage } from '@/lib/data/packagePages';
import { getSite } from '@/lib/data/sites';
import { polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import type { PackageSectionProps } from '@/components/sections/package/context';
import HeroPhoto from '@/components/sections/shared/HeroPhoto';
import PackageHero from '@/components/sections/package/Hero';
import PackageFinishes from '@/components/sections/package/Finishes';
import PackageReviews from '@/components/sections/package/Reviews';
import PackageCta from '@/components/sections/package/Cta';
import PackageFaq from '@/components/sections/package/Faq';

const SECTIONS: ComponentType<PackageSectionProps>[] = [PackageHero, PackageFinishes, PackageReviews, PackageCta, PackageFaq];

export default function PackageTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const pkg = getPackagePage(path);
  if (!pkg) throw new Error(`PackageTemplate: no package at ${path}`);
  const reno = pkg.site === 'reno';
  const polish = (html: string) => polishHtml(reno ? renoCopy(html) : html, { site: pkg.site, wpBase, reno, eager: 0 });
  return (
    <>
      <HeroPhoto layout="25011" container="a56137a" src={pkg.hero} />
      <div
        className={`elementor elementor-25011 elementor-location-single ${pkg.post} packages type-packages status-publish has-post-thumbnail hentry`}
        data-elementor-id="25011"
        data-elementor-post-type="elementor_library"
        data-elementor-type="single-post"
      >
        {SECTIONS.map((Section, i) => (
          <Section key={i} pkg={pkg} site={getSite(pkg.site)} polish={polish} />
        ))}
      </div>
    </>
  );
}
