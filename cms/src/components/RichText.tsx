'use client';
// A text with bold, links and lists, edited as it reads instead of as HTML. The page's own markup around the text stays:
// the browser edits the same elements the website draws. Pasted text comes in without its styles.
import { useEffect, useRef, useState } from 'react';
import { Bold, Link2, List, Unlink } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const BLOCK = /<(p|div|ul|ol|h[1-6]|table|article|section)\b/i;
/** For showing in the editor only: a stored text never runs anything here */
function inert(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,iframe,object,embed,form,input,link,meta').forEach((n) => n.remove());
  doc.querySelectorAll('*').forEach((n) => [...n.attributes].forEach((a) => (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) && n.removeAttribute(a.name)));
  return doc.body.innerHTML;
}

export function RichText({ label, value, onChange, block }: { label: string; value: string; onChange: (html: string) => void; /** a new text starts as a paragraph */ block?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const last = useRef<string | null>(null);
  const range = useRef<Range | null>(null);
  const [link, setLink] = useState<string | null>(null);
  const lists = block || BLOCK.test(value);

  // from outside only (loaded, undone): never while typing, the cursor would jump
  useEffect(() => {
    if (box.current && value !== last.current) {
      box.current.innerHTML = inert(value);
      last.current = value;
    }
  }, [value]);

  const emit = () => {
    const html = box.current!.innerHTML;
    if (html === last.current) return;
    last.current = html;
    onChange(html);
  };
  const run = (command: string, arg?: string) => {
    box.current!.focus();
    if (range.current) {
      const s = window.getSelection()!;
      s.removeAllRanges();
      s.addRange(range.current);
    }
    document.execCommand(command, false, arg);
    emit();
  };
  const keep = () => {
    const s = window.getSelection();
    if (s?.rangeCount && box.current?.contains(s.anchorNode)) range.current = s.getRangeAt(0).cloneRange();
  };
  const openLink = () => {
    keep();
    const at = range.current?.startContainer;
    setLink((at instanceof Element ? at : at?.parentElement)?.closest('a')?.getAttribute('href') ?? '');
  };
  const tool = 'grid size-7 place-items-center rounded-md text-fg-muted outline-none hover:bg-subtle hover:text-fg focus-visible:ring-2 focus-visible:ring-select';

  return (
    <div>
      <div className="overflow-hidden rounded-[10px] bg-surface shadow-[var(--shadow-control)] focus-within:shadow-[0_0_0_2px_var(--select)]">
        <div role="toolbar" aria-label={`Format ${label}`} className="flex items-center gap-0.5 border-b border-border px-1.5 py-1" onMouseDown={(e) => e.preventDefault()}>
          <button type="button" className={tool} aria-label="Bold" title="Bold" onClick={() => (keep(), run('bold'))}><Bold size={15} /></button>
          <button type="button" className={tool} aria-label="Link" title="Link" onClick={openLink}><Link2 size={15} /></button>
          <button type="button" className={tool} aria-label="Remove link" title="Remove link" onClick={() => (keep(), run('unlink'))}><Unlink size={15} /></button>
          {lists && <button type="button" className={tool} aria-label="List" title="List" onClick={() => (keep(), run('insertUnorderedList'))}><List size={15} /></button>}
        </div>
        {link !== null && (
          <div className="flex items-end gap-2 border-b border-border bg-subtle p-2">
            <Input className="flex-1" size="sm" label="Address of the link" placeholder="/contact-us/ or https://…" value={link} onValueChange={setLink} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), link.trim() && run('createLink', link.trim()), setLink(null))} />
            <Button size="sm" type="button" disabled={!link.trim()} onClick={() => (run('createLink', link.trim()), setLink(null))}>Add link</Button>
            <Button size="sm" type="button" variant="ghost" onClick={() => setLink(null)}>Cancel</Button>
          </div>
        )}
        <div
          ref={box}
          className="uis-rich"
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-label={label}
          onFocus={() => document.execCommand('defaultParagraphSeparator', false, 'p')}
          onInput={emit}
          onKeyDown={(e) => {
            // a heading or a short line has no paragraphs: Enter makes a new line in it
            if (e.key === 'Enter' && !lists) {
              e.preventDefault();
              document.execCommand('insertLineBreak');
            }
          }}
          onPaste={(e) => {
            e.preventDefault();
            document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
          }}
          onDrop={(e) => e.preventDefault()}
          onClick={(e) => (e.target as Element).closest('a') && e.preventDefault()}
          onBlur={() => {
            const el = box.current!;
            if (block && el.textContent?.trim() && !BLOCK.test(el.innerHTML)) {
              el.innerHTML = `<p>${el.innerHTML}</p>`;
              emit();
            }
          }}
        />
      </div>
    </div>
  );
}
