// Redirects (CMS31): old addresses of the website that lead to a page of today. The list is content/settings/redirects.json,
// read by redirects.mjs. The redirects in the website's code are not shown here and cannot be changed.
import { REDIRECTS_FILE, redirectsOf, redirectsProblem, redirectsText, tidyAddress, type Redirect } from '../contentTypes/redirects';
import { addressesNow, fileGlobal, refuse } from './publishFile';

export const Redirects = fileGlobal({
  slug: 'redirects',
  label: 'Redirects',
  description: 'Old addresses that lead to a page of the website, for example after a page got another address. Search engines and browsers remember a redirect, so check the new address before you publish.',
  file: REDIRECTS_FILE,
  part: 'redirects',
  tidy(data) {
    if (data.list === undefined) return;
    if (data.list !== null && !Array.isArray(data.list)) throw refuse('Not saved: the redirects must be a list.', 400);
    data.list = (data.list ?? []).map((r: Partial<Redirect> | null) => ({ ...r, from: tidyAddress(r?.from), to: tidyAddress(r?.to) }));
  },
  async text(data, now, req) {
    const list: Redirect[] = (data.list ?? []).map(({ from, to }: Redirect) => ({ from, to }));
    const problem = redirectsProblem(list, redirectsOf(now), await addressesNow(req));
    if (problem) throw refuse(`Not published. ${problem}`, 400);
    return redirectsText(list);
  },
  fields: [
    {
      name: 'list',
      label: 'Redirects',
      labels: { singular: 'redirect', plural: 'redirects' },
      type: 'array',
      admin: { components: { RowLabel: '/components/cells#RedirectLabel' } },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'from', label: 'Old address', type: 'text', admin: { placeholder: '/old-page/', width: '50%' } },
            { name: 'to', label: 'New address', type: 'text', admin: { placeholder: '/contact-us/', width: '50%' } },
          ],
        },
      ],
    },
  ],
});
