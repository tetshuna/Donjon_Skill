---
name: donjon-gdr
description: Genera contenuti per giochi di ruolo (GdR/TTRPG) con i generatori di donjon.bin.sh - nomi (PNG, città, locande, armi, divinità, navi, gilde), PNG, missioni e dicerie, avventure, dungeon e mappe (inviate come immagini), incontri, trappole, tesori e loot, oggetti magici, negozi, locande, città, mondi - per D&D 5e e 2024, Pathfinder, d20, AD&D, Call of Cthulhu, sci-fi, Alien RPG, Blade Runner, Avatar Legends e fantasy generico. Consultala ogni volta che l'utente chiede di inventare, generare o tirare a caso qualcosa per una sessione o campagna di GdR, anche se non nomina donjon. Le istruzioni dicono di proporla prima con un messaggio e di usarla solo se l'utente accetta o se l'ha chiesta esplicitamente.
---

# donjon-gdr

Questa skill usa i generatori casuali di [donjon.bin.sh](https://donjon.bin.sh) (di *drow*) per produrre nomi, PNG, missioni, loot e molto altro per i GdR. Il valore aggiunto rispetto a inventare da zero: tabelle curate da anni di uso al tavolo, coerenti con le regole del sistema (GS, rarità, prezzi in mo), e varietà vera, perché il caso non ha i "tic" di un modello linguistico.

È scritta per funzionare con qualsiasi assistente che supporti le Agent Skills (Claude, ChatGPT, Codex…). I percorsi dei file sono relativi alla cartella della skill.

## 1. Quando usarla: prima si propone, poi si usa

L'utente vuole decidere lui quando usare la skill. Quindi:

**Usala subito** solo se l'utente l'ha chiesta esplicitamente (nomina la skill o donjon: "usa donjon", "con la skill dei generatori"), oppure ha accettato la tua proposta nel messaggio precedente, oppure ha detto di usarla sempre in questa conversazione.

**Altrimenti proponila e fermati.** Se la richiesta riguarda qualcosa che un generatore di donjon sa fare (vedi `references/catalogo.md`), non generare nulla: rispondi con una sola proposta, nella lingua dell'utente, in questa forma:

> Se vuoi posso farlo usando questa skill: **donjon-gdr** → *[nome del generatore]* ([cosa ottieni, in poche parole]). Procedo?

Esempi:
- "Mi servono nomi per una famiglia di nobili elfi" → *Se vuoi posso farlo usando questa skill: **donjon-gdr** → Fantasy Name Generator (nomi elfici maschili e femminili, 10 per tirata). Procedo?*
- "I PG arrivano in una locanda, improvvisami qualcosa" → *… → Random Inn Generator (nome, oste, menu con prezzi, clienti e dicerie). Procedo?*
- "Che tesoro lascia un drago rosso giovane?" → *… → 5e Random Generator, Treasure Hoard GS 10. Procedo?*

Regole della proposta:
- Nomina il generatore più adatto; se due si completano (locanda + missione), proponili insieme nella stessa riga.
- Se il messaggio contiene anche parti non generative (una regola da spiegare, un consiglio), rispondi normalmente a quelle e aggiungi la proposta solo per la parte generabile.
- Non proporla per richieste che non sono generazione: spiegare regole, bilanciare una scheda, riassumere una sessione, correggere un testo, domande sulla lore di un'ambientazione esistente.
- "Sì", "vai", "ok", "procedi" valgono come accettazione. Se l'utente rifiuta, rispondi senza la skill e non riproporla per la stessa richiesta.
- Riproponila a ogni nuova richiesta generabile, a meno che l'utente non abbia detto di usarla sempre.

## 2. Scegli generatore e opzioni

1. Apri `references/catalogo.md`: è organizzato per bisogno (nomi, PNG, missioni, insediamenti, dungeon, incontri, tesori, mondo, atmosfera, altri generi), con un indice per sistema di gioco alla fine.
2. Scegli la versione del sistema giusto. Se l'utente gioca a un sistema che donjon non copre (Pathfinder 2e, Daggerheart, Cosmere RPG, OSR…), usa i generatori **fantasy neutri** per la parte narrativa; se servono numeri, usa il generatore 5e o d20 più vicino e converti tu, dicendolo.
3. Traduci la richiesta in parametri: razza, cultura dei nomi, genere, classe, livello/GS, ambiente, dimensione dell'insediamento, rarità, motivo del dungeon. Se un'opzione non è indicata lasciala casuale: non fare domande per dettagli che il caso può decidere.
4. Quante tirate: nomi e PNG arrivano a liste (10 per chiamata); tesori, locande, avventure sono un risultato per chiamata. Se l'utente vuole scegliere, fai 2–3 tirate. Non superare 5 chiamate per richiesta (le locande e i negozi composti contano come una): il sito è gratuito e mantenuto da una persona.

## 3. Esegui il generatore

Scegli il primo metodo che hai a disposizione.

### A. API diretta (metodo principale)

Quasi tutti i generatori rispondono a un semplice URL che restituisce JSON: niente JavaScript, niente browser. Endpoint, tipi e parametri sono in `references/api.md`. Per esempio:

```
https://donjon.bin.sh/name/rpc-name.fcgi?type=Elvish+Female&n=10&as_json=1
https://donjon.bin.sh/fantasy/random/rpc-fantasy.fcgi?type=NPC&race=Elf&gender=Female&culture=Italian&n=10
https://donjon.bin.sh/5e/random/rpc-5e.fcgi?type=Treasure+Hoard&cr=10&n=1
```

Come chiamarlo, secondo gli strumenti che hai:
- **Shell con accesso a internet** (Codex, Claude Code, terminale): usa lo script, che costruisce gli URL, gestisce i generatori composti e ripulisce l'HTML:
  ```
  python3 scripts/donjon.py name "Elvish Female"
  python3 scripts/donjon.py random fantasy NPC race=Elf culture=Italian
  python3 scripts/donjon.py random 5e "Treasure Hoard" cr=10 -n 1
  python3 scripts/donjon.py inn good --patrons adventurers
  python3 scripts/donjon.py shop pathfinder --town Village --type Alchemist
  python3 scripts/donjon.py five-room 5e --level 3 --motif Undead
  python3 scripts/donjon.py adventure
  ```
  Se il comando fallisce per mancanza di rete (in Codex la sandbox `workspace-write` ha la rete spenta per default), chiedi all'utente di approvare il comando o di abilitare la rete; nel frattempo passa al punto successivo.
- **Strumento web per leggere un URL** (fetch, browsing, "apri pagina"): costruisci l'URL secondo `api.md` (oppure con `python3 scripts/donjon.py … --url-only` se hai una shell senza rete) e aprilo. Per locande e negozi apri gli URL delle singole parti e uniscile.

### B. Browser (per i generatori senza API)

Città con mappa, mappa del tesoro, mappa del dungeon a 5 stanze, calendario, meteo e pochi altri esistono solo come pagine JavaScript (elenco in `api.md` §6). Se hai un browser controllabile:
- apri la pagina del generatore; si genera da sola al caricamento;
- se puoi eseguire JavaScript nella pagina, usa `scripts/donjon_run.js` (modifica solo `CONFIG`: imposta le opzioni, preme *Generate* e restituisce solo il testo del risultato; `list: true` elenca controlli e opzioni). Gli id dei controlli sono in `references/controlli.md`;
- se puoi solo cliccare e leggere, imposta i menu, premi *Generate* e leggi il testo.

Per le immagini segui la sezione 4.

### C. Nessuno strumento per raggiungere il sito

- Dillo in una riga.
- Dai all'utente i link da aprire: l'URL dell'API (si apre anche nel browser e mostra il JSON) oppure il link alla pagina con le opzioni già impostate. Nei generatori di nomi e nei *Random Generator* le opzioni stanno nell'hash, nel formato `#chiave=valore;chiave=valore` con valori in minuscolo e spazi → `_`; la pagina genera subito con quelle opzioni:
  - `https://donjon.bin.sh/fantasy/name/#type=me;me=italian_male`
  - `https://donjon.bin.sh/fantasy/random/#type=npc;npc-culture=italian;npc-gender=female;npc-race=elf`
  - `https://donjon.bin.sh/5e/random/#type=treasure;treasure-cr=10;treasure-loot_type=treasure_hoard`
- Offri in alternativa di generare tu **seguendo la struttura di quel generatore** (es. per *Random Adventure* gli stessi campi: tema, obiettivo, aggancio, trama, climax, cattivi…). Se lo fai, dichiaralo: non presentare mai come "uscito da donjon" qualcosa che hai inventato tu.

## 4. Mappe e immagini: inviale sempre

Quando il generatore produce un'immagine, **inviala all'utente in automatico, senza chiederglielo**: la mappa è la parte più utile del risultato e un link da aprire a parte è un ripiego. Vale per: dungeon (tutte le edizioni), mondo fantasy, mondo frattale, città, mappa del tesoro e dungeon a 5 stanze.

**1. Ottieni il file dell'immagine** (primo metodo disponibile):
- **Shell con internet**: `scripts/donjon.py` scarica le mappe generate dal server e stampa `IMMAGINE: <percorso>`:
  ```
  python3 scripts/donjon.py dungeon 5e --level 3 --motif Undead --out mappe
  python3 scripts/donjon.py world --out mappe            # lento: 30-120 s, PNG di alcuni MB
  python3 scripts/donjon.py fractal-world --projection Mercator --out mappe
  ```
  Il comando `dungeon` stampa anche storia, mostri erranti e il contenuto di ogni stanza, e `world` l'elenco dei luoghi.
- **Browser con JavaScript** (anche per città, mappa del tesoro e 5 stanze, che esistono solo nella pagina): genera la mappa nella pagina, poi esegui `scripts/donjon_image.js`. In modalità automatica usa il pulsante *Save as PNG* / *Download Map* della pagina, altrimenti il canvas o l'immagine più grande; per un dungeon o un mondo generato via API imposta `url` con l'indirizzo dell'immagine. Le immagini grandi vengono ridotte e, se serve, convertite in JPEG. Il risultato contiene l'immagine in base64 ed è allungato apposta perché lo strumento lo salvi su file: passa quel file a `python3 scripts/save_image.py <file> <cartella>`, che ricrea l'immagine. Se invece il risultato ti arriva inline nella risposta, non provare a ricopiare il base64 a mano: passa al punto successivo.
- **Nessuno dei due**: non puoi creare il file. Dai il link diretto all'immagine, che resta online (`…/fantasy/dungeon/cache/<id>/map.png` per i dungeon, l'URL `image` restituito dallo stato per i mondi, l'URL di `worldgen.bin.sh` per i mondi frattali); per città, mappa del tesoro e 5 stanze dai il link alla pagina e indica il pulsante *Save as PNG* o *Download Map*.

**2. Invialo** con lo strumento del tuo ambiente per mandare file all'utente (es. l'invio di file in Claude, l'allegato o l'immagine inline in ChatGPT). Se puoi solo salvarlo su disco (es. Codex), salvalo nella cartella di lavoro e indica percorso e nome del file. Invia l'immagine insieme alla descrizione testuale, non al suo posto.

