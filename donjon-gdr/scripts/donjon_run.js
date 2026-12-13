// donjon_run.js — snippet da eseguire DENTRO la pagina di un generatore donjon,
// con lo strumento "esegui JavaScript" di un browser controllato dall'agente
// (es. javascript_tool del browser di Claude, evaluate di un MCP Playwright,
// console del browser). Apri prima la pagina, poi incolla tutto il file.
// Modifica solo l'oggetto CONFIG qui sotto.
//
// CONFIG.set: { chiave: valore }
//   chiave = id o name del controllo (es. "type", "npc-race", "input-motif"),
//            oppure "#N" per l'N-esimo <select> del form (0 = primo) quando
//            il controllo non ha id (alcuni generatori di PNG/incarichi).
//   valore = value OPPURE testo visibile dell'opzione (case-insensitive);
//            per le checkbox true/false; per i campi di testo una stringa.
// CONFIG.generate: true = preme "Generate" dopo aver impostato le opzioni.
// CONFIG.runs: quante volte generare (ogni giro accoda un risultato).
// CONFIG.maxChars: limite del testo restituito.
// CONFIG.list: true = non genera, restituisce l'elenco dei controlli e delle
//              opzioni della pagina (utile se gli id sono cambiati).
const CONFIG = {
  set: { /* "type": "npc", "npc-race": "Elf" */ },
  generate: true,
  runs: 1,
  maxChars: 6000,
  list: false,
};

// >>> core
async function donjonRun(CONFIG) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const form = document.querySelector('form.scripted') || document.querySelector('.layout_content') || document.body;
  const log = [];

  if (CONFIG.list) {
    const controls = [...form.querySelectorAll('select, input:not([type=button]):not([type=submit]):not([type=hidden])')]
      .map((el, i) => {
        const key = el.id || el.name || `#${[...form.querySelectorAll('select')].indexOf(el)}`;
        if (el.tagName === 'SELECT') return `${key}: ` + [...el.options].map((o) => (o.value === o.text ? o.value : `${o.value}=${o.text}`)).join(' | ');
        return `${key} (${el.type})`;
      });
    return { url: location.href, controls };
  }

  function findControl(key) {
    if (key.startsWith('#')) return form.querySelectorAll('select')[parseInt(key.slice(1), 10)];
    return document.getElementById(key) || form.querySelector(`[name="${key}"]`);
  }
  function setControl(el, val) {
    if (el.tagName === 'SELECT') {
      const want = String(val).toLowerCase().trim();
      const opt = [...el.options].find((o) => o.value.toLowerCase() === want)
        || [...el.options].find((o) => o.text.toLowerCase().trim() === want)
        || [...el.options].find((o) => o.text.toLowerCase().includes(want));
      if (!opt) return `NESSUNA OPZIONE "${val}" in ${el.id || el.name}: ` + [...el.options].map((o) => o.text).join(' | ');
      el.value = opt.value;
    } else if (el.type === 'checkbox') {
      el.checked = !!val && val !== 'false' && val !== '0';
    } else {
      el.value = val;
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return null;
  }
  // Legge il risultato nascondendo per un attimo i controlli del form,
  // così il testo contiene solo l'output generato.
  function readOutput() {
    const root = document.getElementById('out') || document.querySelector('.layout_content') || document.body;
    const hidden = [...root.querySelectorAll('select, input, button, label, h1, .form_row, script, style')];
    const prev = hidden.map((e) => e.style.display);
    hidden.forEach((e) => (e.style.display = 'none'));
    const txt = root.innerText.replace(/\n{3,}/g, '\n\n').trim();
    hidden.forEach((e, i) => (e.style.display = prev[i]));
    return txt;
  }

  for (const [k, v] of Object.entries(CONFIG.set || {})) {
    const el = findControl(k);
    if (!el) { log.push(`CONTROLLO NON TROVATO: ${k} (usa list: true per vedere quelli disponibili)`); continue; }
    const err = setControl(el, v);
    if (err) log.push(err);
    await sleep(150); // alcuni select mostrano o nascondono sotto-opzioni al change
  }

  const results = [];
  for (let i = 0; i < Math.max(1, CONFIG.runs || 1); i++) {
    if (CONFIG.generate !== false) {
      const btn = [...document.querySelectorAll('input[type=button], input[type=submit], button')]
        .find((b) => (b.value || b.innerText || '').trim().toLowerCase() === 'generate');
      if (btn) btn.click(); else log.push('Pulsante Generate non trovato (la pagina potrebbe generare da sola)');
      await sleep(1500);
    }
    results.push(readOutput());
  }

  return { url: location.href, log, output: results.join('\n\n=====\n\n').slice(0, CONFIG.maxChars || 6000) };
}
// <<< core

await donjonRun(CONFIG);
