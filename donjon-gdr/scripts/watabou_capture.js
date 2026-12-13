// watabou_capture.js — genera e cattura mappe dai generatori di watabou
// (watabou.github.io / itch.io). Da eseguire con lo strumento "esegui
// JavaScript" di un browser, in una pagina dello STESSO sito del generatore:
//   - generatori su https://watabou.github.io/...  → apri prima una pagina
//     qualsiasi di watabou.github.io (es. https://watabou.github.io/)
//   - generatori solo su itch (Sails, Fantasy Manor, Rune, Tiny Pubs…) →
//     apri prima l'indirizzo html-classic.itch.zone del generatore
//     (vedi references/watabou.md) e usa app: quell'indirizzo.
//
// Cosa fa: carica ogni candidato in un iframe nascosto, rende leggibile il
// canvas WebGL, intercetta i file che l'app esporta (window.saveAs) e
// restituisce:
//   - mode "sheet": un provino con le miniature numerate di tutti i
//     candidati, per confrontarli con i vincoli e sceglierne uno;
//   - mode "full": l'immagine in alta risoluzione del primo candidato.
// Per ogni candidato restituisce anche i parametri usati e il link che
// riproduce esattamente quella mappa (per la versione "full" ripassa gli
// stessi params; NON usare l'indirizzo che l'app scrive nella barra, che può
// generare una variante) e gli eventuali export di testo (JSON, Markdown)
// richiesti con il parametro "export" (città e dungeon).
//
// L'immagine esce in base64 nel campo b64: ricostruiscila con
//   python3 scripts/save_image.py <file con l'output> <cartella>
// Se il lavoro dura più di ~40 s, lo script restituisce {pending:true}:
// esegui allora `await window.__wbJob` per avere il risultato.

const WB = {
  app: '/village-generator/',          // percorso o URL completo del generatore
  base: { tags: 'river,palisade' },    // parametri comuni a tutti i candidati
  candidates: [],                      // parametri specifici, es. [{seed: 123}, {seed: 456}]
  count: 6,                            // quanti candidati (i mancanti ricevono un seed casuale)
  mode: 'sheet',                       // 'sheet' (provino) oppure 'full' (alta risoluzione)
  size: [900, 900],                    // dimensione del riquadro per ogni candidato (full: es. [1800, 1800])
  thumb: 420,                          // lato delle miniature nel provino
  wait: 6000,                          // attesa dopo il caricamento (ms)
  parallel: 3,                         // iframe caricati contemporaneamente
  export: null,                        // 'json' | 'md' (dungeon) | 'svg' — testo esportato dall'app
  name: 'watabou_map',                 // nome del file immagine
  maxBytes: 900000,                    // oltre, l'immagine viene salvata in JPEG
  padTo: 120000,                       // allunga l'output perché venga salvato su file (0 = no)
};

