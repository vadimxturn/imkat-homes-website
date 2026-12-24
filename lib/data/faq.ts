// The common questions blocks (content/faq/): each set of questions is written once and shown by every page type that
// uses it, and is edited in the CMS. A file may build on another ("base") and change only some answers, by question id. "{site}" in an answer is the site's own
// address ("/reno"), so one text serves both sites.
import fs from 'node:fs';
import path from 'node:path';
import { ContentError } from '@/lib/data/validate';
import { decode } from '@/lib/html/elements';
import type { SiteSettings } from '@/types/site';
import { withMainPhone } from '@/lib/text/phone';

export interface Faq {
  /** The head of the block, as HTML (the title has a line break) */
  title: string;
  text: string;
  contact: string;
  button: string;
  questions: { id?: string; question: string; answer: string }[];
  /** The questions as search data (FAQPage), as the live pages carry it */
  schema: string;
  /** Changed in the CMS: the search data is made from the questions, not taken from the live page */
  edited?: boolean;
}
export type FaqName = 'common' | 'packages' | 'events-reno' | 'reno';

type FaqFile = Partial<Faq> & { base?: FaqName; answers?: Record<string, string> };
const files = new Map<FaqName, Faq>();

function read(name: FaqName): Faq {
  const done = files.get(name);
  if (done) return done;
  const where = `content/faq/${name}.json`;
  const { base, answers = {}, ...own } = withMainPhone(JSON.parse(fs.readFileSync(path.join(process.cwd(), where), 'utf8'))) as FaqFile;
  const from = base && read(base);
  // a set with its own questions keeps its own search data when its base is edited
  const faq = { ...from, ...own, edited: own.edited ?? (own.questions ? false : from?.edited) } as Faq;
  for (const key of ['title', 'text', 'contact', 'button', 'schema'] as const) if (typeof faq[key] !== 'string' || !faq[key]) throw new ContentError(`${where}: "${key}" is missing`);
  if (!faq.questions?.length || faq.questions.some((q) => !q.question || !q.answer)) throw new ContentError(`${where}: every question needs a question and an answer`);
  for (const id of Object.keys(answers)) if (!faq.questions.some((x) => x.id === id)) throw new ContentError(`${where}: answers a question that is not asked: "${id}"`);
  faq.questions = faq.questions.map((q) => ({ ...q, answer: (q.id && answers[q.id]) || q.answer }));
  files.set(name, faq);
  return faq;
}

const words = (html: string) => decode(html.replace(/<\/(?:p|li|div|h\d|tr|td|th)>|<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const searchData = (questions: Faq['questions']) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((q) => ({ '@type': 'Question', name: words(q.question), acceptedAnswer: { '@type': 'Answer', text: words(q.answer) } })),
  });

export function getFaq(name: FaqName, site: SiteSettings): Faq {
  const faq = read(name);
  const questions = faq.questions.map((q) => ({ ...q, answer: q.answer.replaceAll('{site}', site.basePath) }));
  return { ...faq, questions, schema: faq.edited ? searchData(questions) : faq.schema };
}
