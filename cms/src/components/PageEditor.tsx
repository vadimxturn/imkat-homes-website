'use client';
// The screen of a website page (collections/SitePages.ts): its sections in page order, each with its texts, links,
// photos and questions. The fields come with the entry (`outline`); this component edits `values`, one per place.
// Built with the free UI Stacks components (components/ui/).
import { useField, useFormFields, useListDrawer } from '@payloadcms/ui';
import type { JSONFieldClientProps } from 'payload';
import { memo, useCallback, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, CircleHelp, ImageIcon, Link2, Plus, Trash2, Type, Undo2 } from 'lucide-react';
import type { PageField, PageSection, PhotoValue, QuestionValue } from '../contentTypes/sitePages';
import { Accordion } from './ui/accordion';
import { AlertBanner } from './ui/alert-banner';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { EmptyState } from './ui/empty-state';
import { FilterChips } from './ui/filter-chips';
import { Input } from './ui/input';
import { SearchInput } from './ui/search-input';
import { Textarea } from './ui/textarea';
import { RichText } from './RichText';

type Values = Record<string, unknown>;
type SetPlace = (at: string, v: unknown) => void;
const equal = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const plain = (v: unknown): string => (typeof v === 'string' ? v.replace(/<[^>]+>/g, ' ') : JSON.stringify(v ?? ''));

