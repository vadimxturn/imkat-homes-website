/** The popups a page can open (estimate, brochure, menu…), hidden until app.js opens one. */
export default function Popups({ html }: { html: string }) {
  return <div id="imkat-popups" dangerouslySetInnerHTML={{ __html: html }} />;
}