async function wbRun(WB) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const appUrl = new URL(WB.app, location.href);

  function buildUrl(params) {
    const u = new URL(appUrl.href);
    for (const [k, v] of Object.entries(params)) if (v !== null && v !== undefined && v !== '') u.searchParams.set(k, v);
    return u.href.replace(/%2C/g, ',');
  }

  async function loadOne(params, w, h) {
    const url = buildUrl(params);
    const f = document.createElement('iframe');
    f.style.cssText = `position:fixed;left:-${w + 100}px;top:0;width:${w}px;height:${h}px;border:0;`;
    f.src = url;
    document.body.appendChild(f);
    // Prima che parta lo script dell'app: canvas WebGL leggibile + cattura degli export
    const t0 = Date.now();
    await new Promise((resolve) => {
      const iv = setInterval(() => {
        try {
          const win = f.contentWindow;
          if (win && win.location.href !== 'about:blank' && win.HTMLCanvasElement && !win.__wbPatched) {
            const P = win.HTMLCanvasElement.prototype, og = P.getContext;
            P.getContext = function (t, a) { if (/webgl/.test(t)) a = Object.assign({}, a || {}, { preserveDrawingBuffer: true }); return og.call(this, t, a); };
            win.__wbExports = [];
            win.saveAs = function (blob, name) { win.__wbExports.push({ blob, name }); };
            win.__wbPatched = true; clearInterval(iv); resolve();
          }
        } catch (e) { /* documento non ancora pronto */ }
        if (Date.now() - t0 > 15000) { clearInterval(iv); resolve(); }
      }, 1);
    });
    await sleep(WB.wait);
    const win = f.contentWindow;
    const canvas = [...win.document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0];
    const exports = [];
    for (const e of (win.__wbExports || [])) {
      const type = e.blob.type || '';
      if (/json|text|markdown|svg/.test(type) || /\.(json|md|svg)$/i.test(e.name)) exports.push({ name: e.name, text: (await e.blob.text()).slice(0, 20000) });
      else exports.push({ name: e.name, type, bytes: e.blob.size });
    }
    return { f, canvas, link: buildUrl(Object.fromEntries(Object.entries(params).filter(([k]) => k !== 'export'))), appUrl: win.location.href, params, title: win.document.title, exports, patched: !!win.__wbPatched };
  }

  function encode(canvas, name) {
    let url = canvas.toDataURL('image/png'), mime = 'image/png';
    if (url.length * 0.75 > WB.maxBytes) { url = canvas.toDataURL('image/jpeg', 0.88); mime = 'image/jpeg'; }
    const b64 = url.split(',')[1];
    return { name: name.replace(/[^\w.\- ]/g, '_') + (mime === 'image/jpeg' ? '.jpg' : '.png'), mime, b64 };
  }

  // Elenco dei candidati
  const list = [];
  const n = WB.mode === 'full' ? 1 : Math.max(WB.count, WB.candidates.length);
  for (let i = 0; i < n; i++) {
    const p = Object.assign({}, WB.base, WB.candidates[i] || {});
    if (!p.seed && WB.mode !== 'full') p.seed = 1 + Math.floor(Math.random() * 2147483000);
    if (WB.export) p.export = WB.export;
    list.push(p);
  }

  const results = [];
  for (let i = 0; i < list.length; i += WB.parallel) {
    const batch = await Promise.all(list.slice(i, i + WB.parallel).map((p) => loadOne(p, WB.size[0], WB.size[1])));
    results.push(...batch);
  }

  let image;
  if (WB.mode === 'full') {
    const r = results[0];
    image = r.canvas ? encode(r.canvas, WB.name) : null;
  } else {
    // Provino: griglia di miniature numerate
    const cols = Math.ceil(Math.sqrt(results.length)), rows = Math.ceil(results.length / cols), T = WB.thumb;
    const sheet = document.createElement('canvas'); sheet.width = cols * T; sheet.height = rows * T;
    const ctx = sheet.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, sheet.width, sheet.height);
    results.forEach((r, i) => {
      const x = (i % cols) * T, y = Math.floor(i / cols) * T;
      if (r.canvas) {
        const s = Math.min(T / r.canvas.width, T / r.canvas.height);
        const w = r.canvas.width * s, h = r.canvas.height * s;
        ctx.drawImage(r.canvas, x + (T - w) / 2, y + (T - h) / 2, w, h);
      }
      ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, T - 2, T - 2);
      ctx.fillStyle = '#c00'; ctx.fillRect(x + 6, y + 6, 46, 40);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 30px sans-serif'; ctx.fillText(String(i + 1), x + 14, y + 37);
    });
    const u = sheet.toDataURL('image/jpeg', 0.85);
    image = { name: (WB.name + '_provino').replace(/[^\w.\- ]/g, '_') + '.jpg', mime: 'image/jpeg', b64: u.split(',')[1] };
  }

  const out = {
    mode: WB.mode,
    // link = indirizzo che riproduce ESATTAMENTE questa mappa (usalo per la versione finale e per l'utente).
    // L'indirizzo che l'app scrive nella barra (appUrl) può generare una variante: non usarlo per riprodurla.
    candidates: results.map((r, i) => ({ n: i + 1, link: r.link, params: Object.fromEntries(Object.entries(r.params).filter(([k]) => k !== 'export')), title: r.title, canvas: !!r.canvas, exports: r.exports })),
    name: image && image.name, mime: image && image.mime, b64: image && image.b64,
  };
  results.forEach((r) => r.f.remove());
  out.padding = '#'.repeat(Math.max(0, (WB.padTo || 0) - JSON.stringify(out).length));
  return out;
}

window.__wbJob = wbRun(WB);
await Promise.race([window.__wbJob, new Promise((r) => setTimeout(() => r({ pending: true, hint: 'Ancora in corso: esegui `await window.__wbJob`' }), 40000))]);
