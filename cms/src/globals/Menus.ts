// Menu and footer (CMS31): the texts and links of the header menu, phone menu and footer, one screen for the main site
// (the office sites show its menu) and one for Reno, because each is its own file. The items are fixed: none can be
// added, moved or removed (rule 0 of CLAUDE.md). What is editable: contentTypes/menus.ts.
import { onWebsite } from '../admin/plain';
import { MENU_FILES, menuOutline, menuProblem, menuText, menuValues, tidyMenu } from '../contentTypes/menus';
import { pageProblem } from '../contentTypes/redirects';
import type { WebsiteAddresses } from '../contentTypes/websiteAddresses';
import { addressesNow, fileGlobal, refuse } from './publishFile';

const isObject = (v: unknown) => typeof v === 'object' && v !== null && !Array.isArray(v);
const menu = (site: 'main' | 'reno', name: string, where: string) =>
  fileGlobal({
    slug: `menu-${site}`,
    label: `Menu and footer: ${name}`,
    description: `Texts and links of the menu, the phone menu and the footer ${where}. The menu and the phone menu share their texts; the footer has its own. Keep a text about as long as it was, so that it fits. Items cannot be added, moved or removed. Phone numbers and the licence are under Site & Office Settings.`,
    file: MENU_FILES[site],
    part: 'menus',
    preview: () => onWebsite(site === 'reno' ? '/reno/' : '/'),
    tidy(data, source) {
      if (data.values === undefined) return;
      if (!isObject(data.values)) throw refuse('Not saved: the texts of the menu are missing.', 400);
      data.values = tidyMenu(source, data.values);
    },
    async text(data, now, req) {
      let site: Promise<WebsiteAddresses> | undefined;
      const problem = await menuProblem(now, data.values, async (address) => (address === '/sitemap.xml' ? null : pageProblem(address, await (site ??= addressesNow(req)))));
      if (problem) throw refuse(`Not published. ${problem}`, 400);
      const text = menuText(now, data.values);
      data.values = menuValues(text);
      return text;
    },
    fields: [
      { name: 'values', type: 'json', label: false, admin: { components: { Field: '/components/PageEditor#PageEditor' } } },
      // the sections of the screen, from the file as it was loaded; not stored
      { name: 'outline', type: 'json', virtual: true, admin: { hidden: true }, hooks: { afterRead: [({ siblingData }) => (siblingData.source ? menuOutline(siblingData.source) : null)] } },
    ],
  });

export const MenuMain = menu('main', 'main site', 'of the main site and the office sites');
export const MenuReno = menu('reno', 'Reno', 'of the Reno site');
