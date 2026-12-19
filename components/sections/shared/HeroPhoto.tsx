// The photo behind the top of a project, model or package page: a background the live page sets in its own <style>
// (Elementor's "frontend inline css"), for one container of the layout
import { localMedia } from '@/lib/seo';

export default function HeroPhoto({ layout, container, src }: { layout: string; container: string; src: string }) {
  const box = `.elementor-${layout} .elementor-element.elementor-element-${container}`;
  const css = `${box}:not(.elementor-motion-effects-element-type-background), ${box} > .elementor-motion-effects-container > .elementor-motion-effects-layer{background-image:url("${localMedia(src)}");}`;
  return <style id="elementor-frontend-inline-css" dangerouslySetInnerHTML={{ __html: css }} />;
}
