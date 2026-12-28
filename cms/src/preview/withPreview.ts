// Adds the "Preview draft" button and its two addresses to a collection (docs/cms-preview.md):
//   POST /api/<collection>/<id>/draft-preview   make a preview of the saved draft
//   GET  /api/<collection>/<id>/draft-preview   how far it is, and its link
import { APIError, type CollectionConfig, type PayloadRequest } from 'payload';
import { draftFiles, draftOf, type PreviewSlug } from './files';
import { previewOn, previewState, startPreview } from './jobs';

const answer = (body: object) => Response.json(body, { headers: { 'Cache-Control': 'private, no-store' } });
const idOf = (req: PayloadRequest) => {
  if (!req.user) throw new APIError('Please log in.', 401, null, true);
  const id = Number(req.routeParams?.id);
  if (!Number.isInteger(id)) throw new APIError('Not found.', 404, null, true);
  return id;
};

export const withPreview = (config: CollectionConfig): CollectionConfig => {
  const slug = config.slug as PreviewSlug;
  const edit = config.admin?.components?.edit;
  return {
    ...config,
    admin: {
      ...config.admin,
      components: {
        ...config.admin?.components,
        edit: { ...edit, beforeDocumentControls: [...(edit?.beforeDocumentControls ?? []), { path: '/components/DraftPreview#DraftPreview', clientProps: { on: previewOn() } }] },
      },
    },
    endpoints: [
      ...(config.endpoints || []),
      {
        path: '/:id/draft-preview',
        method: 'post',
        handler: async (req) => {
          const id = idOf(req);
          await startPreview(req.payload, `${slug}:${id}`, await draftFiles(req, slug, id));
          return answer(await previewState(req.payload, `${slug}:${id}`));
        },
      },
      {
        path: '/:id/draft-preview',
        method: 'get',
        handler: async (req) => {
          const id = idOf(req);
          await draftOf(req, slug, id); // refused when the user may not read the entry
          return answer(await previewState(req.payload, `${slug}:${id}`));
        },
      },
    ],
  };
};
