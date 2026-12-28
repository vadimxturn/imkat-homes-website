'use client';
// "Preview draft" beside Save draft and Publish (docs/cms-preview.md): the saved draft as the website would show it, behind
// a private link. A preview is a build of its own, so it takes about three minutes; the button follows it.
import { toast, useConfig, useDocumentInfo, useFormModified } from '@payloadcms/ui';
import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Eye, LoaderCircle } from 'lucide-react';

interface Preview { state: 'none' | 'making' | 'ready' | 'failed'; link?: string; end?: number; savedAt?: string }
const ASK_AGAIN = 8_000;
const btn = 'inline-flex h-9 items-center gap-2 rounded-full bg-surface px-3.5 text-[14px] font-medium whitespace-nowrap text-fg no-underline shadow-[var(--shadow-control)] hover:bg-subtle disabled:cursor-not-allowed disabled:opacity-50';

/** On a phone only the icon shows, so Publish keeps its place; a screen reader still reads the words */
const words = 'max-sm:sr-only';

export function DraftPreview({ on }: { on?: boolean }) {
  const { id, collectionSlug, hasPublishPermission, savedDocumentData } = useDocumentInfo();
  const { config: { routes: { api } } } = useConfig();
  const modified = useFormModified();
  const [preview, setPreview] = useState<Preview>({ state: 'none' });
  const [starting, setStarting] = useState(false);
  const [copied, setCopied] = useState(false);
  const run = useRef(0);
  const address = `${api}/${collectionSlug}/${id}/draft-preview`;
  const shown = Boolean(on && id && hasPublishPermission);
  const making = starting || preview.state === 'making';

  useEffect(() => {
    if (!shown) return;
    let timer: ReturnType<typeof setTimeout>;
    const ask = async () => {
      const mine = ++run.current;
      const now = (await fetch(address, { credentials: 'include' }).then((r) => (r.ok ? r.json() : null), () => null)) as Preview | null;
      if (mine !== run.current) return;
      if (now) setPreview(now);
      if (now?.state === 'making' || (!now && preview.state === 'making')) timer = setTimeout(ask, ASK_AGAIN);
    };
    void ask();
    return () => {
      clearTimeout(timer);
      run.current++;
    };
    // asks again after a start; its own answers do not start it anew
  }, [address, shown, preview.state === 'making']);

  if (!shown) return null;

  const start = async () => {
    setStarting(true);
    try {
      const res = await fetch(address, { method: 'POST', credentials: 'include' });
      const body = await res.json().catch(() => null);
      if (!res.ok) throw new Error(String(body?.errors?.[0]?.message ?? 'The preview could not be started. Try again.').replace(/^Not published[.:,]\s*/, ''));
      run.current++;
      setPreview(body as Preview);
    } catch (e) {
      toast.error(`No preview: ${(e as Error).message}`);
    } finally {
      setStarting(false);
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(preview.link!);
      setCopied(true);
      setTimeout(() => setCopied(false), 2_000);
    } catch {
      toast.error('The link could not be copied.');
    }
  };

  // a preview of an earlier save stays open to look at, but is not this draft
  const saved = savedDocumentData as { updatedAt?: string; _status?: string } | undefined;
  const savedAt = saved?.updatedAt;
  const noDraft = modified || saved?._status === 'published';
  const current = preview.state === 'ready' && !noDraft && (!savedAt || Date.parse(savedAt) === Date.parse(preview.savedAt ?? ''));
  const until = preview.end ? new Date(preview.end).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';

  return (
    <div className="uis flex items-center gap-2" role="status">
      {current && !making ? (
        <>
          <a className={btn} href={preview.link} target="_blank" rel="noreferrer" title={`Only people with this link can open it, until ${until}`}><Eye size={16} aria-hidden /><span className={words}>Open preview</span></a>
          <button type="button" className={`${btn} max-sm:hidden`} onClick={copy} title={`Copy the private link. It works until ${until}`}>{copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}{copied ? 'Copied' : 'Copy link'}</button>
        </>
      ) : (
        <button type="button" className={btn} onClick={start} disabled={making || noDraft} title={noDraft ? 'Change something and press “Save draft” first' : making ? 'About three minutes. You can leave this page and come back.' : 'See the saved draft as a page of the website. Visitors do not see it.'}>
          {making ? <LoaderCircle size={16} className="animate-spin" aria-hidden /> : <Eye size={16} aria-hidden />}
          <span className={words}>{making ? 'Making the preview…' : preview.state === 'failed' ? 'Preview failed, try again' : 'Preview draft'}</span>
        </button>
      )}
    </div>
  );
}
