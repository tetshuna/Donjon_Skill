# API JSON di donjon.bin.sh

Le pagine di donjon, quando premi *Generate*, chiedono i risultati al server con una semplice richiesta GET. Puoi fare la stessa richiesta con **qualunque strumento capace di leggere un URL**: lo strumento web/fetch dell'assistente, `curl`, `python3 scripts/donjon.py`, un browser. Niente JavaScript, niente browser.

Endpoint e parametri verificati a dicembre 2026. Se uno smette di funzionare, apri la pagina del generatore in un browser e guarda quale richiesta `rpc` fa al click su *Generate*.

## Regole generali

- Base: `https://donjon.bin.sh`. Codifica i parametri nell'URL (spazi → `+` o `%20`).
- Risposta: JSON. Di solito un **array di stringhe** (una per risultato); alcuni generatori restituiscono un **oggetto** con campi (PNG con statistiche, incontri, dungeon a 5 stanze, casi).
- Alcune stringhe contengono un po' di HTML (`<p><i>descrizione</i></p>` negli oggetti magici, `<div>` nella descrizione delle città): togli i tag prima di presentarle.
- `n` = quanti risultati (di solito 10; tienilo ≤ 20). Il sito è gratuito e di una sola persona: niente raffiche di richieste.
- Parametro vuoto (`race=`) = casuale. I valori ammessi sono gli stessi `value` delle opzioni elencate in `controlli.md` (es. `race=Elf`, `culture=Italian`, `order=Martial`, `environment=Forest`).
- Ogni chiamata è una tirata nuova: per altre opzioni basta ripetere la richiesta.

## 1. Nomi

`GET /name/rpc-name.fcgi?type=<TIPO>&n=10&as_json=1` → array di nomi.

`<TIPO>` è il valore dell'opzione finale nei generatori di nomi (sezioni `/fantasy/name/`, `/scifi/name/`, `/weird/name/`, `/alien/name/`, `/blade_runner/name/`, `/avatar/name/` di `controlli.md`). Esempi verificati: `Human Male`, `Elvish Female`, `Dwarvish Town`, `Drow Male`, `Orcish Town`, `Celestial`, `Fiendish`, `Italian Male`, `Italian Town`, `Japanese Castle`, `Norse Female`, `Party` (gruppi di avventurieri), `Ship`, `Deity`, `Festival`, `Blasphemy`, `War`, `Tome`, `Weapon`, `Kingdom`, `Stronghold`, `Dungeon`, `Geography`, `Planar Location`, `City`, `Ward`, `Street`, `Inn`, `Klingon Male`, `Netrunner`, `MegaCorp`, `Spaceship`, `Eldritch`, `Mythos Tome`, `Alien RPG Male`, `BR Bar`, `Air Nomad Male`.

## 2. Random Generator per sistema

`GET <endpoint>?type=<TIPO>&<parametri>&n=10`

| Sistema | Endpoint |
|---|---|
| Fantasy neutro | `/fantasy/random/rpc-fantasy.fcgi` |
| D&D 5e | `/5e/random/rpc-5e.fcgi` |
| D&D 2024 (5.5) | `/5e5/random/rpc-5e5.fcgi` |
| Pathfinder 1e | `/pathfinder/random/rpc.cgi` |
| d20 / 3.5 | `/d20/random/rpc.cgi` |
| AD&D | `/adnd/random/rpc.cgi` |
| D&D 4e | `/4e/random/rpc.cgi` |
| Microlite20 | `/m20/random/rpc.cgi` |
| Avatar Legends | `/avatar/random/rpc.cgi` |
| Weird / Call of Cthulhu | `/weird/random/rpc.cgi` |
| Sci-fi | `/scifi/random/rpc.cgi` |
| Alien RPG | `/alien/random/rpc.cgi` |
| Blade Runner | `/blade_runner/random/rpc.cgi` |

### Fantasy neutro (`rpc-fantasy.fcgi`)
| type | parametri |
|---|---|
| `Quest`, `Rumor`, `Legendary Weapon`, `Ancient Tome`, `Purse` (tasche), `World`, `Coat of Arms`, `Dungeon Graffiti`, `Omen`, `Prophecy`, `Secret Door Detail`, `Dungeon Name`, `Town Name` | — |
| `Location` | `loc_type` = (vuoto)/Dungeon/Town/Wilderness/World |
| `Encounter` | `enc_type` = Dungeon/Road/Sea/Town/Wilderness |
| `NPC` | `race` (Human/Dwarf/Elf/Halfling), `gender`, `order` (Adventurer, Common, Arcane, Divine, Martial, Scoundrel, Wild), `culture` |
| `Art Object` | `quality` (Crafted, Ornamental, Fancy, Exceptional, Fine, Superior), `group` (Bone, Ceramic, Cloth, Jewelry, Leather, Metal, Stone, Wood) |
| `Giant Bag` | `giant_type` (Hill Giant … Storm Giant) |
| `Castle` | `size` (Tower/Keep/Castle), `race`, `culture` |
| `Town`, `Traction City` | `size` (Thorp … Metropolis), `race`, `culture` |
| `Ship` | `class` (Explorer's Ship, Merchant Ship, Noble's Yacht, Pirate Ship, Warship), `race`, `culture` |
| `Treasure Map Marker`, `Treasure Map X` | — (segnaposti e indizi per mappe del tesoro) |

