#!/usr/bin/env node
// The checks of docs/launch-check.md that need a browser (the installed Google Chrome, no dependencies):
//   node scripts/launch-browser.mjs forms http://localhost:4412 [path ...]  fills in and sends every kind of form. Only on
//        this computer: start the site with LEAD_WEBHOOK_URL set to a receiver here. Chrome can reach nothing else.
//   node scripts/launch-browser.mjs speed http://localhost:4411 [path ...]  first load as a phone on slow 4G, 4x slower processor
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [mode, base, ...rest] = process.argv.slice(2);
if (!['forms', 'speed'].includes(mode) || !base) { console.error('usage: node scripts/launch-browser.mjs forms|speed <base-url> [path ...]'); process.exit(2); }
if (mode === 'forms' && !/^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(base)) { console.error('forms: only on localhost, so no test reaches the office'); process.exit(2); }
const PAGES = rest.length ? rest : mode === 'speed'
  ? ['/', '/reno/', '/blog/', '/detached-adu/', '/adu-models/', '/interior/', '/attached-adu/', '/cities/antioch-adu-builder/']
  : ['/contact-us/', '/reno/contact-us/', '/open-event/', '/models/model-a1/', '/adu-finance/', '/career/', '/refer-a-client/', '/adu-sacramento/', '/seminar-landing-page/', '/landing-new/', '/reno/events/500-sqft-adu-open-house/', '/stockton/'];
const CHROME = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && existsSync(p));
const tmp = mkdtempSync(join(tmpdir(), 'imk-launch-'));
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', '--mute-audio', `--remote-debugging-port=${port}`, `--user-data-dir=${tmp}`,
  ...(mode === 'forms' ? ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1, EXCLUDE api.zippopotam.us'] : []), 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) { await sleep(200); try { wsUrl = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} }
const ws = new WebSocket(wsUrl); await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(); const on = new Map();
ws.addEventListener('message', (m) => { const x = JSON.parse(m.data); if (x.id) { pending.get(x.id)?.(x); pending.delete(x.id); } else on.get(x.method)?.(x.params); });
const send = (method, params = {}) => new Promise((ok, no) => { const n = ++id; pending.set(n, (x) => (x.error ? no(new Error(`${method}: ${x.error.message}`)) : ok(x.result))); ws.send(JSON.stringify({ id: n, method, params })); });
const run = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description?.slice(0, 200)); return r.result.value; };
const open = async (path, ms) => { const loaded = new Promise((r) => { on.set('Page.loadEventFired', r); setTimeout(r, ms); }); await send('Page.navigate', { url: base.replace(/\/$/, '') + path }); await loaded; };
await send('Page.enable'); await send('Network.enable');

if (mode === 'speed') {
  await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  await send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `window.__l=0;window.__c=0;new PerformanceObserver(l=>{const e=l.getEntries().at(-1);__l=e.startTime;__e=(e.url||e.element?.tagName||'').slice(-60)}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)__c+=e.value}).observe({type:'layout-shift',buffered:true})` });
  for (const p of PAGES) {
    await send('Network.clearBrowserCache'); let bytes = 0; on.set('Network.loadingFinished', (e) => { bytes += e.encodedDataLength; });
    await open(p, 60000); await sleep(1500);
    const [l, c, e, fcp, req, end, js] = await run(`(()=>{const r=performance.getEntriesByType('resource').find(x=>__e&&x.name.endsWith(__e));return [__l,__c,__e,performance.getEntriesByName('first-contentful-paint')[0]?.startTime??0,r?.requestStart??0,r?.responseEnd??0,performance.getEntriesByType('navigation')[0].responseEnd]})()`); console.log(`${p}  main item ${(l / 1000).toFixed(1)} s, loaded ${(bytes / 1e6).toFixed(1)} MB, layout shift ${c.toFixed(3)}  (${e}); page read ${(js / 1000).toFixed(1)}, first text ${(fcp / 1000).toFixed(1)}, photo asked ${(req / 1000).toFixed(1)}, here ${(end / 1000).toFixed(1)}`);
  }
} else {
  const cv = join(tmp, 'cv.pdf'); writeFileSync(cv, '%PDF-1.4 test');
  for (const p of PAGES) {
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
    await open(p, 20000); await sleep(1200);
    const forms = await run(`[...document.querySelectorAll('form.elementor-form')].map((f,i)=>{f.dataset.t=i;return f.getAttribute('name')})`);
    for (let i = 0; i < forms.length; i++) {
      const { root } = await send('DOM.getDocument'); const { nodeId } = await send('DOM.querySelector', { nodeId: root.nodeId, selector: `form[data-t="${i}"] input[type=file]` });
      if (nodeId) await send('DOM.setFileInputFiles', { nodeId, files: [cv] });
      const r = await run(`(async()=>{const f=document.querySelector('form[data-t="${i}"]');const w=ms=>new Promise(r=>setTimeout(r,ms));
        const seen=e=>!e.closest('.elementor-hidden')&&getComputedStyle(e).display!=='none';const set=(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))};
        const fill=()=>{for(const e of f.querySelectorAll('input,select,textarea')){if(e.closest('.e-form__step.elementor-hidden')||e.type==='hidden'||e.type==='file')continue;const n=(e.name+' '+(e.placeholder||'')+' '+e.id).toLowerCase();
          if(e.type==='radio'){if(!f.querySelector('input[type=radio][name="'+CSS.escape(e.name)+'"]:checked')){e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}}
          else if(e.type==='checkbox'){if(!e.checked)e.click()}else if(e.value)continue;else if(e.tagName==='SELECT')set(e,[...e.options].find(o=>o.value&&!o.disabled)?.value??'');
          else if(e.type==='email'||/mail/.test(n))set(e,'test@example.test');else if(e.type==='tel'||/phone/.test(n))set(e,'(916) 555-0100');else if(e.type==='date')set(e,'2026-12-30');else if(/zip|postal/.test(n)||e.maxLength===5)set(e,'95814');else if(e.type==='number')set(e,'100');else if(e.type==='url')set(e,'https://example.test/');else set(e,/name|first|last/.test(n)?'Test':/address/.test(n)?'1 Test Street':'Test')}};
        let steps=0;for(;steps<12;steps++){fill();await w(900);const next=[...f.querySelectorAll('.elementor-field-type-next button')].find(seen);if(!next)break;next.click();await w(500);}
        fill();const bad=[...f.querySelectorAll(':invalid')].filter(e=>e.name).map(e=>e.name+' '+e.validationMessage);const b=[...f.querySelectorAll('[type=submit]')].find(seen);if(!b)return 'NO SEND BUTTON after '+steps+' steps';b.click();
        for(let k=0;k<20;k++){await w(200);const m=f.querySelector('.elementor-message');if(m)return (m.className.includes('success')?'sent':'NOT SENT')+' ('+steps+' next): '+m.textContent}
        return 'NO MESSAGE, invalid: '+bad.join('; ')})()`).catch((e) => (/context|navigat/i.test(e.message) ? 'sent, opened another page' : `ERROR ${e.message}`));
      console.log(`${p}  "${forms[i]}"  ${r}`);
      if (/another page/.test(r)) { console.log('   now at', await run('location.pathname').catch(() => '?')); break; }
    }
  }
}
ws.close();
try { const b = new WebSocket((await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()).webSocketDebuggerUrl); await new Promise((r) => b.addEventListener('open', r, { once: true })); b.send(JSON.stringify({ id: 1, method: 'Browser.close' })); await sleep(300); } catch {}
chrome.kill();