**3. Riporta sempre il seed** (dungeon, mondi): con lo stesso seed e le stesse opzioni l'utente può rigenerare la stessa mappa, anche in altri formati dal sito (PDF, SVG, versione per la stampa).

Se lo script fallisce per mancanza di rete e sei nell'app di Claude, dillo una volta: l'utente può consentire `donjon.bin.sh` e `worldgen.bin.sh` tra i domini permessi nelle impostazioni delle funzionalità, così le mappe arrivano direttamente.

## 5. Presenta il risultato

- **Fedeltà**: riporta ciò che il generatore ha prodotto. Puoi selezionare, ordinare o raggruppare ("i 5 nomi più eufonici su 20"), ma non riscrivere il contenuto aggiungendo dettagli inventati e non spacciare aggiunte tue per output del sito. Se aggiungi qualcosa di tuo (un collegamento con la campagna, un aggancio), separalo e segnalalo ("Spunto mio: …").
- **Lingua**: donjon produce testo in inglese. Se l'utente scrive in un'altra lingua, traduci descrizioni, missioni e dicerie, ma **non tradurre i nomi propri generati** (sono il prodotto). Lascia invariati i riferimenti di gioco (`dmg 187`, `mm 216` = pagine dei manuali, `DC 10`, `gp`), spiegandoli la prima volta se servono. Se l'utente vuole l'originale, dagli l'inglese.
- **Formato**: elenco puntato per nomi e voci brevi; per PNG, locande, negozi, stanze di dungeon una scheda per voce con il nome in grassetto. Niente muri di testo: se l'output è lungo, mostra il meglio e offri il resto.
- **Chiusura**: una riga con generatore e parametri usati, il link (pagina con hash o URL dell'API) e l'offerta di un'altra tirata o di cambiare opzioni ("Vuoi un'altra tirata, o gli stessi PNG ma nani?").

## 6. Combinare i generatori

Per richieste ampie, componi più generatori e cuci i pezzi, dichiarando cosa viene da donjon:
- "Una locanda viva con un aggancio" → locanda + *Rumor* o *Quest*.
- "Un villaggio da esplorare" → *Town* (descrizione) + *NPC* con la stessa cultura + nomi `Street`/`Inn` + mappa della città (sezione 4).
- "Una one-shot per stasera" → *Random Adventure* + *Five Room Dungeon* + tesoro del sistema.
- "Un boss memorabile" → *NPC* + *Legendary Weapon* + *Coat of Arms* + *Omen*.

## 7. Note

- Contenuti dei generatori: © drow / donjon, in parte sotto Open Game License. Per il tavolo vanno benissimo; per pubblicazioni commerciali l'utente deve verificare le licenze sul sito.
- Il sito può cambiare: se un endpoint o un id non funziona più, fidati di ciò che vedi sulla pagina reale più che dei file di riferimento.
