// The screens of CMS12: city ad pages, model plans, interior packages, shared questions, Google reviews. What each one
// reads and writes: contentTypes/valueTypes.ts; publishing: publishValues.ts. Entries come from the website's files
// (npm run import:all -- landing-pages model-pages package-pages faq-sets google-reviews).
import type { CollectionConfig, Field } from 'payload';
import { siteAccess } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { bySite, noOwnPages, notSuper, onWebsite, SUPER_ONLY } from '../admin/plain';
import { contentStore } from '../cityPages/store';
import { faqSets, googleReviews, landingPages, modelPages, packagePages, type ValueType } from '../contentTypes/valueTypes';
import { fixed, publishValues } from './publishValues';
import { restoreAsDraft } from './restoreAsDraft';

const text = (name: string, label: string, description?: string): Field => ({ name, label, type: 'text', admin: { description } });
const long = (name: string, label: string, description?: string, rows = 3): Field => ({ name, label, type: 'textarea', admin: { description, rows } });
const rich = (name: string, label: string, description?: string): Field => ({ name, label, type: 'textarea', admin: { description, components: { Field: '/components/RichField#RichField' } } });
const row = (...fields: Field[]): Field => ({ type: 'row', fields });
/** A photo: an upload, or its address. Publish puts the address of an upload into the field (publishValues.ts) */
const photo = (name: string, label: string, description?: string): Field[] => [
  { name: `${name}Media`, label: `${label}: upload a new one (optional)`, type: 'upload', relationTo: 'media' },
  text(name, `${label} address`, description),
];
const key = fixed({ name: 'key', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } });
const path = fixed({ name: 'path', label: 'Page address', type: 'text', admin: { readOnly: true, position: 'sidebar' } });

const collection = (type: ValueType, config: Omit<CollectionConfig, 'slug' | 'access' | 'versions'>): CollectionConfig => ({
  ...config,
  slug: type.slug,
  versions: { drafts: true, maxPerDoc: 50 },
  access: siteAccess(),
  hooks: restoreAsDraft({ ...config.hooks, beforeChange: [publishValues(type)] }),
});

export const LandingPages = collection(landingPages, {
  labels: { singular: 'City ad page', plural: 'City ad pages' },
  admin: {
    useAsTitle: 'city',
    group: 'Pages',
    defaultColumns: ['city', 'path', '_status', 'updatedAt'],
    listSearchableFields: ['city', 'path'],
    description: 'The 14 pages Google and Facebook ads lead to, such as /stockton/. Search engines do not list them. The rest of their text is shared by all 14.',
    preview: (doc) => onWebsite(doc.path),
    hidden: notSuper,
  },
  defaultSort: 'path',
  fields: [
    siteField(SITE_OF.main), key, path,
    text('city', 'City', 'In the large heading and the texts of the page'),
    long('title', 'Search title', undefined, 1),
    long('description', 'Search description'),
    ...photo('mapUrl', 'Map photo'),
    text('mapAlt', 'Map description', 'Read aloud to people who cannot see the map'),
    { name: 'areas', label: 'Areas beside the map', type: 'array', admin: { initCollapsed: false, description: 'The page has a place for each of these names: change them, the number stays the same.' }, fields: [text('name', 'Area')] },
    {
      type: 'collapsible', label: 'This city’s own wording', admin: { description: 'An empty line shows the text all cities share.' },
      fields: [
        text('team', 'Team', 'Shared text: “one CA team”'),
        text('family', 'Family business', 'Shared text: “is a CA family business”'),
        text('localTeam', 'Local team', 'Shared text: “Local team”'),
        long('projectsText', 'Projects', 'Shared text: “Every IMKAT project reflects craftsmanship, trust, and long-term value.”', 2),
        text('areasTitle', 'Areas heading', 'Shared text: “Serving” and the city'),
        text('areasText', 'Areas text', 'Shared text: “We build across the (city) region”'),
      ],
    },
  ],
});

export const ModelPages = collection(modelPages, {
  labels: { singular: 'Model', plural: 'Models' },
  admin: {
    useAsTitle: 'name',
    group: 'Pages',
    defaultColumns: ['name', 'area', 'bedrooms', 'franchise', '_status'],
    listSearchableFields: ['name', 'path'],
    description: 'The ADU plans. Publish changes the model’s page and its cards on the other pages. The main site and Reno have their own page of each model. Prices come from the cost calculator, and follow the size.',
    preview: (doc) => onWebsite(doc.path),
    baseFilter: bySite(),
    hidden: noOwnPages,
  },
  defaultSort: 'path',
  fields: [
    siteField(SITE_OF.byPath), key, path,
    text('name', 'Name'),
    row(text('area', 'Size (sq ft)'), text('bedrooms', 'Bedrooms'), text('bathrooms', 'Bathrooms'), text('closets', 'Closets')),
    rich('introHtml', 'Floor plan overview'),
    ...photo('heroPhoto', 'Main photo', 'Behind the top of the page, and on the model’s cards'),
    ...photo('planUrl', 'Floor plan'),
    text('planAlt', 'Floor plan description', 'Read aloud to people who cannot see the plan'),
    { name: 'styles', label: 'Styles', type: 'array', admin: { initCollapsed: true, description: 'The tabs with a photo of each style. The first is open when the page loads.' }, fields: [text('name', 'Style'), ...photo('url', 'Photo')] },
    text('designerUrl', '3D design tool link', 'Where “Build This Model” leads'),
  ],
});

