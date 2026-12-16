// The check that keeps captured HTML and data in step while pages move to data: markup built from the data must equal
// the captured markup, apart from comments and the spacing around tags, which do not change the page.
const markup = (html: string) => html.replace(/<!--[\s\S]*?-->/g, '').replace(/\s*(<[^>]+>)\s*/g, '$1').replace(/\s+/g, ' ').trim();

/** Stops the build, naming `where` and the first difference, when `built` is not the captured markup */
export function sameMarkup(builtHtml: string, capturedHtml: string, where: string): void {
  const [built, captured] = [markup(builtHtml), markup(capturedHtml)];
  if (built === captured) return;
  let i = 0;
  while (built[i] === captured[i]) i++;
  throw new Error(`${where}: the data does not draw the captured markup again (first difference at ${i}: "${captured.slice(i, i + 80)}" vs "${built.slice(i, i + 80)}")`);
}
