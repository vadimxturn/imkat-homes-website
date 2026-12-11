import { listingRoute } from '@/cms/pages/listing';

const r = listingRoute('/reno/adu-projects/');
export const revalidate = 3600;
export const generateMetadata = r.generateMetadata;
export default r.Page;
