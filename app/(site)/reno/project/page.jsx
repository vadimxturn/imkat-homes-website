import { listingRoute } from '@/cms/pages/listing';

const r = listingRoute('/reno/project/');
export const revalidate = 3600;
export const generateMetadata = r.generateMetadata;
export default r.Page;