### D&D 5e (`rpc-5e.fcgi`) e 2024 (`rpc-5e5.fcgi`)
| type | parametri |
|---|---|
| `Encounter` | `n_pc` (1–13), `level` (1–20), `difficulty` (5e: any/easy/medium/hard/deadly · 2024: any/low/moderate/high), `environment` (Arctic, Coastal, Desert, Forest, Grassland, Hill, Jungle, Mountain, Swamp, Underdark, Underwater, Urban, Celestial, Abyssal, Infernal, Air Elemental, Earth Elemental, Fire Elemental, Water Elemental), `loot` (vuoto / Individual Treasure / Treasure Hoard) |
| `Room Trap` | `level` (1–20), `danger` (5e: Setback/Dangerous/Deadly · 2024: Nuisance/Deadly; vuoto = qualsiasi) |
| `Individual Treasure`, `Individual Treasure with Items`, `Treasure Hoard`, `Treasure Hoard with Salvage` | `cr` (0, 1/8, 1/4, 1/2, 1 … 20) |
| `NPC` | `race` (5e: Human, Dwarf, Elf, Halfling, Dragonborn, Gnome, Half-elf, Half-orc, Tiefling · 2024: Aasimar, Dragonborn, Dwarf, Elf, Gnome, Goliath, Halfling, Human, Orc, Tiefling), `gender`, `order`, `culture` |
| `Trinket` | — |
| `Art Object` | `quality` (Crafted=25 gp, Fancy=250, Exceptional=750, Fine=2500, Superior=7500), `group` |
| `Magic Item` | 5e: `rarity` (Common … Legendary), `item_type` (Magic Armor, Magic Potion, Magic Ring, Magic Rod, Magic Scroll, Magic Staff, Magic Wand, Magic Weapon, Wondrous Item) · 2024: `rarity`, `level`, `theme` (Arcana, Armaments, Implements, Relics) |
| `Wild Magic Surge` | `level` (1–9, livello dello slot) |
| `5e Tome Desc` | — (aspetto di un libro degli incantesimi; l'elenco degli incantesimi richiede la pagina) |
| solo 5e: `Cypher`, `Weird Magic Item`, `Arcane Tome` (`rank` Mundane/Minor/Medium/Major), `Traction City` (`size`, `race`, `culture`), `Business Event` (`days`, `debts`), `Carousing Event` (`level`) | |
| solo 2024: `Bastion Event` | — |

### Pathfinder 1e, d20, AD&D, 4e, Microlite20 (`rpc.cgi`)
| Cosa | type e parametri |
|---|---|
| Trappole | PF e d20: `CR <1–20> Room Trap` · AD&D: `Level <I–XX> Room Trap` (numeri romani) · 4e: `Level <1–30> Trap` · M20: `Level <1–10> Room Trap` |
| PNG | `NPC` con `race`, `gender`, `order`, `culture` (razze e classi del sistema, vedi `controlli.md`) |
| Tasche | `Purse` |
| Oggetti magici | PF: `Magic Item` + `rank` (Lesser Minor … Greater Major) + `item_type` · d20: `Magic Item` + `rank` (Minor/Medium/Major) + `item_type` · AD&D: `Magic Item` (o il tipo specifico, es. `Magic Sword`) · 4e: `Magic Item` + `level` (`Level 5`) + `item_type` |
| Solo d20 | `Psionic Item` (+ `rank`, `item_type`), `Arcane Tome` (+ `rank`) |
| Solo AD&D | `TPK` |
| Solo 4e | `Level <n> Disease` |

### Altri generi (`rpc.cgi`)
- **Weird / CoC**: `Grim Fate`, `Weird Location`, `CoC Location` (`setting`: Arkham, New England, North America II, London, British Isles II, Europe, Earth, Alien World), `CoC NPC` (`era` Gaslight/Jazz/Modern, `gender`, `class`), `CoC Creature` (`myc_type`), `CoC Device` (`race`), `CoC Tome` (`subject`, `tome_type`), `CoC Song` (`era`).
- **Sci-fi**: `Cyberpunk Job`, `Cyberpunk NPC` (`gender`, `class`, `culture`), `Corporate World Problem`, `Mecha` (`size`, `class`), `Space Job`, `Space Encounter`, `Space NPC` (`npc_type`, `gender`, `class`), `Spaceship`, `Temporal Adventure` (n=1), `Gamma World NPC`, `Ancient Junk`, `Can of Food`, `Scavenged Drug`.
- **Alien RPG**: `Cargo Run`, `Military Mission`, `Expedition` (`job_diff`: Routine/Easy/Normal/Difficult), `Star System Encounter` (`region`, `domain`), `Surface Encounter` (`world` Colonized/Uninhabited, `domain`), `Colony Encounter` (`colony_size` Start-Up/Young/Established, `domain`), `Alien Artifact`. `domain`: vuoto, 3WE, UA, UPP, ICSC.
- **Blade Runner**: `Signature Item`, `Animoid Shop`, `Food Stall`, `Street Shop`, `Vending Machine`, `Weather`, `Screen`, `Passing By`, `Urban Decay`.
- **Avatar Legends**: `Animal` (`environment`: Aquatic, Arctic, Desert, Forest, Grassland, Marine, Mountain, Swamp, Urban).

## 3. Generatori composti (più chiamate da unire)

**Locanda** (`/fantasy/inn/`) — tutte su `rpc-fantasy.fcgi`, con `Q` = Poor/Common/Good:
`type=Q Inn Name&n=1`, `Q Inn Location`, `Q Inn Description`, `Q Innkeeper` (n=1 ciascuna), `Q Inn Fare&n=5` (menu), `Inn NPC&n=6&order=Common|Adventurer` (clienti), `Q Inn Rumor&n=7` (dicerie).

**Negozio magico** — sull'endpoint Random del sistema (5e, 2024, PF, d20, AD&D):
`Magic Shop Name&n=1&shop_type=S`, `Magic Shop Location&n=1&town_size=T&shop_type=S`, `Magic Shop Description&n=1&town_size=T&shop_type=S`, `Magic Shopkeeper&n=1&shop_type=S`, `Magic Shop Item&n=20&sort=1&town_size=T&shop_type=S&rarity=R` (`rarity` solo 5e/2024). `S`: Trader, Armorer, Weaponsmith, Alchemist, Scribe, Wandwright. `T`: Thorp … Metropolis.

**Five Room Dungeon** — nome: `rpc-fantasy.fcgi?type=Dungeon Name&n=1`; stanze: `/fantasy/5_room/rpc.cgi?type=5_room&motif=M`, oppure `/5e/5_room/rpc.cgi`, `/5e5/5_room/rpc.cgi`, `/adnd/5_room/rpc.cgi` con anche `level=L`. Risposta: oggetto con le stanze (`entrance`, `puzzle`, `trick`, `conflict`, `reward`…; ignora i campi `tile_*`).

**Descrizione di città** — `/fantasy/town/desc_rpc.cgi?town_name=N&size=S&environment=E&race=&culture=&seed=<numero>&population=<numero>` → HTML con popolazione, governo, luoghi notevoli, PNG. (La mappa vera richiede la pagina nel browser.)

## 4. Endpoint singoli

| Generatore | Richiesta | Risposta |
|---|---|---|
| Squadra RWBY (5e) | `/5e/rwby/rpc.cgi?type=team&motif=&n=4&gender=&race=&order=Adventurer` | oggetto: `team_name`, `npcs` |
| Alien RPG PNG | `/alien/npc/rpc.cgi?domain=&gender=&role=` (`role`: Combat, Corporate, Laborer, Professional) | scheda con attributi, abilità, talento, equipaggiamento |
| Alien RPG incarico | `/alien/job/rpc.cgi?job_type=Cargo Run&job_diff=` | oggetto |
| Alien RPG sistema | `/alien/system/rpc.cgi?domain=ICC` (`domain`: 3WE, UA, UPP, ICSC, ICC, vuoto) | nomi di stella, pianeta, colonia |
| Avatar Legends PNG | `/avatar/npc/rpc.cgi?nation=&gender=&role=` | scheda (principio, spinta, condizioni, tecniche) |
| Blade Runner caso | `/blade_runner/case/rpc.cgi?theme=` | incarico, PNG, luoghi, confronto finale, colpo di scena |
| Blade Runner PNG | `/blade_runner/npc/rpc.cgi?gender=&role=` (`role`: Corporate, Security, Entertainer, Street, Criminal, Scientist, Technician, Other) | scheda |
| Call of Cthulhu PNG | `/weird/coc_npc/rpc.cgi?era=Jazz&gender=&class=` | scheda con caratteristiche, abilità, background, dilemma |
| Mostro M20 | `/m20/monster/rpc.cgi?HD=3&n=10` | array |
| Incontro PF / d20 | `/pathfinder/encounter/rpc.cgi?level=L&plane=&climate=Temperate&terrain=Forest` (e `/d20/encounter/rpc.cgi`) | oggetto con mostri e statistiche complete |
| Incontro 4e | `/4e/encounter/rpc.cgi?level=L&plane=&climate=…&terrain=…` | oggetto con descrizione e tesoro |
| Freight Jobs (SW d20) | `/scifi/swfj/rpc.cgi?type=Freight Job&n=7` | array |
| My Random Campaign | `/fantasy/my_campaign/rpc.cgi?<campo>=<etichetta>&…` (campi: `world_name`, `area_name`, `starting_town`, `local_inn`, `local_npc`, `evil_boss`, `god_of_war`, `everyone_knows`, … vedi `controlli.md`) | oggetto con un valore generato per ogni campo richiesto |

## 5. Pagina con risultato già nell'HTML

**Random Adventure** — `GET /fantasy/adventure/`: la pagina arriva già generata. Nella tabella `#adventure` ogni campo è `<td class="section_title">Campo</td><td><b>Valore</b></td>` seguito dalla spiegazione. Ogni caricamento è una nuova avventura.

## 6. Mappe (immagini)

**Random Dungeon** (generato sul server, in due passi):
1. `GET /<sistema>/dungeon/index.cgi?<parametri>` (per il fantasy neutro: `/fantasy/dungeon/construct.cgi`) → `{"id": …, "auth": …}`.
   Parametri: `name`, `level`, `infest` (5e `dnd_5e`, 2024 `dnd_2024`, PF `pathfinder`, d20 `dnd_3e`, AD&D `adnd`, 4e `dnd_4e`, M20 `microlite20`, fantasy `Basic` o vuoto), `n_pc`, `motif`, **`seed` (obbligatorio: con seed vuoto il server restituisce la pagina HTML)**, `dungeon_size`, `map_cols`, `map_rows` (vuoti), `dungeon_layout`, `peripheral_egress`, `room_layout`, `room_size`, `room_polymorph`, `door_set`, `corridor_layout`, `remove_deadends`, `add_stairs`, `image_size` (vuoto), `map_style`, `grid`. Valori in `controlli.md`.
2. `GET /fantasy/dungeon/status.fcgi?auth=<auth>&id=<id>` finché `done` vale 1 (pochi secondi). Poi i file sono in `/fantasy/dungeon/cache/<id>/`: `map.png` (la mappa) e `dungeon.json` (`details`, `wandering_monsters`, `rooms[].contents`, `corridor_features`, `settings.seed`).
L'`id` dipende dall'ora: non lanciare due dungeon nello stesso secondo.

**Fantasy World** (lento, 30–120 s):
1. `GET /fantasy/world/request.cgi?name=&seed=&rotate=0&map_style=Atlas&map_font=&pct_water=50&pct_ice=10&geography=1&rivers=1&cities=1&hex_grid=1&label_map=1` → `{"id", "auth"}`.
2. `GET /fantasy/world/status.fcgi?id=<id>&auth=<auth>` finché `done` è `"1"` → `image` (PNG 4000×2000, circa 6 MB), `index` (`places.html`: castelli, città e rovine con colonna e riga), `atlas`.

**Fractal World** — `GET https://worldgen.bin.sh/worldgen.cgi?projection=Mercator&height=600&palette=Atlas&seed=<n>&iter=25000&pct_water=50&pct_ice=10&rotate=0` restituisce direttamente l'immagine.

**Città, mappa del tesoro, mappa del Five Room Dungeon** — disegnate nel browser (canvas o tessere): nessun URL per l'immagine. Si ottengono solo dalla pagina, con i pulsanti *Save as PNG* / *Download Map* o con `scripts/donjon_image.js`.

## 7. Cosa richiede un browser

Non hanno un'API utile: le mappe disegnate nella pagina (§6), calendario, meteo, elenco degli incantesimi nello spellbook, i generatori di tesoro di PF/d20/4e/AD&D (pagine `/…/treasure/`), sistemi stellari (sci-fi, SWd6, Traveller), il generatore Markov e i calcolatori. Per questi usa un browser (vedi SKILL.md) oppure dai all'utente il link.
