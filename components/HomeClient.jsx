'use client';
import { useState } from 'react';
import SmartLink, { openModal } from './SmartLink';

/* ---------------- ADU model tabs ---------------- */
export function ModelTabs({ models }) {
  const tabs = ['All Products', '01 Bedroom', '02 Bedroom', '03 Bedroom', 'Duplex'];
  const [tab, setTab] = useState(0);
  const shown = models.filter((m) => tab === 0 || (tab === 4 ? m.duplex : m.beds === tab));
  return (
    <>
      <ul className="pill-tabs" role="tablist">
        {tabs.map((t, i) => (
          <li key={t}><button type="button" role="tab" aria-selected={tab === i} className={tab === i ? 'active' : ''} onClick={() => setTab(i)}>{t}</button></li>
        ))}
      </ul>
      <div className="grid cols-3 model-cards">
        {shown.map((m) => (
          <SmartLink key={m.name} href={m.href} className="model-card">
            <img src={m.img} alt={m.name} loading="lazy" />
            <div className="model-card-info">
              <h3>{m.name}</h3>
              <div className="model-stats"><span>{m.sq} sq</span><span>{m.beds} Bedroom</span><span>{m.baths} Bathroom</span></div>
              <span className="arrow" aria-hidden>↗</span>
            </div>
          </SmartLink>
        ))}
      </div>
    </>
  );
}

/* ---------------- cost calculator (same formula as the WordPress plugin) ---------------- */
const BASE = { 328: 101305, 462: 115055, 500: 119100, 588: 128115, 692: 135820, 704: 137642, 736: 140925, 738: 153390, 748: 159560, 1035: 193980, 1183: 203750 };
const KEYS = Object.keys(BASE).map(Number);
const COUNTIES = [
  ['Alameda', 30], ['Amador', 5], ['Butte', 10], ['Calaveras', 7], ['Colusa', 5], ['Contra Costa', 18], ['Jackson', 5], ['El Dorado', 0],
  ['Glenn', 10], ['Marin', 80], ['Napa', 25], ['Nevada County', 15], ['Placer', 12], ['Sacramento', 0], ['San Francisco', 150], ['San Joaquin', 5],
  ['San Mateo', 65], ['Santa Clara', 45], ['Solano', 10], ['Sonoma', 45], ['Stanislaus', 15], ['Sutter', 0], ['Yolo', 0],
  ['Washoe', -8], ['Carson City', -8], ['Storey', -8], ['Douglas', -8], ['Lyon', -8],
];
function estimate(size, markup) {
  let best = KEYS[0];
  for (const k of KEYS) if (Math.abs(size - k) < Math.abs(size - best)) best = k;
  return Math.round(BASE[best] * 1.4 * (1 + markup / 100));
}
const fmt = (n) => n.toLocaleString('en-US');

export function CostCalculator() {
  const [size, setSize] = useState(600);
  const [county, setCounty] = useState('');
  const markup = county === '' ? 0 : Number(county);
  const total = estimate(size, markup);
  const presets = [['Studio', 350], ['1 Bed', 600], ['2 Bed', 750], ['3 Bed', 1200]];

  return (
    <div className="calc">
      <div className="calc-left">
        <span className="badge">Cost Calculator</span>
        <h2>Estimate Your ADU Cost in Minutes</h2>
        <p className="muted">Pick a size and your county. See your estimated total and monthly payment instantly, no email required.</p>

        <p className="calc-label">Choose ADU Size</p>
        <div className="size-row">
          <button type="button" aria-label="Decrease size" onClick={() => setSize(Math.max(300, size - 50))}>−</button>
          <p className="size-val"><strong>{size}</strong> SF</p>
          <button type="button" aria-label="Increase size" onClick={() => setSize(Math.min(1200, size + 50))}>+</button>
        </div>
        <input type="range" min="300" max="1200" step="50" value={size} onChange={(e) => setSize(Number(e.target.value))} aria-label="ADU size in square feet" />
        <div className="range-ends"><span>300 SF</span><span>1,200 SF</span></div>
        <div className="presets">
          {presets.map(([l, v]) => (
            <button type="button" key={l} className={size === v ? 'active' : ''} onClick={() => setSize(v)}><strong>{l}</strong><small>{fmt(v)} SF</small></button>
          ))}
        </div>

        <p className="calc-label">County</p>
        <select value={county} onChange={(e) => setCounty(e.target.value)} aria-label="County">
          <option value="">Select County</option>
          {COUNTIES.map(([n, v]) => <option key={n} value={v}>{n}</option>)}
        </select>
        <p className="small muted">Labor and material rates vary by county. This adjusts your estimate.</p>
      </div>

      <div className="calc-right">
        <p className="calc-label light">Estimated Total</p>
        <p className="calc-total">${fmt(total)}</p>
        <p className="calc-range">${fmt(Math.round(total * 0.92))} – ${fmt(Math.round(total * 1.08))}</p>
        <div className="calc-monthly">
          <p className="calc-label light">Monthly</p>
          <p><strong>${fmt(Math.round(total * 0.007))}</strong>/mo</p>
          <p className="small">Estimated · your rate depends on credit and lender</p>
        </div>
        <p className="calc-label light">Included in your estimate</p>
        <ul className="checks light"><li>Design &amp; engineering</li><li>Construction &amp; finishes</li></ul>
        <p className="small">Permits and utility connections are quoted separately, as they vary by property.</p>
        <button type="button" className="btn btn-gold" onClick={() => openModal('estimate')}>Get an Estimate</button>
        <p className="small center">Free consultation · No obligation</p>
      </div>
    </div>
  );
}

/* ---------------- process tabs ---------------- */
export function ProcessTabs({ steps }) {
  const [i, setI] = useState(0);
  return (
    <div className="process">
      <ul className="pill-tabs">
        {steps.map((s, k) => (
          <li key={s.tab}><button type="button" className={i === k ? 'active' : ''} onClick={() => setI(k)}>{s.tab}</button></li>
        ))}
      </ul>
      <div className="process-body">
        <h2>{steps[i].title}</h2>
        <p>{steps[i].text}</p>
      </div>
    </div>
  );
}

/* ---------------- projects with load more ---------------- */
export function ProjectGrid({ projects }) {
  const [n, setN] = useState(3);
  return (
    <>
      <div className="grid cols-3">
        {projects.slice(0, n).map((p) => (
          <SmartLink key={p.name} href={p.href} className="project-card">
            <img src={p.img} alt={p.name} loading="lazy" />
            <div>
              <h3>{p.name}</h3>
              <p className="muted">{p.city}</p>
              <div className="model-stats"><span>{p.sq} sq</span><span>{p.beds}</span><span>{p.baths}</span></div>
            </div>
          </SmartLink>
        ))}
      </div>
      {n < projects.length && (
        <div className="center"><button type="button" className="btn btn-outline" onClick={() => setN(projects.length)}>Load more</button></div>
      )}
    </>
  );
}
