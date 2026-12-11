import { listingRoute } from '@/cms/pages/listing';

const r = listingRoute('/events/');
export const revalidate = 3600;
export const generateMetadata = r.generateMetadata;
export default r.Page;
