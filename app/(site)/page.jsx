import WpPage from '@/components/WpPage';
import { getPage, metadataFor } from '@/lib/content';

const page = getPage('/');

export const metadata = metadataFor('/', page);

export default function Home() {
  return <WpPage page={page} />;
}