export const PackagePages = collection(packagePages, {
  labels: { singular: 'Interior package', plural: 'Interior packages' },
  admin: {
    useAsTitle: 'name',
    group: 'Pages',
    defaultColumns: ['name', 'summary', '_status', 'updatedAt'],
    description: 'The four interior packages. The finishes are written once and show on both the main and the Reno page. The cards on the Interior page are changed under Website pages.',
    preview: (doc) => onWebsite(doc.path),
    hidden: notSuper,
  },
  defaultSort: 'key',
  fields: [
    siteField(SITE_OF.main), key, path,
    text('name', 'Name'),
    ...photo('photo', 'Main photo', 'At the top of the page, and on the other packages’ pages'),
    long('summary', 'Short list of finishes', 'Under the package on the other packages’ pages', 2),
    row(long('overview', 'Opening text', undefined, 5), long('renoOverview', 'Opening text on the Reno page', undefined, 5)),
    {
      name: 'finishes', label: 'Finishes, on both pages', type: 'array', admin: { initCollapsed: true },
      fields: [
        text('title', 'Heading'),
        {
          name: 'items', label: 'Finishes', type: 'array', admin: { initCollapsed: true },
          fields: [row(text('label', 'Finish', 'Such as “Countertop”'), text('value', 'Choice', 'Such as “White quartz”')), { name: 'images', label: 'Photos', type: 'array', fields: photo('url', 'Photo') }],
        },
      ],
    },
    {
      type: 'collapsible', label: 'Google results and sharing',
      fields: [row(long('title', 'Search title', undefined, 2), long('renoTitle', 'Search title (Reno)', undefined, 2)), row(long('description', 'Search description'), long('renoDescription', 'Search description (Reno)')), ...photo('shareImage', 'Share picture', 'Shown when the page is shared in a message or post')],
    },
  ],
});

export const FaqSets = collection(faqSets, {
  labels: { singular: 'Shared questions', plural: 'Shared questions' },
  admin: {
    useAsTitle: 'name',
    group: 'Pages',
    defaultColumns: ['name', 'usedOn', '_status', 'updatedAt'],
    description: 'Questions written once and shown on many pages. City, event, blog and office pages have their own copies, which do not change here; the questions of the other pages are under Website pages.',
    baseFilter: bySite(),
    hidden: noOwnPages,
  },
  hooks: {
    afterChange: [
      // a set that builds on this one shows its new texts; one with an unpublished draft stays as it is
      async ({ doc, req }) => {
        if (req.context.importing || doc._status !== 'published') return doc;
        const { docs } = await req.payload.find({ collection: 'faq-sets', where: { base: { equals: doc.key } }, limit: 10, depth: 0, draft: true, overrideAccess: true, req });
        for (const d of docs) {
          if (d._status === 'draft') continue;
          const files = await Promise.all(faqSets.files(d).map((f) => contentStore().read(f)));
          const values = faqSets.read(files.map((f) => f!.text), d);
          await req.payload.update({ collection: 'faq-sets', id: d.id, data: { ...values, _status: 'published' }, context: { importing: true }, depth: 0, overrideAccess: true, req });
        }
        return doc;
      },
    ],
  },
  defaultSort: 'id',
  fields: [
    siteField(SITE_OF.bySite), key,
    fixed({ name: 'site', type: 'text', admin: { hidden: true } }),
    fixed({ name: 'base', type: 'text', admin: { hidden: true } }),
    fixed({ name: 'ownQuestions', type: 'checkbox', admin: { hidden: true } }),
    fixed({ name: 'name', type: 'text', admin: { hidden: true } }),
    fixed({ name: 'usedOn', label: 'Where it shows', type: 'textarea', admin: { readOnly: true } }),
    {
      type: 'collapsible', label: 'Heading and button on event pages',
      admin: { initCollapsed: true, description: 'Only events in the standard layout show these. Project and model pages have the heading of their own design.', condition: (data) => data?.key === 'common' || data?.key === 'events-reno' },
      fields: [long('title', 'Heading', 'A new line here is a new line on the page', 2), long('text', 'Text under the heading'), row(text('contact', 'Line above the button'), text('button', 'Button'))],
    },
    {
      name: 'questions', type: 'array',
      admin: { initCollapsed: true, components: { RowLabel: '/components/cells#QuestionLabel' }, description: 'The pages have a place for each question: change them or their order, the number stays the same. In a link, {site} is the site’s own address.' },
      fields: [{ name: 'key', type: 'text', admin: { hidden: true } }, text('question', 'Question'), rich('answer', 'Answer')],
    },
  ],
});

export const GoogleReviews = collection(googleReviews, {
  labels: { singular: 'Google reviews', plural: 'Google reviews' },
  admin: {
    useAsTitle: 'name',
    group: 'Pages',
    defaultColumns: ['name', 'rating', 'count', '_status', 'updatedAt'],
    description: 'The rating and the moving wall of reviews, on every page that shows them.',
    hidden: notSuper,
  },
  fields: [
    siteField(SITE_OF.main), key,
    fixed({ name: 'name', type: 'text', admin: { hidden: true } }),
    row({ name: 'rating', type: 'number', admin: { step: 0.1, description: 'As Google shows it today' } }, { name: 'count', label: 'Number of reviews', type: 'number', admin: { step: 1 } }),
    text('url', 'Link to the Google reviews'),
    {
      name: 'reviews', type: 'array',
      admin: { initCollapsed: true, components: { RowLabel: '/components/cells#ReviewLabel' }, description: 'Copy each review word for word from Google, five stars only: the page shows five stars on every card. The first half moves in the upper row, the second half in the lower one.' },
      fields: [row(text('name', 'Name'), text('date', 'Date', 'As on Google, such as “2 weeks ago”')), long('text', 'Review'), text('photo', 'Photo address', 'The reviewer’s picture on Google. Empty: the first letter of the name')],
    },
  ],
});
