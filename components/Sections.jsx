import SmartLink from './SmartLink';
import { mapHref } from '@/lib/links';
import { SimpleLeadForm } from './LeadModals';

/* ---------- helpers ---------- */

const isEyebrow = (b) => b[0] === 'p' && b[1].length <= 42 && !/[.!?]$/.test(b[1]) && !/^\d/.test(b[1]);
const isStepNum = (b) => (b[0] === 'p' || b[0] === 't') && /^0?\d{1,2}$/.test(b[1]);

function fixHtml(html) {
  return html
    .replace(/href="([^"]*)"/g, (_, h) => `href="${mapHref(h)}"`)
    .replace(/\n/g, '<br/>');
}

function Text({ b }) {
  const [t, v] = b;
  if (t === 'h1') return <h1>{v}</h1>;
  if (t === 'h2') return <h2>{v}</h2>;
  if (t === 'h3') return <h3>{v}</h3>;
  if (t === 'h4' || t === 'h5' || t === 'h6') return <h4>{v}</h4>;
  if (t === 'p') return <p dangerouslySetInnerHTML={{ __html: fixHtml(v) }} />;
  if (t === 't') return <p className="t">{v}</p>;
  return null;
}

/** Render a flat run of blocks, grouping list items and buttons. */
function Flow({ blocks, eyebrowFirst = true, skipImages = false }) {
  const out = [];
  let i = 0;
  while (i < blocks.length) {
    const b = blocks[i];
    if (b[0] === 'li') {
      const items = [];
      while (i < blocks.length && blocks[i][0] === 'li') items.push(blocks[i++][1]);
      out.push(<ul className="checks" key={'ul' + i}>{items.map((x, k) => <li key={k}>{x}</li>)}</ul>);
      continue;
    }
    if (b[0] === 'btn') {
      const btns = [];
      while (i < blocks.length && blocks[i][0] === 'btn') btns.push(blocks[i++]);
      out.push(
        <div className="btn-row" key={'b' + i}>
          {btns.map((x, k) => (
            <SmartLink key={k} href={x[2]} className={'btn ' + (k === 0 ? 'btn-gold' : 'btn-outline')}>{x[1]}</SmartLink>
          ))}
        </div>
      );
      continue;
    }
    if (b[0] === 'img') {
      if (!skipImages) out.push(<img key={'i' + i} className="flow-img" src={b[1]} alt={b[2] || ''} loading="lazy" />);
      i++;
      continue;
    }
    if (b[0] === 'field' || b[0] === 'iframe') { i++; continue; }
    if (eyebrowFirst && i === 0 && isEyebrow(b) && blocks[1] && /^h[12]$/.test(blocks[1][0])) {
      out.push(<p className="eyebrow" key={'e' + i}>{b[1]}</p>);
      i++;
      continue;
    }
    out.push(<Text key={'t' + i} b={b} />);
    i++;
  }
  return out;
}

/* ---------- layouts ---------- */

function splitCards(blocks) {
  // Card heading level = the heading level that repeats most after the first heading.
  const heads = blocks.map((b, i) => [b[0], i]).filter(([t]) => /^h[2-4]$/.test(t));
  if (heads.length < 3) return null;
  const counts = {};
  heads.slice(1).forEach(([t]) => (counts[t] = (counts[t] || 0) + 1));
  const level = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
  if (counts[level] < 2) return null;
  const starts = heads.filter(([t], k) => t === level && (k > 0 || level !== 'h2')).map(([, i]) => i);
  if (starts.length < 2) return null;
  // pull an image sitting right before a card heading into that card
  const s0 = starts.map((i) => (blocks[i - 1] && blocks[i - 1][0] === 'img' ? i - 1 : i));
  const intro = blocks.slice(0, s0[0]);
  const cards = s0.map((st, k) => blocks.slice(st, s0[k + 1] ?? blocks.length));
  // trailing buttons after last card belong to the section, not the card
  const last = cards[cards.length - 1];
  const tail = [];
  while (last.length > 2 && last[last.length - 1][0] === 'btn' && cards.length > 2) tail.unshift(last.pop());
  return { intro, cards, tail };
}

