'use client';
// The parts of the blog post form (collections/Posts.ts) Payload has no simple field for: the article in parts, the photo,
// the category, the date and the page address. Built with the free UI Stacks components (components/ui/).
import { useField, useFormFields, useRowLabel } from '@payloadcms/ui';
import type { DateFieldClientProps, JSONFieldClientProps, TextFieldClientProps } from 'payload';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2, Undo2 } from 'lucide-react';
import { slugFrom } from '../contentTypes/newEntry';
import { CATEGORIES, type PostPart } from '../contentTypes/posts';
import { Photo } from './PageEditor';
import { RichText } from './RichText';
import { Accordion } from './ui/accordion';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';

type Path = { path: string };
const plain = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const same = (a: PostPart | undefined, b: PostPart) => a && a.title === b.title && (a.nav ?? '') === (b.nav ?? '') && a.html === b.html;
const label = 'text-[13px] font-medium text-fg';

export function PostBody({ path }: JSONFieldClientProps & Path) {
  const { value, setValue, initialValue } = useField<PostPart[]>({ path });
  const parts = Array.isArray(value) ? value : [];
  const loaded = Array.isArray(initialValue) ? (initialValue as PostPart[]) : [];
  const [open, setOpen] = useState<string[]>(parts[0] ? [parts[0].id] : []);
  // the newest list, for a text that reports a change after another part was added
  const list = useRef<PostPart[]>(parts);
  list.current = parts;
  const set = (next: PostPart[]) => { list.current = next; setValue(next); };
  const put = (id: string, change: Partial<PostPart>) => set(list.current.map((p) => (p.id === id ? { ...p, ...change } : p)));
  const move = (i: number, by: number) => {
    const next = [...list.current];
    [next[i], next[i + by]] = [next[i + by]!, next[i]!];
    set(next);
  };
  const add = () => {
    const n = Math.max(-1, ...[...list.current, ...loaded].map((p) => Number(p.id.match(/^section-(\d+)$/)?.[1] ?? 0))) + 1;
    const id = `section-${n}`;
    set([...list.current, { id, title: '', html: '' }]);
    setOpen((o) => [...o, id]);
  };

  return (
    <div className="uis field-type flex flex-col gap-3">
      <div>
        <p className={label}>Article</p>
        <p className="text-[12.5px] text-fg-subtle">The article is made of parts. Each part has a heading, which is also in the menu beside the article. The first part can be without one, as an opening text.</p>
      </div>
      {parts.length ? (
        <Accordion
          variant="separated"
          type="multiple"
          headingLevel={3}
          value={open}
          onValueChange={setOpen}
          items={parts.map((p, i) => {
            const before = loaded.find((x) => x.id === p.id);
            const changed = !same(before, p);
            return {
              value: p.id,
              title: `${p.title || (i ? 'Part without a heading' : 'Opening text')}${changed ? (before ? ' · changed' : ' · new') : ''}`,
              content: (
                <div className="flex flex-col gap-3 pt-1 pb-2">
                  <div className="flex items-center gap-1">
                    <span className="mr-auto text-[12px] font-semibold text-fg-muted">Part {i + 1}</span>
                    {changed && before && <Button type="button" size="xs" variant="ghost" leadingIcon={<Undo2 />} onClick={() => set(list.current.map((x) => (x.id === p.id ? before : x)))}>Undo</Button>}
                    <Button type="button" size="xs" variant="ghost" aria-label={`Move part ${i + 1} up`} disabled={!i} onClick={() => move(i, -1)}><ArrowUp size={14} /></Button>
                    <Button type="button" size="xs" variant="ghost" aria-label={`Move part ${i + 1} down`} disabled={i === parts.length - 1} onClick={() => move(i, 1)}><ArrowDown size={14} /></Button>
                    <Button type="button" size="xs" variant="ghost" aria-label={`Remove part ${i + 1}`} onClick={() => (!plain(p.html) || window.confirm(`Remove “${p.title || 'this part'}” and its text?`)) && set(list.current.filter((x) => x.id !== p.id))}><Trash2 size={14} /></Button>
                  </div>
                  <Input label="Heading" value={p.title} onValueChange={(title) => put(p.id, { title })} placeholder={i ? 'What this part is about' : 'Can stay empty'} />
                  {(before?.nav || p.nav !== undefined) && <Input size="sm" label="Shorter name in the menu" hint="Empty: the heading is shown" value={p.nav ?? ''} onValueChange={(nav) => put(p.id, { nav })} />}
                  <RichText label={`Text of part ${i + 1}`} value={p.html} onChange={(html) => put(p.id, { html })} block headings />
                </div>
              ),
            };
          })}
        />
      ) : (
        <p className="text-[14px] text-fg-muted">No text yet. Start with an opening text, then add a part for each heading.</p>
      )}
      <div><Button type="button" size="sm" variant="outline" leadingIcon={<Plus />} onClick={add}>{parts.length ? 'Add a part' : 'Write the opening text'}</Button></div>
    </div>
  );
}

