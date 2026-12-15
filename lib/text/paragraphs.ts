// Long copy reads better in short paragraphs. Both splitters break only after a full sentence: never after
// "sq.", "ft.", "St." or "No.", and never before a word that starts in lower case.

/** Groups of `per` sentences; a short last group joins the one before it. */
export function bySentences(text: string, per = 3): string[] {
  const sentences = text.split(/(?<!\b(?:sq|ft|St|No)\.)(?<=[.!?])\s+(?=[A-Z])/);
  const out: string[] = [];
  for (let i = 0; i < sentences.length; i += per) out.push(sentences.slice(i, i + per).join(' '));
  if (out.length > 1 && out.at(-1)!.length < 60) out.splice(-2, 2, `${out.at(-2)} ${out.at(-1)}`);
  return out;
}

/** Paragraphs of at most about `max` characters; a last one under 90 characters joins the one before it. */
export function byLength(text: string, max = 300): string[] {
  const out = [''];
  for (const sentence of text.split(/(?<=[a-z0-9)%’][.?!])(?<!\b(?:sq|ft|No|St|Dr|Ave|Sec)\.)\s+(?=[A-Z])/)) {
    const last = out.at(-1)!;
    if (last && (last + ' ' + sentence).length > max) out.push(sentence);
    else out[out.length - 1] = last ? `${last} ${sentence}` : sentence;
  }
  if (out.length > 1 && out.at(-1)!.length < 90) out.splice(-2, 2, out.slice(-2).join(' '));
  return out;
}
