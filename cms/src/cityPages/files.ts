// Reading and writing the city page files through the content store.
import { editToPage, pageName, pageToEdit, stringify, type LayoutFile, type PageFile } from './convert';
import { contentStore, type ContentStore } from './store';

export const DIR = 'content/city-pages';

const layouts = new Map<string, LayoutFile>();
export async function readLayout(layout: string, store: ContentStore = contentStore()): Promise<LayoutFile> {
  const hit = layouts.get(layout);
  if (hit) return hit;
  const f = await store.read(`${DIR}/layouts/${layout}.json`);
  if (!f) throw new Error(`no layout ${layout} in ${DIR}/layouts/`);
  const l = JSON.parse(f.text) as LayoutFile;
  layouts.set(layout, l);
  return l;
}

/** The CMS document of a page file */
export async function docFromFile(file: string, store: ContentStore = contentStore()) {
  const f = await store.read(file);
  if (!f) throw new Error(`no file ${file}`);
  const page = JSON.parse(f.text) as PageFile;
  const layout = await readLayout(page.layout, store);
  return {
    path: page.path,
    name: pageName(page, layout),
    layout: page.layout,
    file,
    fileSha: f.sha,
    source: f.text,
    content: { [`l${page.layout}`]: pageToEdit(page, layout) },
  };
}

/** The file text after the editor's changes; `changed` names the widgets that differ */
export async function fileFromDoc(doc: { source: string; layout: string; [k: string]: any }, store: ContentStore = contentStore()) {
  const page = JSON.parse(doc.source) as PageFile;
  const layout = await readLayout(page.layout, store);
  const { page: next, changed } = editToPage(page, layout, doc.content?.[`l${page.layout}`]);
  return { text: changed.length ? stringify(next) : doc.source, changed };
}