export function PostPhoto({ path }: TextFieldClientProps & Path) {
  const photo = useField<string>({ path });
  const alt = useField<string>({ path: 'photoAlt' });
  const width = useField<number | null>({ path: 'photoWidth' });
  const height = useField<number | null>({ path: 'photoHeight' });
  const size = (w?: number | null, h?: number | null) => (w && h ? { width: w, height: h } : {});
  return (
    <div className="uis field-type flex flex-col gap-1.5">
      <p className={label}>Photo</p>
      <Photo
        v={{ src: photo.value ?? '', alt: alt.value ?? '', ...size(width.value, height.value) }}
        now={{ src: (photo.initialValue as string) ?? '', alt: (alt.initialValue as string) ?? '', ...size(width.initialValue as number, height.initialValue as number) }}
        set={(v) => {
          photo.setValue(v.src);
          alt.setValue(v.alt);
          width.setValue(v.width ?? null);
          height.setValue(v.height ?? null);
        }}
        page=""
      />
    </div>
  );
}

/** A row of the screen "Blog categories" */
export function CategoryRow() {
  const { data, rowNumber } = useRowLabel<{ name?: string }>();
  return <span>{data?.name || `Category ${(rowNumber ?? 0) + 1}`}</span>;
}

export function PostCategory({ path }: TextFieldClientProps & Path) {
  const { value, setValue } = useField<string>({ path });
  // the list of the screen "Blog categories"
  const [names, setNames] = useState(CATEGORIES);
  useEffect(() => {
    const stop = new AbortController();
    fetch('/api/globals/blog-categories?depth=0', { credentials: 'include', signal: stop.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { categories?: { name: string }[] } | null) => { if (d?.categories?.length) setNames(d.categories.map((c) => c.name)); })
      .catch(() => {});
    return () => stop.abort();
  }, []);
  return (
    <div className="uis field-type flex flex-col gap-2">
      <p className={label} id="post-category">Category</p>
      <div role="radiogroup" aria-labelledby="post-category" className="flex flex-wrap gap-1.5">
        {names.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={value === c}
            onClick={() => setValue(c)}
            className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-select ${value === c ? 'bg-inverse text-inverse-fg' : 'bg-surface text-fg-muted shadow-[var(--shadow-hairline)] hover:text-fg'}`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** The website writes "December 18, 2026"; the browser's date box "2026-12-18" */
const toBox = (s?: string | null) => {
  const m = s?.match(/^([A-Z][a-z]+) (\d{1,2}), (\d{4})$/);
  return m && MONTHS.includes(m[1]!) ? `${m[3]}-${String(MONTHS.indexOf(m[1]!) + 1).padStart(2, '0')}-${m[2]!.padStart(2, '0')}` : '';
};
const fromBox = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return y && m && d ? `${MONTHS[m - 1]} ${d}, ${y}` : '';
};
export function PostDate({ path }: TextFieldClientProps & Path) {
  const { value, setValue } = useField<string>({ path });
  return (
    <div className="uis field-type">
      <Input type="date" label="Date" hint="The blog list shows the newest post first" value={toBox(value)} onValueChange={(v) => setValue(fromBox(v))} />
    </div>
  );
}

const CALIFORNIA = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
/** A moment as the date and time box shows it, in California: "2026-12-28T09:00" */
const toCalifornia = (at: Date) => {
  const p = Object.fromEntries(CALIFORNIA.formatToParts(at).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
};
/** The moment a date and time in California stands for, or null; an hour that summer time skips becomes the one before.
 *  While a year is typed the box gives 0002, 0020 and 0202 first: not a date yet */
const fromCalifornia = (s: string): string | null => {
  const asUtc = Date.parse(`${s}:00Z`);
  if (Number.isNaN(asUtc) || !/^[1-9]\d{3}-/.test(s)) return null;
  const off = (t: number) => Date.parse(`${toCalifornia(new Date(t))}:00Z`) - t;
  const first = asUtc - off(asUtc);
  return new Date(asUtc - off(first)).toISOString();
};
const says = (at: string) => new Date(at).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });

/** The day and time a draft is published without a person. The rules are in collections/Posts.ts */
export function PostSchedule({ path, on }: DateFieldClientProps & Path & { on?: boolean }) {
  const { value, setValue, initialValue } = useField<string | null>({ path });
  const problem = useFormFields(([f]) => f?.publishProblem?.value) as string | undefined;
  // what the box holds while someone types. The form's value comes a moment later: written back into the box, it would make
  // the browser forget the digits typed so far. Null: the box shows the form's value
  const [text, setText] = useState<string | null>(null);
  const half = Boolean(text) && !fromCalifornia(text!);
  // a part is missing, or a day that does not exist (February 31): the browser shows it and gives an empty text
  const [bad, setBad] = useState(false);
  const isBad = (e: { currentTarget: HTMLInputElement }) => e.currentTarget.validity.badInput;
  const at = value ? new Date(value).toISOString() : null;
  const saved = at && initialValue && new Date(initialValue as string).toISOString() === at;
  return (
    <div className="uis field-type flex flex-col gap-1.5">
      {problem && !at && <p role="alert" className="rounded-md bg-danger-soft px-3 py-2 text-[12.5px] text-danger">{problem}</p>}
      {!on && !at && !half && !bad ? (
        <>
          <p className={label}>Publish on a date</p>
          <p className="text-[12.5px] text-fg-muted">Switched off in this CMS. Ask the super admin.</p>
        </>
      ) : (
        <>
          <Input type="datetime-local" label="Publish on a date" hint="California time. Empty: only the Publish button publishes." value={text ?? (at ? toCalifornia(new Date(at)) : '')} onValueChange={(v) => { setText(v); setValue(fromCalifornia(v)); }} onKeyUp={(e) => bad && setBad(isBad(e))} onBlur={(e) => { setBad(isBad(e)); if (!half) setText(null); }} />
          {!at && (half || bad) && <p role="alert" className="text-[12.5px] text-danger">This is not a complete date, so no date is set.</p>}
          {at && !on && <p role="alert" className="rounded-md bg-danger-soft px-3 py-2 text-[12.5px] text-danger">Publishing on a date is switched off in this CMS, so this post will not be published on {says(at)}. Remove the date to publish it now, or ask the super admin.</p>}
          {at && on && <p className="text-[12.5px] text-fg-muted">{saved ? `Will be published on ${says(at)}.` : `Press “Save draft” to publish on ${says(at)}.`} It can take up to 5 minutes longer.</p>}
          {at && <div><Button type="button" size="xs" variant="ghost" leadingIcon={<Undo2 />} onClick={() => { setText(null); setValue(null); }}>Remove the date</Button></div>}
        </>
      )}
    </div>
  );
}

export function PostAddress({ path }: TextFieldClientProps & Path) {
  const { value, setValue } = useField<string>({ path });
  const [title, site, kind, fileSha, page] = useFormFields(([f]) => [f?.h1?.value, f?.site?.value, f?.kind?.value, f?.fileSha?.value, f?.path?.value]) as (string | undefined)[];
  // the address follows the title until someone writes one, or the post is on the website
  const own = useRef(Boolean(value));
  const isNew = !kind || (kind === 'new' && !fileSha);
  useEffect(() => {
    if (isNew && !own.current && slugFrom(title ?? '') !== (value ?? '')) setValue(slugFrom(title ?? ''));
  }, [title, isNew, value, setValue]);
  if (!isNew) {
    return (
      <div className="uis field-type">
        <p className={label}>Page address</p>
        <p className="mt-1 text-[13px] break-all text-fg-muted">{page}</p>
        {kind === 'new' && <div className="mt-1.5"><Badge size="sm" tone="accent">Made in the CMS</Badge></div>}
      </div>
    );
  }
  return (
    <div className="uis field-type">
      <Input
        label="Page address"
        hint={`The post will be at ${site === 'reno' ? '/reno' : ''}/${value || '…'}/. It cannot be changed after the first publish.`}
        value={value ?? ''}
        onValueChange={(v) => {
          own.current = Boolean(v);
          setValue(v.toLowerCase().replace(/[^a-z0-9-]+/g, '-'));
        }}
      />
    </div>
  );
}
