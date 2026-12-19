// The common questions blocks (content/faq/): each set of questions is written once and shown by every page type that
// uses it. A file may build on another ("base") and change only some answers. "{site}" in an answer is the site's own
// address ("/reno"), so one text serves both sites.
import fs from 'node:fs';
import path from 'node:path';
import { ContentError } from '@/lib/data/validate';
import type { SiteSettings } from '@/types/site';

export interface Faq {
  /** The head of the block, as HTML (the title has a line break) */
  title: string;
  text: string;
  contact: string;
  button: string;
  questions: { question: string; answer: string }[];
  /** The questions as search data (FAQPage), as the live pages carry it */
  schema: string;
}
export type FaqName = 'common' | 'packages' | 'events-reno' | 'reno';

type FaqFile = Partial<Faq> & { base?: FaqName; answers?: Record<string, string> };
const files = new Map<FaqName, Faq>();

function read(name: FaqName): Faq {
  const done = files.get(name);
  if (done) return done;
  const where = `content/faq/${name}.json`;
  const { base, answers = {}, ...own } = JSON.parse(fs.readFileSync(path.join(process.cwd(), where), 'utf8')) as FaqFile;
  const faq = { ...(base && read(base)), ...own } as Faq;
  for (const key of ['title', 'text', 'contact', 'button', 'schema'] as const) if (typeof faq[key] !== 'string' || !faq[key]) throw new ContentError(`${where}: "${key}" is missing`);
  if (!faq.questions?.length || faq.questions.some((q) => !q.question || !q.answer)) throw new ContentError(`${where}: every question needs a question and an answer`);
  for (const q of Object.keys(answers)) if (!faq.questions.some((x) => x.question === q)) throw new ContentError(`${where}: answers a question that is not asked: "${q}"`);
  faq.questions = faq.questions.map((q) => ({ ...q, answer: answers[q.question] ?? q.answer }));
  files.set(name, faq);
  return faq;
}

export function getFaq(name: FaqName, site: SiteSettings): Faq {
  const faq = read(name);
  return { ...faq, questions: faq.questions.map((q) => ({ ...q, answer: q.answer.replaceAll('{site}', site.basePath) })) };
}
