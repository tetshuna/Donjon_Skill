#!/usr/bin/env node
// watabou_cli.mjs — genera e cattura mappe dai generatori di watabou con un
// browser headless (Playwright). Per agenti con shell e internet (Codex,
// Claude Code…). Stessa logica di watabou_capture.js.
//
// Uso:
//   node watabou_cli.mjs <app> [--param chiave=valore]... [--count N] [--size 1600]
//                        [--wait 6000] [--export json|md|svg|png] [--out cartella]
//                        [--name file] [--chrome]
//   <app>: percorso su watabou.github.io (es. village-generator) oppure URL completo.
//   --count N>1: crea N candidati (seed casuali) e un provino numerato
//                (provino.jpg) per sceglierne uno; poi rilancia con --param seed=…
//
// Esempi:
//   node watabou_cli.mjs village-generator --param tags=river,palisade --param pop=140 --count 6 --out mappe
//   node watabou_cli.mjs village-generator --param seed=1872551239 --param tags=river,palisade --param pop=140 --size 1800 --out mappe
//   node watabou_cli.mjs one-page-dungeon --param tags=tomb,small --export md --out mappe
//   node watabou_cli.mjs city-generator --param size=12 --param river=1 --param coast=1 --param sea=0.5 --export json --out mappe
//
// Stampa: "CANDIDATO n: <link>" (link che riproduce esattamente la mappa),
// "IMMAGINE: <percorso>", "EXPORT: <percorso>".
// Requisiti: npm install playwright && npx playwright install chromium (oppure --chrome).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BASE = process.env.WATABOU_BASE || 'https://watabou.github.io';

function parseArgs(argv) {
  const o = { params: {}, count: 1, size: 1600, wait: 6000, out: '.', name: null, export: null, chrome: false };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], next = () => argv[++i];
    if (a === '--param') { const kv = next(); const eq = kv.indexOf('='); o.params[kv.slice(0, eq)] = kv.slice(eq + 1); }
    else if (a === '--count') o.count = Math.max(1, Math.min(12, parseInt(next(), 10) || 1));
    else if (a === '--size') o.size = parseInt(next(), 10) || 1600;
    else if (a === '--wait') o.wait = parseInt(next(), 10) || 6000;
    else if (a === '--export') o.export = next();
    else if (a === '--out') o.out = next();
    else if (a === '--name') o.name = next();
    else if (a === '--chrome') o.chrome = true;
    else rest.push(a);
  }
  o.app = rest[0];
  return o;
}

function appUrl(app) {
  if (/^https?:/.test(app)) return app;
  return `${BASE}/${app.replace(/^\/|\/$/g, '')}/`;
}

function buildUrl(base, params) {
  const u = new URL(base);
  for (const [k, v] of Object.entries(params)) if (v !== '' && v != null) u.searchParams.set(k, v);
  return u.href.replace(/%2C/g, ',');
}

// Eseguito in ogni pagina PRIMA degli script dell'app.
const INIT = () => {
  const P = HTMLCanvasElement.prototype, og = P.getContext;
  P.getContext = function (t, a) { if (/webgl/.test(t)) a = Object.assign({}, a || {}, { preserveDrawingBuffer: true }); return og.call(this, t, a); };
  window.__wbExports = [];
  Object.defineProperty(window, 'saveAs', { configurable: true, get: () => (blob, name) => window.__wbExports.push({ blob, name }), set: () => {} });
};

async function capture(page, url, o) {
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(o.wait);
  return page.evaluate(async () => {
    const c = [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0];
    const toB64 = async (blob) => { const a = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); };
    const exports = [];
    for (const e of window.__wbExports) exports.push({ name: e.name, type: e.blob.type, b64: await toB64(e.blob) });
    return { png: c ? c.toDataURL('image/png') : null, title: document.title, exports };
  });
}

async function main() {
  const o = parseArgs(process.argv.slice(2));
  if (!o.app) { console.log('Uso: node watabou_cli.mjs <app> [--param k=v]... (vedi intestazione del file)'); process.exit(1); }
  let chromium;
  try { ({ chromium } = await import('playwright')); }
  catch { console.error('ERRORE: Playwright non installato. npm install playwright && npx playwright install chromium (oppure --chrome)'); process.exit(2); }
  mkdirSync(o.out, { recursive: true });
  const base = appUrl(o.app);
  const browser = await chromium.launch(o.chrome ? { channel: 'chrome' } : {});
  const size = o.count > 1 ? 900 : o.size;
  const ctx = await browser.newContext({ viewport: { width: size, height: size } });
  await ctx.addInitScript(INIT);
  const results = [];
  try {
    for (let i = 0; i < o.count; i++) {
      const params = { ...o.params };
      if (o.count > 1 && !params.seed) params.seed = String(1 + Math.floor(Math.random() * 2147483000));
      const link = buildUrl(base, params);
      const url = o.export ? buildUrl(base, { ...params, export: o.export }) : link;
      const page = await ctx.newPage();
      const r = await capture(page, url, o).catch((e) => ({ error: e.message }));
      await page.close();
      results.push({ n: i + 1, link, ...r });
      console.log(`CANDIDATO ${i + 1}: ${link}${r.error ? '  (ERRORE: ' + r.error + ')' : ''}`);
    }
    const slug = (s) => (s || 'watabou').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_').slice(0, 60) || 'watabou';
    if (o.count > 1) {
      // Provino numerato
      const page = await ctx.newPage();
      const sheet = await page.evaluate(async (imgs) => {
        const T = 420, cols = Math.ceil(Math.sqrt(imgs.length)), rows = Math.ceil(imgs.length / cols);
        const c = document.createElement('canvas'); c.width = cols * T; c.height = rows * T;
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
        for (let i = 0; i < imgs.length; i++) {
          const X = (i % cols) * T, Y = Math.floor(i / cols) * T;
          if (imgs[i]) { const im = new Image(); im.src = imgs[i]; await im.decode(); const s = Math.min(T / im.width, T / im.height); x.drawImage(im, X + (T - im.width * s) / 2, Y + (T - im.height * s) / 2, im.width * s, im.height * s); }
          x.strokeStyle = '#000'; x.lineWidth = 2; x.strokeRect(X + 1, Y + 1, T - 2, T - 2);
          x.fillStyle = '#c00'; x.fillRect(X + 6, Y + 6, 46, 40); x.fillStyle = '#fff'; x.font = 'bold 30px sans-serif'; x.fillText(String(i + 1), X + 14, Y + 37);
        }
        return c.toDataURL('image/jpeg', 0.85);
      }, results.map((r) => r.png));
      await page.close();
      const p = join(o.out, `${slug(o.name || o.app.split('/').filter(Boolean).pop())}_provino.jpg`);
      writeFileSync(p, Buffer.from(sheet.split(',')[1], 'base64'));
      console.log(`IMMAGINE: ${p}  (provino: scegli un numero e rilancia con i suoi parametri)`);
    } else if (results[0] && results[0].png) {
      const p = join(o.out, `${slug(o.name || results[0].title)}.png`);
      writeFileSync(p, Buffer.from(results[0].png.split(',')[1], 'base64'));
      console.log(`IMMAGINE: ${p}`);
    }
    for (const r of results) for (const e of r.exports || []) {
      const p = join(o.out, `${r.n > 1 || o.count > 1 ? r.n + '_' : ''}${e.name.replace(/[^\w.\- ]/g, '_')}`);
      writeFileSync(p, Buffer.from(e.b64, 'base64'));
      console.log(`EXPORT: ${p}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error('ERRORE: ' + e.message); process.exit(2); });
