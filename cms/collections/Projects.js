import { slugField, photoList, seoGroup, wpPathField } from './shared.js';
import { revalidateEntry } from '../lib/revalidate.js';

// Completed ADU projects: /project/<slug>/ (main) or /reno/project/<slug>/
export const Projects = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Projects' },
  admin: { useAsTitle: 'title', group: 'Content', defaultColumns: ['title', 'location', 'bedrooms', 'area', '_status'] },
  versions: { drafts: true, maxPerDoc: 25 },
  access: { read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }) },
  hooks: { afterChange: [revalidateEntry('projects')], afterDelete: [revalidateEntry('projects')] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('URL: /project/slug/ (Reno: /reno/project/slug/)'),
    { name: 'order', type: 'number', admin: { position: 'sidebar', description: 'Lower numbers show first on the projects page' } },
    {
      type: 'row',
      fields: [
        { name: 'location', type: 'text', admin: { description: 'e.g. Sacramento CA' } },
        { name: 'area', type: 'text', label: 'Area (sq ft)' },
        { name: 'yearBuilt', type: 'text', label: 'Year built' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'bedrooms', type: 'number' },
        { name: 'bathrooms', type: 'number' },
        { name: 'style', type: 'text', admin: { description: 'e.g. Modern, Classic, Duplex' } },
      ],
    },
    { name: 'description', type: 'richText', label: 'Project details' },
    { name: 'highlights', type: 'richText', label: 'Project highlights (next to the video)' },
    photoList('featuredPhotos', 'Featured photos', 'The first photo is the main image; the next 4 make the photo grid at the top'),
    photoList('gallery', 'Gallery', 'All photos for the "View all photos" gallery'),
    {
      type: 'row',
      fields: [
        { name: 'videoUrl', type: 'text', label: 'Tour video (YouTube URL)' },
        { name: 'videoCover', type: 'text', label: 'Video cover image URL' },
        { name: 'tour3dUrl', type: 'text', label: '3D tour URL' },
      ],
    },
    seoGroup,
    wpPathField,
  ],
};