// a text stored as "Design &amp; Finishes" is shown and typed as "Design & Finishes"
const ENTITY = /&(#\d+|#x[\da-f]+|[a-z]+\d*);/i;
// by hand, not with the browser's parser: the server draws this screen too
const NAMED: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', ndash: '–', mdash: '\u2014', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…', bull: '•', middot: '·', frac12: '½', sup2: '²', times: '×', deg: '°', reg: '®', trade: '™', copy: '©', rarr: '→' };
const decode = (s: string) =>
  s.replace(/&(#\d+|#x[\da-f]+|[a-z]+\d*);/gi, (all, e: string) => (e[0] !== '#' ? (NAMED[e] ?? all) : String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1)))));
const encode = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\u00a0/g, '&nbsp;');

const GROUPS = [
  { value: 'texts', label: 'Texts', icon: <Type size={14} />, kinds: ['text', 'rich'] },
  { value: 'photos', label: 'Photos', icon: <ImageIcon size={14} />, kinds: ['photo'] },
  { value: 'links', label: 'Links', icon: <Link2 size={14} />, kinds: ['link'] },
  { value: 'questions', label: 'Questions', icon: <CircleHelp size={14} />, kinds: ['questions'] },
];

export function PageEditor({ path }: JSONFieldClientProps & { path: string }) {
  const { value, setValue } = useField<Values>({ path });
  const outline = useFormFields(([f]) => f?.outline?.value) as PageSection[] | undefined;
  const pagePath = useFormFields(([f]) => f?.path?.value) as string | undefined;
  const follows = useFormFields(([f]) => f?.follows?.value) as string | undefined;
  const followers = (useFormFields(([f]) => f?.followers?.value) as { path: string }[] | undefined) ?? [];
  const [find, setFind] = useState('');
  const [show, setShow] = useState<string[]>([]);
  const [open, setOpen] = useState<string[]>(outline?.length ? [outline[0]!.name] : []);

  const values = useRef<Values>({});
  values.current = value ?? {};
  const place: SetPlace = useCallback((at, v) => {
    values.current = { ...values.current, [at]: v };
    setValue(values.current);
  }, [setValue]);

  const all = useMemo(() => (outline ?? []).flatMap((s) => s.fields), [outline]);
  const isChanged = (f: PageField) => value?.[f.at] !== undefined && value[f.at] !== null && !equal(value[f.at], f.now);
  const changed = all.filter(isChanged).length;
  const query = find.trim().toLowerCase();
  const kinds = GROUPS.filter((g) => show.includes(g.value)).flatMap((g) => g.kinds);
  const filtering = Boolean(query || show.length);
  const sections = (outline ?? [])
    .map((s) => ({
      ...s,
      count: s.fields.filter(isChanged).length,
      fields: s.fields.filter((f) => (!kinds.length || kinds.includes(f.kind) || (show.includes('changed') && isChanged(f))) && (show.length !== 1 || show[0] !== 'changed' || isChanged(f)) && (!query || plain(value?.[f.at] ?? f.now).toLowerCase().includes(query))),
    }))
    .filter((s) => s.fields.length);

  if (!outline) return null;
  return (
    <div className="uis flex flex-col gap-4 pb-10">
      {follows && (
        <AlertBanner variant="info" title={`This page follows ${follows}`}>
          Texts marked “From the main page” change when that page changes. Edit one here and this page keeps its own.
        </AlertBanner>
      )}
      {followers.length > 0 && (
        <AlertBanner variant="warning" title={`${followers.length} other ${followers.length === 1 ? 'page uses' : 'pages use'} these texts`}>
          A change here also shows on {followers.map((f) => f.path).join(', ')}, except where that page has its own text.
        </AlertBanner>
      )}
      <div className="flex flex-col gap-3 rounded-2xl bg-surface p-4 shadow-[var(--shadow-card)]">
        <SearchInput value={find} onValueChange={setFind} shortcut={false} maxRecent={0} recent={[]} placeholder="Find a text on this page" aria-label="Find a text on this page" />
        <FilterChips
          aria-label="Show"
          size="sm"
          multiple={false}
          value={show}
          onValueChange={setShow}
          all="Everything"
          allCount={all.length}
          options={[
            ...GROUPS.map(({ kinds: k, ...g }) => ({ ...g, count: all.filter((f) => k.includes(f.kind)).length })).filter((g) => g.count),
            ...(changed ? [{ value: 'changed', label: 'Changed by you', icon: <Undo2 size={14} />, count: changed }] : []),
          ]}
        />
      </div>
      {sections.length ? (
        <Accordion
          variant="separated"
          type="multiple"
          headingLevel={2}
          value={filtering ? sections.map((s) => s.name) : open}
          onValueChange={(v) => !filtering && setOpen(v)}
          items={sections.map((s) => ({
            value: s.name,
            title: `${s.label}${s.title && s.title !== s.label ? `: ${s.title}` : ''}${s.count ? ` · ${s.count} changed` : ''}`,
            content: <Section fields={s.fields} values={value ?? {}} place={place} page={pagePath ?? '/'} follows={Boolean(follows)} />,
          }))}
        />
      ) : (
        <EmptyState variant="no-results" title="Nothing found" description="No text on this page matches. Try a shorter word." primaryAction={{ label: 'Show everything', onClick: () => (setFind(''), setShow([])) }} />
      )}
    </div>
  );
}

function Section({ fields, values, place, page, follows }: { fields: PageField[]; values: Values; place: SetPlace; page: string; follows: boolean }) {
  // the fields of one list item stand in one box
  const boxes: { group?: string; fields: PageField[] }[] = [];
  for (const f of fields) {
    const last = boxes.at(-1);
    if (last && last.group === f.group) last.fields.push(f);
    else boxes.push({ group: f.group, fields: [f] });
  }
  return (
    <div className="flex flex-col gap-4 pt-1 pb-2">
      {boxes.map((b) => (
        <div key={b.fields[0]!.at} className={b.group ? 'flex flex-col gap-3 rounded-xl bg-subtle p-3' : 'flex flex-col gap-4'}>
          {b.group && <p className="text-[12px] font-semibold text-fg-muted">{b.group}</p>}
          {b.fields.map((f) => <Place key={f.at} f={f} v={values[f.at] ?? f.now} place={place} page={page} follows={follows} />)}
        </div>
      ))}
    </div>
  );
}

const Place = memo(function Place({ f, v, place, page, follows }: { f: PageField; v: unknown; place: SetPlace; page: string; follows: boolean }) {
  const changed = !equal(v, f.now);
  const set = (next: unknown) => place(f.at, next);
  return (
    <div>
      <div className="mb-1.5 flex min-h-6 items-center gap-2">
        <span className="text-[13px] font-medium text-fg">{f.label}</span>
        {follows && !f.own && !changed && <Badge size="sm" variant="outline">From the main page</Badge>}
        {changed && <Badge size="sm" tone="accent">Changed</Badge>}
        {changed && <Button className="ml-auto" type="button" size="xs" variant="ghost" leadingIcon={<Undo2 />} onClick={() => set(f.now)}>Undo</Button>}
      </div>
      {f.kind === 'text' && <PlainText f={f} v={v as string} set={set} />}
      {f.kind === 'rich' && <RichText label={f.label} value={v as string} onChange={set} />}
      {f.kind === 'link' && <Input aria-label={f.label} leadingIcon={<Link2 />} value={v as string} onValueChange={(t) => set(t.trim())} placeholder="/contact-us/ or https://…" />}
      {f.kind === 'photo' && <Photo v={v as PhotoValue} now={f.now} set={set} page={page} />}
      {f.kind === 'questions' && <Questions v={v as QuestionValue[]} set={set} />}
    </div>
  );
});

function PlainText({ f, v, set }: { f: PageField; v: string; set: (v: string) => void }) {
  const coded = ENTITY.test(f.now as string);
  const props = { 'aria-label': f.label, value: coded ? decode(v) : v, onValueChange: (t: string) => set(coded ? encode(t) : t) };
  // one line stays one line: the website shows a line break as a space
  return (f.now as string).length > 80 ? <Textarea {...props} minRows={2} /> : <Input {...props} />;
}

/** Also on the blog post form (PostFields.tsx) */
export function Photo({ v, now, set, page }: { v: PhotoValue; now: PhotoValue; set: (v: PhotoValue) => void; page: string }) {
  const [ListDrawer, , { closeDrawer, openDrawer }] = useListDrawer({ collectionSlugs: ['media'], selectedCollection: 'media' });
  const [byAddress, setByAddress] = useState(false);
  // a photo of the website itself (/wp/img/…) is shown from there
  const src = v.src.startsWith('/') ? `https://imkat-homes-website.vercel.app${v.src}` : v.src;
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-surface p-3 shadow-[var(--shadow-hairline)] sm:flex-row">
      {src ? <img src={src} alt="" loading="lazy" className="h-28 w-40 shrink-0 rounded-lg bg-muted object-cover" /> : <div className="grid h-28 w-40 shrink-0 place-items-center rounded-lg bg-muted text-fg-subtle"><ImageIcon size={22} aria-hidden /></div>}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" leadingIcon={<ImageIcon />} onClick={openDrawer}>{src ? 'Choose another photo' : 'Choose a photo'}</Button>
          <Button type="button" size="sm" variant="ghost" onClick={() => setByAddress(!byAddress)}>{byAddress ? 'Hide address' : 'Use a photo address'}</Button>
        </div>
        {byAddress && <Input size="sm" label="Photo address" value={v.src} onValueChange={(t) => set(t.trim() === now.src ? { ...now, alt: v.alt } : { src: t.trim(), alt: v.alt })} />}
        <Input size="sm" label="What the photo shows" hint="Read aloud to blind visitors, and used by Google." value={v.alt} onValueChange={(alt) => set({ ...v, alt })} />
      </div>
      <ListDrawer
        onSelect={({ doc }) => {
          const m = doc as unknown as { url?: string; alt?: string; width?: number; height?: number };
          if (m.url) set({ src: m.url, alt: m.alt || v.alt, ...(m.width && m.height ? { width: m.width, height: m.height } : {}) });
          closeDrawer();
        }}
      />
      <span className="sr-only">{page}</span>
    </div>
  );
}

