// Convert content/extra/reno-posts.json + content/extra/reno-posts/<id>.html <-> Posts collection fields.
export const POSTS_FILE = 'content/extra/reno-posts.json';
export const postHtmlFile = (id: string) => `content/extra/reno-posts/${id}.html`;

type Obj = Record<string, any>;

export function postFromEntry(entry: Obj, articleHtml: string) {
  return {
    slug: entry.id as string,
    path: entry.path as string,
    category: entry.category ?? '',
    title: entry.title ?? '',
    h1: entry.h1 ?? '',
    description: entry.description ?? '',
    date: entry.date ?? '',
    isoDate: entry.isoDate ?? '',
    photo: entry.photo ?? '',
    photoAlt: entry.photoAlt ?? '',
    approved: Boolean(entry.approved),
    sections: (entry.sections ?? []).map((s: Obj) => ({ sectionId: s.id ?? '', title: s.title ?? '' })),
    articleHtml,
  };
}

export function postsJsonFromEdit(source: string, entryId: string, edit: Obj): { text: string; changed: boolean } {
  const list = JSON.parse(source) as Obj[];
  const next = list.map((item) => {
    if (item.id !== entryId) return item;
    const out: Obj = {};
    for (const k of Object.keys(item)) {
      switch (k) {
        case 'category': out.category = edit.category ?? item.category; break;
        case 'title': out.title = edit.title ?? item.title; break;
        case 'h1': out.h1 = edit.h1 ?? item.h1; break;
        case 'description': out.description = edit.description ?? item.description; break;
        case 'date': out.date = edit.date ?? item.date; break;
        case 'isoDate': out.isoDate = edit.isoDate ?? item.isoDate; break;
        case 'photo': out.photo = edit.photo ?? item.photo; break;
        case 'photoAlt': out.photoAlt = edit.photoAlt ?? item.photoAlt; break;
        case 'approved': out.approved = Boolean(edit.approved ?? item.approved); break;
        case 'sections':
          out.sections = (edit.sections ?? []).map((s: Obj) => ({ id: s.sectionId ?? '', title: s.title ?? '' }));
          break;
        default: out[k] = item[k];
      }
    }
    return out;
  });
  const eol = source.endsWith('\n') ? '\n' : '';
  const text = JSON.stringify(next, null, 2) + eol;
  return { text, changed: text !== source };
}
