# donjon-gdr — skill per assistenti AI (Claude, ChatGPT, Codex)

Skill nel formato aperto [Agent Skills](https://agentskills.io) che permette all'assistente di usare i generatori casuali di [donjon.bin.sh](https://donjon.bin.sh) per i giochi di ruolo: nomi, PNG, missioni, dicerie, avventure, dungeon, incontri, trappole, tesori, oggetti magici, negozi, locande, città e mondi. Copre D&D 5e e 2024, Pathfinder 1e, d20, AD&D, 4e, Microlite20, Call of Cthulhu, sci-fi, Alien RPG, Blade Runner, Avatar Legends e fantasy generico (adattabile a Pathfinder 2e, Daggerheart, ecc.).

## Come si comporta

- **Non parte da sola.** Quando chiedi qualcosa che donjon sa generare, l'assistente propone: *"Se vuoi posso farlo usando questa skill: donjon-gdr → [generatore]. Procedo?"* e aspetta la tua risposta.
- **Parte subito** se la chiedi esplicitamente ("usa donjon", `$donjon-gdr` in Codex, `@donjon-gdr` in ChatGPT).
- Sceglie generatore e opzioni adatti al tuo sistema, chiama il sito e ti riporta il risultato fedelmente (traduce le descrizioni, non i nomi).

## Come raggiunge il sito

1. **API JSON diretta** (metodo principale): quasi tutti i generatori rispondono a un semplice URL, per esempio `https://donjon.bin.sh/name/rpc-name.fcgi?type=Elvish+Female&n=10&as_json=1`. Basta uno strumento che legga un URL (web fetch, browsing, `curl`) oppure lo script `scripts/donjon.py` (Python, solo libreria standard).
2. **Browser**, solo per i generatori che esistono unicamente come pagina (dungeon con mappa, mappe di città e mondi, calendario, meteo): `scripts/donjon_run.js` imposta le opzioni e legge il risultato.
3. **Senza accesso al sito**: l'assistente te lo dice, ti dà i link con le opzioni già impostate e, se vuoi, genera "nello stile di" quel generatore dichiarandolo.

## Installazione

Scarica la cartella `donjon-gdr` del repository:

```bash
git clone https://github.com/tetshuna/Donjon_Skill.git
```

(oppure *Code → Download ZIP* su GitHub). Poi:

| Assistente | Come |
|---|---|
| **Claude** (app) | Comprimi la cartella `donjon-gdr` in uno zip e caricalo dalla sezione Skill delle impostazioni, se la tua organizzazione lo consente. |
| **Claude Code** | `cp -r Donjon_Skill/donjon-gdr ~/.claude/skills/` |
| **ChatGPT** | Comprimi la cartella `donjon-gdr` in uno zip, poi barra laterale → *Plugins* → scheda *Skills* → *Add* → *Upload from your computer*. |
| **Codex** (CLI, IDE, app) | `cp -r Donjon_Skill/donjon-gdr ~/.agents/skills/` (per tutti i progetti) oppure in `.agents/skills/` dentro un repository, poi riavvia Codex. |

Per creare lo zip: `cd Donjon_Skill && zip -r donjon-gdr.zip donjon-gdr` (lo zip deve contenere la cartella `donjon-gdr` con dentro `SKILL.md`).

### Nota per Codex: la rete

Nella sandbox predefinita (`workspace-write`) i comandi non hanno accesso a internet, quindi `scripts/donjon.py` non raggiunge il sito. Puoi approvare il comando quando Codex lo chiede, oppure abilitare la rete in `~/.codex/config.toml`:

```toml
[sandbox_workspace_write]
network_access = true
```

o per una sola sessione: `codex -c 'sandbox_workspace_write.network_access=true'`.

## Struttura

```
README.md                     # questo file
donjon-gdr/                   # la skill vera e propria
├── SKILL.md                  # istruzioni: quando proporla, come scegliere ed eseguire i generatori
├── agents/openai.yaml        # metadati per ChatGPT/Codex (nome visualizzato, invocazione implicita)
├── references/
│   ├── catalogo.md           # tutti i generatori, organizzati per bisogno e per sistema
│   ├── api.md                # endpoint JSON, tipi e parametri di ogni generatore
│   └── controlli.md          # id dei controlli e valori ammessi di ogni pagina
└── scripts/
    ├── donjon.py             # CLI per l'API (Python 3.8+, nessuna dipendenza)
    └── donjon_run.js         # snippet da eseguire nella pagina, per i browser controllati dall'agente
```

Esempi di `donjon.py` (da lanciare dentro la cartella `donjon-gdr`):

```
python3 scripts/donjon.py name "Italian Town" -n 5
python3 scripts/donjon.py random fantasy NPC race=Elf gender=Female culture=Italian
python3 scripts/donjon.py random 5e Encounter n_pc=4 level=5 difficulty=hard environment=Forest
python3 scripts/donjon.py inn good --patrons adventurers
python3 scripts/donjon.py shop 5e --town "Small Town" --type Alchemist
python3 scripts/donjon.py adventure
python3 scripts/donjon.py random fantasy Quest --url-only   # solo l'URL, senza chiamarlo
```

## Crediti e uso responsabile

I generatori e i loro contenuti sono di *drow* / [donjon](https://donjon.bin.sh) (in parte sotto Open Game License). Questa skill non è affiliata a donjon: usa le stesse richieste che fanno le sue pagine pubbliche, con poche chiamate per richiesta. Se ti è utile, valuta di sostenere l'autore del sito (Patreon / Buy Me a Coffee, link in fondo a ogni pagina).

Endpoint e opzioni rilevati a dicembre 2026: se il sito cambia, l'assistente è istruito a fidarsi della pagina reale.