function Card({ blocks }) {
  const img = blocks.find((b) => b[0] === 'img');
  const num = blocks.find(isStepNum);
  const rest = blocks.filter((b) => b !== img && b !== num);
  return (
    <div className="card">
      {img && <img src={img[1]} alt={img[2] || ''} loading="lazy" />}
      <div className="card-body">
        {num && <span className="step-num">{num[1].padStart(2, '0')}</span>}
        <Flow blocks={rest} eyebrowFirst={false} />
      </div>
    </div>
  );
}

function Faq({ blocks }) {
  const qi = blocks.findIndex((b) => (b[0] === 't' || /^h[3-5]$/.test(b[0])) && /\?$/.test(b[1]));
  let intro = blocks.slice(0, qi);
  const items = [];
  // A bare category heading before the first question is a group label, not an intro
  if (intro.length && intro.every((b) => /^h[2-4]$/.test(b[0]))) {
    intro.forEach((b) => items.push({ group: b[1] }));
    intro = [];
  }
  for (let i = qi; i < blocks.length; i++) {
    const b = blocks[i];
    if ((b[0] === 't' || /^h[3-5]$/.test(b[0])) && /\?$/.test(b[1])) items.push({ q: b[1], a: [] });
    else if (b[0] === 'h2') items.push({ group: b[1] });
    else if (items.length && !items[items.length - 1].group) items[items.length - 1].a.push(b[0] === 't' ? ['p', b[1]] : b);
  }
  return (
    <div className={'container faq' + (intro.length ? '' : ' faq-full')}>
      {intro.length > 0 && <div className="faq-intro"><Flow blocks={intro} /></div>}
      <div className="faq-list">
        {items.map((it, k) => it.group ? (
          <h3 key={k} className="faq-group">{it.group}</h3>
        ) : (
          <details key={k} open={k === 0}>
            <summary>{it.q}</summary>
            <div className="faq-a"><Flow blocks={it.a} eyebrowFirst={false} /></div>
          </details>
        ))}
      </div>
    </div>
  );
}

function formFieldsFor(blocks) {
  const names = blocks.filter((b) => b[0] === 'field').map((b) => `${b[3]} ${b[4]}`.toLowerCase());
  if (!names.length) return null;
  const f = ['name', 'email', 'phone'];
  if (names.some((n) => /address/.test(n))) f.push('address');
  if (names.some((n) => /refer/.test(n))) f.unshift('referrer');
  if (names.some((n) => /message|textarea|project|comment/.test(n))) f.push('message');
  return f;
}

