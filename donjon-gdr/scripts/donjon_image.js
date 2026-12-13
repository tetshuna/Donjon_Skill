// donjon_image.js — da eseguire DENTRO una pagina di donjon con lo strumento
// "esegui JavaScript" di un browser controllato dall'agente. Recupera
// l'immagine della mappa e la restituisce codificata in base64, pronta per
// scripts/save_image.py.
//
// Imposta UNA sola sorgente in IMG (o nessuna, per la modalità automatica):
//   url:    URL di un'immagine sullo stesso sito
//           (es. "/fantasy/dungeon/cache/<id>/map.png")
//   button: testo del pulsante di salvataggio della pagina: "Save as PNG"
//           (città, mappa del tesoro) o "Download Map" (dungeon a 5 stanze)
//   canvas: selettore CSS di un <canvas> (es. "#map")
//   automatica: pulsante "Save as PNG"/"Download Map" se c'è, altrimenti il
//           <canvas> più grande, altrimenti l'immagine più grande della pagina.
// maxWidth: lato lungo massimo; le immagini più grandi vengono ridotte.
// maxBytes: oltre questa dimensione l'immagine viene convertita in JPEG.
// padTo:    allunga il risultato fino a questo numero di caratteri, così gli
//           strumenti che salvano su file gli output lunghi (es. il browser
//           dell'app Claude) lo salvano sempre su file. 0 = nessun riempimento.
const IMG = { url: null, button: null, canvas: null, name: 'donjon_map', maxWidth: 2000, maxBytes: 900000, padTo: 120000 };

async function donjonImage(IMG) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let blob = null, source = '';

  async function fromButton(label) {
    const btn = [...document.querySelectorAll('input[type=button], button')]
      .find((b) => (b.value || b.innerText || '').trim().toLowerCase() === label.toLowerCase());
    if (!btn) return null;
    // Intercetta il download che il pulsante avvierebbe (link con data: o blob:)
    let captured = null;
    const origClick = HTMLAnchorElement.prototype.click;
    const origCreate = URL.createObjectURL;
    HTMLAnchorElement.prototype.click = function () {
      if (this.download || /^(data|blob):/.test(this.href)) { captured = captured || this.href; return; }
      return origClick.call(this);
    };
    URL.createObjectURL = function (o) { const u = origCreate.call(URL, o); if (o instanceof Blob && !captured) captured = o; return u; };
    try { btn.click(); for (let i = 0; i < 20 && !captured; i++) await sleep(250); }
    finally { HTMLAnchorElement.prototype.click = origClick; URL.createObjectURL = origCreate; }
    if (!captured) return null;
    return captured instanceof Blob ? captured : await (await fetch(captured)).blob();
  }
  function canvasBlob(c) { return new Promise((r) => c.toBlob(r, 'image/png')); }

  if (IMG.url) { blob = await (await fetch(IMG.url)).blob(); source = 'url'; }
  else if (IMG.button) { blob = await fromButton(IMG.button); source = 'button'; }
  else if (IMG.canvas) { const c = document.querySelector(IMG.canvas); if (c) { blob = await canvasBlob(c); source = 'canvas'; } }
  else {
    for (const label of ['Save as PNG', 'Download Map']) { blob = await fromButton(label); if (blob) { source = 'button:' + label; break; } }
    if (!blob) {
      const c = [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0];
      if (c && c.width > 200) { blob = await canvasBlob(c); source = 'canvas'; }
    }
    if (!blob) {
      const im = [...document.images].filter((i) => i.naturalWidth > 300 && !/widgets|ko-fi|khazad|icons|assets\/key/.test(i.src))
        .sort((a, b) => b.naturalWidth * b.naturalHeight - a.naturalWidth * a.naturalHeight)[0];
      if (im) { blob = await (await fetch(im.src)).blob(); source = 'img:' + im.src; }
    }
  }
  if (!blob) return { error: 'Nessuna immagine trovata in questa pagina: genera prima la mappa, o indica url/button/canvas.' };

  // Riduci o converti in JPEG le immagini troppo grandi
  const bmp = await createImageBitmap(blob);
  const orig = { width: bmp.width, height: bmp.height, bytes: blob.size };
  const scale = Math.min(1, IMG.maxWidth / Math.max(bmp.width, bmp.height));
  let mime = blob.type && blob.type.startsWith('image/') && blob.type !== 'image/octet-stream' ? blob.type : 'image/png';
  if (scale < 1 || blob.size > IMG.maxBytes) {
    const c = document.createElement('canvas');
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(bmp, 0, 0, c.width, c.height);
    let out = await new Promise((r) => c.toBlob(r, 'image/png'));
    mime = 'image/png';
    if (out.size > IMG.maxBytes) { out = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85)); mime = 'image/jpeg'; }
    blob = out;
  }
  const buf = new Uint8Array(await blob.arrayBuffer());
  let bin = '';
  for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  const b64 = btoa(bin);
  const ext = mime === 'image/jpeg' ? '.jpg' : '.png';
  const name = (IMG.name || 'donjon_map').replace(/[^\w.\- ]/g, '_').replace(/\.(png|jpe?g)$/i, '') + ext;
  return { name, mime, source, original: orig, bytes: buf.length, b64, padding: '#'.repeat(Math.max(0, (IMG.padTo || 0) - b64.length)) };
}

await donjonImage(IMG);
