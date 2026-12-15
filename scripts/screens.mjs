#!/usr/bin/env node
// Screenshots of key pages at phone and desktop width, to compare a converted page type with the old one
// (docs/rebuild-plan.md). Drives the installed Google Chrome over its debugging protocol (Node 22+ WebSocket);
// no dependencies. Phone shots use real mobile emulation (375px, touch), and capture the whole page.
//
//   node scripts/screens.mjs <base-url> <label> [path ...]
//
// Writes qa/screens/<label>/<page>-<width>.png (not committed). Take one set from `main` before a change ("before") and
// one after it ("after"), then look at the pairs.
import { spawn } from 'node:child_process';
import { mkdirSync, existsSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!CHROME) throw new Error('Google Chrome not found; set CHROME=/path/to/chrome');

const [base, label, ...rest] = process.argv.slice(2);
if (!base || !label) {
  console.error('usage: node scripts/screens.mjs <base-url> <label> [path ...]');
  process.exit(2);
}
// one page of each type
const PAGES = rest.length ? rest : [
  '/', '/about-us/', '/adu-process/', '/contact-us/', '/events/', '/events/duplex-adu-open-house/',
  '/adu-models/', '/models/model-a4/', '/adu-projects/', '/project/orchard-adu/',
  '/cities/', '/cities/daly-city-adu-builder/', '/cities/watsonville-adu-builder/',
  '/blog/', '/what-is-a-jadu-junior-adus-explained/', '/detached-adu/', '/adu-finance/', '/interior/',
  '/general-landing/', '/thank-you/',
  '/sacramento/', '/bay-area/', '/walnut-creek/', '/san-jose/',
  '/reno/', '/reno/cities/sparks-adu-builder/', '/reno/adu-finance/',
];
const VIEWS = [
  { width: 375, height: 812, mobile: true },
  { width: 1280, height: 800, mobile: false },
];
const MAX_HEIGHT = 16000; // very long pages are cut here

const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--mute-audio',
  `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'imk-screens-'))}`, 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) {
  await sleep(200);
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    wsUrl = list.find((t) => t.type === 'page')?.webSocketDebuggerUrl;
  } catch {}
}
if (!wsUrl) throw new Error('Chrome did not start');

const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0;
const pending = new Map();
const waiters = [];
ws.addEventListener('message', (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  } else if (msg.method) waiters.filter((w) => w.method === msg.method).forEach((w) => w.resolve(msg));
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const n = ++id;
    pending.set(n, (msg) => (msg.error ? reject(new Error(`${method}: ${msg.error.message}`)) : resolve(msg.result)));
    ws.send(JSON.stringify({ id: n, method, params }));
  });
const once = (method, ms) =>
  new Promise((resolve) => {
    const w = { method, resolve: (x) => { waiters.splice(waiters.indexOf(w), 1); resolve(x); } };
    waiters.push(w);
    setTimeout(() => w.resolve(null), ms);
  });

await send('Page.enable');
const dir = `qa/screens/${label}`;
mkdirSync(dir, { recursive: true });
for (const path of PAGES) {
  const name = path.replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'home';
  for (const v of VIEWS) {
    try {
      await send('Emulation.setDeviceMetricsOverride', { width: v.width, height: v.height, deviceScaleFactor: 1, mobile: v.mobile });
      await send('Emulation.setTouchEmulationEnabled', { enabled: v.mobile });
      const loaded = once('Page.loadEventFired', 30000);
      await send('Page.navigate', { url: base.replace(/\/$/, '') + path });
      await loaded;
      // scroll through the page so lazy photos and sections load, then back to the top
      await send('Runtime.evaluate', {
        awaitPromise: true,
        expression: `(async()=>{document.documentElement.style.scrollBehavior='auto';document.body.style.scrollBehavior='auto';for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0);await new Promise(r=>setTimeout(r,800))})()`,
      });
      const { contentSize } = await send('Page.getLayoutMetrics');
      const height = Math.min(Math.ceil(contentSize.height), MAX_HEIGHT);
      // make the window as tall as the page, so the shot is one plain capture from the top
      await send('Emulation.setDeviceMetricsOverride', { width: v.width, height, deviceScaleFactor: 1, mobile: v.mobile });
      await send('Runtime.evaluate', { awaitPromise: true, expression: `scrollTo(0,0);new Promise(r=>setTimeout(r,600))` });
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      writeFileSync(`${dir}/${name}-${v.width}.png`, Buffer.from(shot.data, 'base64'));
      if (Math.ceil(contentSize.width) > v.width) console.log(`  ${path} at ${v.width}px is ${Math.ceil(contentSize.width)}px wide (sideways scroll)`);
    } catch (e) {
      console.error(`failed: ${path} at ${v.width}px: ${e.message}`);
    }
  }
  console.log(path);
}
ws.close();
// close the browser itself: on Windows the Edge we started hands over to another process and exits, so kill() alone
// left a browser running after every run
try {
  const { webSocketDebuggerUrl } = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
  const browser = new WebSocket(webSocketDebuggerUrl);
  await new Promise((r) => browser.addEventListener('open', r, { once: true }));
  browser.send(JSON.stringify({ id: 1, method: 'Browser.close' }));
  await sleep(500);
} catch {}
chrome.kill();
console.log(`screenshots in ${dir}/`);
