// What the package is like, then its kitchen, bathroom and interior finishes
import { Container, Heading, Shortcode, Widget } from '@/components/elementor/Elementor';
import type { PackageSectionProps } from './context';
import type { Finish, FinishGroup } from '@/types/package';

const GROUPS: { group: FinishGroup; id: string; title: string }[] = [
  { group: 'kitchen', id: 'dc143be', title: 'Kitchen Finishes' },
  { group: 'bathroom', id: '51cacb8', title: 'Bathroom Finishes' },
  { group: 'interior', id: 'a7171c0', title: 'Interior Elements' },
];

// finishes that may have more than one photo hold them in a row, with the theme's class
const PHOTO_ROW: Record<string, string> = { 'backsplash-item-1': 'backsplash-images', 'backsplash-item-2': 'backsplash-images', 'shower-enclosure-item': 'shower-enclosure-images' };

function Photos({ slot, photos }: Finish) {
  const images = photos.map((src) => <img alt="" loading="lazy" src={src} key={src} />);
  if (slot === 'Hardware-item') return <div className="hardware-images hardware-images">{images}</div>;
  const boxes = images.map((img) => (
    <div className="finish-image" key={img.key}>
      {img}
    </div>
  ));
  return PHOTO_ROW[slot] ? <div className={PHOTO_ROW[slot]}>{boxes}</div> : boxes;
}

export default function PackageFinishes({ pkg }: PackageSectionProps) {
  return (
    <Container id="ad9e4b1" layout="boxed" level="parent">
      <Heading id="9b6727d">Overview</Heading>
      <Widget id="6f810db" type="text-editor" extra={['elementor-widget__width-initial']}>
        {pkg.overview}
      </Widget>
      {GROUPS.map(({ group, id, title }) => (
        <Shortcode id={id} key={id}>
          <div className={`${group}-finishes package-finishes package-${pkg.number}`}>
            <div className="finishes-title-wrapper">
              <h2 className="finishes-title">{title}</h2>
              <svg fill="none" height="1" viewBox="0 0 790 1" width="790" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0.5H790" stroke="#EDDCC7" />
              </svg>
            </div>
            <div className="finishes-grid">
              {pkg.finishes[group].map((finish) => (
                <div className={`finish-item ${finish.slot}`} key={finish.slot}>
                  <Photos {...finish} />
                  <div className="finish-content">
                    <strong>{finish.label}</strong> <span>{finish.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Shortcode>
      ))}
    </Container>
  );
}
