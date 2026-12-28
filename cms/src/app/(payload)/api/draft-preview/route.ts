// The preview's build on Vercel asks here for its files and says how it went (src/preview/jobs.ts)
import config from '@payload-config';
import { getPayload } from 'payload';
import { buildRequest } from '@/preview/jobs';

export const dynamic = 'force-dynamic';

const handle = async (request: Request) => buildRequest(await getPayload({ config }), request);
export { handle as GET, handle as POST };