export function Section({ blocks, index, path }) {
  const hasFaq = blocks.some((b) => /^h2$/.test(b[0]) && /Frequently\s*Asked/i.test(b[1])) ||
    blocks.filter((b) => b[0] === 't' && /\?$/.test(b[1])).length >= 3;
  const tone = index % 2 === 0 ? 'tone-light' : 'tone-cream';

  if (index === 0 && blocks.length > 14) {
    // Long first section (e.g. FAQ page): hero = everything before the first h2 that follows the h1
    const h1 = blocks.findIndex((b) => b[0] === 'h1');
    const cut = blocks.findIndex((b, i) => i > h1 && b[0] === 'h2');
    if (h1 >= 0 && cut > h1) {
      return (
        <>
          <Section blocks={blocks.slice(0, cut)} index={0} path={path} />
          <Section blocks={blocks.slice(cut)} index={1} path={path} />
        </>
      );
    }
  }

  if (index === 0) {
    const hero = blocks.find((b) => b[0] === 'img' && !/icon|logo|svg/i.test(b[1]));
    const rest = blocks.filter((b) => b !== hero && b[0] !== 'img');
    return (
      <section className="hero-inner" style={hero ? { backgroundImage: `linear-gradient(rgba(15,15,15,.55),rgba(15,15,15,.55)),url("${hero[1]}")` } : undefined}>
        <div className="container hero-inner-body"><Flow blocks={rest} /></div>
      </section>
    );
  }

  if (hasFaq) return <section className={'section ' + tone}><Faq blocks={blocks} /></section>;

  const fields = formFieldsFor(blocks);
  if (fields) {
    const text = blocks.filter((b) => b[0] !== 'field' && b[0] !== 't');
    return (
      <section className={'section ' + tone}>
        <div className="container split">
          <div><Flow blocks={text} /></div>
          <div className="form-card"><SimpleLeadForm form={path} fields={fields} button="Submit" /></div>
        </div>
      </section>
    );
  }

  const cards = splitCards(blocks);
  if (cards) {
    const cols = cards.cards.length % 3 === 0 || cards.cards.length > 4 ? 'cols-3' : cards.cards.length === 4 ? 'cols-4' : 'cols-2';
    return (
      <section className={'section ' + tone}>
        <div className="container">
          {cards.intro.length > 0 && <div className="section-head"><Flow blocks={cards.intro} /></div>}
          <div className={'grid ' + cols}>
            {cards.cards.map((c, k) => <Card key={k} blocks={c} />)}
          </div>
          {cards.tail.length > 0 && <div className="section-tail"><Flow blocks={cards.tail} /></div>}
        </div>
      </section>
    );
  }

  const imgs = blocks.filter((b) => b[0] === 'img');
  const textBlocks = blocks.filter((b) => b[0] !== 'img');
  if (imgs.length && !textBlocks.some((b) => /^h|p$/.test(b[0]))) {
    // Labelled style gallery (e.g. Classic / Spanish / Modern / Farmhouse): show label under each image
    const alts = new Set(imgs.map((b) => (b[2] || '').trim()).filter(Boolean));
    const labelled = textBlocks.length > 0 && textBlocks.every((b) => b[0] === 't' && alts.has(b[1].trim()));
    if (labelled) {
      return (
        <section className={'section ' + tone}>
          <div className="container grid gallery">
            {imgs.map((b, k) => (
              <figure key={k}><img src={b[1]} alt={b[2] || ''} loading="lazy" /><figcaption>{b[2]}</figcaption></figure>
            ))}
          </div>
        </section>
      );
    }
    return (
      <section className={'section ' + tone}>
        <div className="container">
          {textBlocks.length > 0 && <div className="section-head"><Flow blocks={textBlocks} /></div>}
          <div className="grid gallery">{imgs.map((b, k) => <img key={k} src={b[1]} alt={b[2] || ''} loading="lazy" />)}</div>
        </div>
      </section>
    );
  }

  if (imgs.length) {
    const flip = index % 2 === 1;
    return (
      <section className={'section ' + tone}>
        <div className={'container split' + (flip ? ' flip' : '')}>
          <div><Flow blocks={textBlocks} /></div>
          <div className="split-media">{imgs.slice(0, 2).map((b, k) => <img key={k} src={b[1]} alt={b[2] || ''} loading="lazy" />)}</div>
        </div>
        {imgs.length > 2 && (
          <div className="container grid gallery">{imgs.slice(2).map((b, k) => <img key={k} src={b[1]} alt={b[2] || ''} loading="lazy" />)}</div>
        )}
      </section>
    );
  }

  const centered = textBlocks.length <= 6;
  return (
    <section className={'section ' + tone}>
      <div className={'container ' + (centered ? 'narrow center' : 'prose')}><Flow blocks={textBlocks} /></div>
    </section>
  );
}

export default function PageSections({ sections, path }) {
  return sections.map((s, i) => <Section key={i} blocks={s} index={i} path={path} />);
}