function Questions({ v, set }: { v: QuestionValue[]; set: (v: QuestionValue[]) => void }) {
  const put = (i: number, q: Partial<QuestionValue>) => set(v.map((x, n) => (n === i ? { ...x, ...q } : x)));
  const move = (i: number, by: number) => {
    const next = [...v];
    [next[i], next[i + by]] = [next[i + by]!, next[i]!];
    set(next);
  };
  return (
    <div className="flex flex-col gap-3">
      {v.map((q, i) => (
        <div key={i} className="flex flex-col gap-2 rounded-xl bg-subtle p-3">
          <div className="flex items-center gap-1">
            <span className="mr-auto text-[12px] font-semibold text-fg-muted">Question {i + 1}</span>
            <Button type="button" size="xs" variant="ghost" aria-label={`Move question ${i + 1} up`} disabled={!i} onClick={() => move(i, -1)}><ArrowUp size={14} /></Button>
            <Button type="button" size="xs" variant="ghost" aria-label={`Move question ${i + 1} down`} disabled={i === v.length - 1} onClick={() => move(i, 1)}><ArrowDown size={14} /></Button>
            <Button type="button" size="xs" variant="ghost" aria-label={`Remove question ${i + 1}`} disabled={v.length === 1} onClick={() => set(v.filter((_, n) => n !== i))}><Trash2 size={14} /></Button>
          </div>
          <Input aria-label={`Question ${i + 1}`} placeholder="Question" value={q.question} onValueChange={(question) => put(i, { question })} />
          <RichText label={`Answer ${i + 1}`} value={q.answerHtml} onChange={(answerHtml) => put(i, { answerHtml })} block />
        </div>
      ))}
      <div><Button type="button" size="sm" variant="outline" leadingIcon={<Plus />} onClick={() => set([...v, { question: '', answerHtml: '' }])}>Add a question</Button></div>
    </div>
  );
}
