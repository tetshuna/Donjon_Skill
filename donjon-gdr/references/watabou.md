# Generatori di watabou (Procgen Arcana e altri)

Generatori di mappe di [watabou](https://watabou.itch.io/), gratuiti. Le mappe si possono usare liberamente, anche in avventure commerciali; l'attribuzione è gradita ma non obbligatoria (FAQ su watabou.github.io). Sono app Haxe/OpenFL che girano **solo nel browser**: non esiste un'API come per donjon. Quindi si usano con un browser controllabile (`scripts/watabou_capture.js`) oppure, da terminale, con Playwright (`scripts/watabou_cli.mjs`).

Rilevato a dicembre 2026 leggendo il codice delle app: se un parametro non ha effetto, fidati di ciò che vedi.

## Indice
1. Come funzionano (parametri, seed, esportazioni)
2. Generatori con parametri (watabou.github.io)
3. Generatori senza parametri (solo itch)
4. Tradurre una descrizione in parametri
5. Insidie note

## 1. Come funzionano

- **Parametri nell'URL**: `https://watabou.github.io/<app>/?seed=123&tags=river,palisade&…`. I `tags` descrivono la mappa: sono la leva principale per rispettare i vincoli. Parametri o tag assenti = scelti a caso.
- **Riproducibilità**: lo stesso URL produce sempre la stessa mappa. **Attenzione**: dopo il caricamento l'app riscrive l'indirizzo nella barra (es. cambia `seed` e aggiunge `trees=`); riaprire quell'indirizzo può dare una **variante**. Per rigenerare una mappa e per il link da dare all'utente usa i parametri con cui l'hai creata tu (campo `link` di `watabou_capture.js`).
- **Immagine**: il canvas è WebGL e normalmente non si può leggere. Gli script forzano `preserveDrawingBuffer` prima che l'app parta, poi leggono il canvas. La risoluzione è quella del riquadro (iframe o finestra): per l'immagine finale usa un riquadro grande (1600–2000 px).
- **Esportazioni**: le app salvano i file con `window.saveAs`; gli script lo intercettano. Senza clic sul menu si attivano solo con il parametro `export` (città e dungeon, vedi sotto).
- **Elementi non controllabili**: orientamento di fiumi e strade, posizione degli edifici, forma esatta. Si ottengono generando più candidati e scegliendo (provino) — vedi SKILL.md.

## 2. Generatori con parametri (watabou.github.io)

### Village Generator — `/village-generator/` — villaggi e borghi
Parametri: `seed`, `tags`, `pop` (popolazione: controlla quanto è grande), `name` (nome sulla mappa), `width`/`height` (area), `style`.
Tag (descrizioni ufficiali):
- Acqua: `river` (lungo un fiume), `confluence` (due fiumi che si uniscono), `estuary` (foce), `coast` (costiero), `island` (su un'isola), `pond` (stagno al centro), `wetland`.
- Densità: `sparse` (rado), `dense` (fitto).
- Strade: `highway` (strada principale che lo attraversa), `crossroads` (incrocio o T), `dead end` (strada che finisce nella piazza), `isolated` (nessuna strada principale, solo sentieri).
- Altro: `palisade` (palizzata attorno), `district` (parte di un insediamento più grande), `no square` (senza piazza), `farmland` (molti campi), `uncultivated` (nessun campo), `no orchards` (niente frutteti), `grove` (alberi fitti tra le case), `organic` (strade tortuose).
Esclusioni: un solo tag per gruppo (densità; acqua; strade; `farmland`/`uncultivated`/`no orchards`; `palisade`/`district`; `no square`/`dead end`).
Esportazioni: PNG, SVG, JSON solo dal menu (nessun parametro `export`).
Dimensioni indicative con `pop`: 30–80 casale, 80–200 piccolo villaggio, 200–500 villaggio, 500+ borgo grande.

### Medieval Fantasy City Generator — `/city-generator/` — città
Parametri: `size` (obbligatorio, circa 6–10 cittadina, 10–15 città piccola, 15–25 città, 25–40 grande città, 40+ metropoli), `seed`, `name`, `population`, flag 0/1: `walls`, `citadel`, `urban_castle` (castello dentro le mura), `plaza`, `temple`, `shantytown` (baraccopoli fuori mura), `river`, `coast`, `greens` (parchi), `hub` (strade convergenti); `gates` (numero di porte, -1 = automatico); `sea` = **direzione del mare**: `0` est, `0.25` nord-est, `0.5` nord, `0.75` nord-ovest, `1` ovest, `1.25` sud-ovest, `1.5` sud, `1.75` sud-est (verificato); `style`; `export` = `json` | `png` | `svg` (esporta da sola al caricamento).
Il JSON è un GeoJSON (`FeatureCollection` con terra, acqua, fiumi, mura, edifici, strade, `riverWidth`…): utile per verificare in modo oggettivo fiumi, mura e coste.
La mappa ha nomi dei quartieri, bussola e scala.

### One Page Dungeon — `/one-page-dungeon/` — dungeon in una pagina
Parametri: `seed`, `tags`, `name`, `export` = `json` | `md` | `png` | `svg` (al caricamento). **Con `export=md` si ottiene il testo**: titolo, storia e legenda numerata delle stanze, da tradurre e mostrare con la mappa.
Tag: dimensione `small`, `medium`, `large`; struttura `string` (stanze in fila), `compact` (niente corridoi), `winding` (molti corridoi), `cramped` (stanze piccole), `spacious` (stanze grandi), `round`/`square`, `ordered` (simmetrico) / `chaotic`; livelli `multi-level` (scale in fondo) / `single-level`, `deep` (molti gradini) / `flat`; entrate `backdoor` / `no backdoor`; segreti `secret` / `no secrets`; acqua `dry`, `wet`, `flooded`; stato `crumbling`; tema `temple` (altari), `tomb` (bare), `dwelling` (trono, pozzi, arazzi), `treasure` (bottino più ricco), `dangerous` (più cadaveri); `colonnades`.

### Cave/Glade Generator — `/cave-generator/` — grotte e radure
Parametri: `seed`, `tags`, `name`, `water` (livello dell'acqua, numero), `glade` (0 = grotta, 1 = radura nel bosco), `grid`, `palette`.
Tag: dimensione `small`, `medium`, `large`, `huge`; forma `cavities` (caverne compatte), `chambers` (caverne simili, pochi tunnel), `burrows` (molti tunnel), `coral` (ramificata), `chaotic`, `varied`, `hub` (caverna centrale e satelliti), `string` (sequenza senza diramazioni), `tree` (nessun anello), `connected` (molti anelli), `tight`; ingressi `sealed` (nessuno), `entrance` (uno), `passage` (due), `junction` (molti), `road` (strada tra due ingressi); acqua `dry`, `wet`, `flooded`.

### Perilous Shores — `/perilous-shores/` — regioni e mappe esagonali
Parametri: `seed`, `tags`, `name`, `w`, `h` (dimensioni), `hexes` (griglia esagonale).
Tag: forma `coast`, `bay`, `fjord`, `peninsula`, `island`, `archipelago`, `lake`, `land` (senza mare); terreno `highland`/`lowland`, `woodland`, `wetland`, `barren`, `difficult`; società `civilized` (più insediamenti), `perilous` (più pericoli, città più difese) / `safe`; carattere dei nomi `lawful` / `neutral` / `chaotic`.

### Dwellings — `/dwellings/` — case a più piani (piante)
Parametri: `seed`, `tags`, `floors` (numero di piani), `name`, `rooms` = `gothic` | `tavern` (tipo di stanze), `view` = `plan` | `elevation`.
Tag: `small`/`medium`/`large` (piano terra), `low`/`tall` (piani), `basement` (cantina), `square` (pianta rettangolare), `slab` (piani uguali), `spiral` (scala a chiocciola), `stairwell` (scale sovrapposte), `hallways` (corridoi e nicchie), `generic` (nessuna stanza speciale), `organic`/`mechanical` (pareti interne), `blank`/`transparent` (poche/molte finestre).
Mostra un piano alla volta: per gli altri piani usa il browser (tasti freccia) o genera con `floors=1`.

### Urban Places — `/urban-places/` — scorci urbani (più di una piazza, meno di un quartiere)
Parametri: `seed`, `tags`, `name`, `style`. Tag: `small`/`large`, `sparse`/`dense`, `river` (fiume che attraversa), `coast`, `wall` (mura che attraversano), `street` (strada lunga), `square` (grande piazza al centro), `park`, `green`, `rigid` (strade dritte) / `chaotic`.

### Neighbourhood Generator — `/neighbourhood/` — quartieri
Parametri: `seed`, `tags`, `name`, `style`. Tag: `small`/`medium`/`large`, `area` (generico), `street` (attorno a una via), `square` (attorno a una piazza), `radial`, `ring` (circonvallazioni), `leafy` (alberato), `secular` (niente grandi edifici).

### Taverns — `/taverns/` — taverne e locande (piante su più piani)
Nessun parametro di forma (solo `name`): ogni caricamento è una taverna nuova; scegli dal provino. Nella pagina: frecce su/giù cambiano piano; Shift+X esporta tutti i piani in PNG.

## 3. Generatori senza parametri (solo itch)

Si aprono all'indirizzo `html-classic.itch.zone` (per `watabou_capture.js` apri prima quell'indirizzo nel browser, poi usa `app:` con lo stesso URL). Ogni caricamento genera a caso: produci un provino e scegli.

| Generatore | URL dell'app | Produce |
|---|---|---|
| Sails | `https://html-classic.itch.zone/html/18261983/bin/index.html` | velieri (singoli o flotte) |
| Fantasy Manor | `https://html-classic.itch.zone/html/2851818/bin/index.html` | pianta dall'alto di un maniero |
| Rune Generator | `https://html-classic.itch.zone/html/18615230/bin/index.html` | alfabeti di rune |
| Tiny Pubs | `https://html-classic.itch.zone/html/18991267/bin/index.html` | facciata e nome di un pub |
| Sigil Generator | `https://html-classic.itch.zone/html/4401192/bin/index.html` | sigilli e simboli alchemici |
| Compass Rose | `https://html-classic.itch.zone/html/4335604/bin/index.html` | rose dei venti |
| The Haunting of… | `https://html-classic.itch.zone/html/20136404/bin/index.html` | casa infestata |
| Lighthouses | `https://html-classic.itch.zone/html/18955150/bin/index.html` | fari |
| Constellations | `https://html-classic.itch.zone/html/6922612/bin/index.html` | costellazioni |

Procgen Mansion, Castle in the Mist e Toy Town sono 3D: cattura possibile ma meno utile.

## 4. Tradurre una descrizione in parametri

| Nella descrizione | Parametro |
|---|---|
| "piccolo villaggio", "borgo di poche famiglie" | villaggio `pop` 80–200 (+ `sparse` se sparso) |
| "fiume", "attraversato da un fiume" | villaggio/urban `river`; città `river=1` |
| "due fiumi che si incontrano" | `confluence` |
| "sulla costa", "porto", "mare a nord" | villaggio `coast`; città `coast=1&sea=0.5` |
| "palizzata", "staccionata di pali" | villaggio `palisade` |
| "mura" | città `walls=1`; urban `wall` |
| "isolato", "fuori dalle strade" | `isolated` |
| "sulla strada maestra", "incrocio" | `highway`, `crossroads` |
| "tra i boschi" | villaggio `grove`; cave `glade=1` per una radura |
| "castello in città" | città `citadel=1` o `urban_castle=1` |
| "cripta", "tomba" | dungeon `tomb`; "tempio" → `temple`; "allagato" → `flooded` |
| "grotta con un solo ingresso" | cave `entrance`; "covo sigillato" → `sealed` |
| "casa a tre piani con cantina" | dwellings `floors=3&tags=basement` |

Tutto ciò che non ha un parametro (direzione del fiume, ponte al centro, edificio a nord della piazza, case su entrambe le sponde…) va in una **lista di controllo** da verificare guardando i candidati.

## 5. Insidie note

- L'indirizzo riscritto dall'app non riproduce la mappa: usa sempre i parametri originali (vedi §1).
- Alcuni tag vengono aggiunti dall'app (es. `isolated` se non c'è una strada principale): è normale.
- Con riquadri molto stretti o larghi cambia l'inquadratura: usa riquadri quadrati per villaggi e grotte.
- I generatori su itch non hanno parametri e il loro contenuto non si può vincolare: solo scelta tra candidati.
- Non ruotare l'immagine finale per sistemare l'orientamento se contiene testo o bussola; rigenera. Ruotala solo se l'utente lo accetta e la mappa non ha scritte orientate.
