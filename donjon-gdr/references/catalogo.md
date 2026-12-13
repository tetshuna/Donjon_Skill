# Catalogo dei generatori di donjon.bin.sh

Tutti gli indirizzi partono da `https://donjon.bin.sh`. Il catalogo è organizzato **per bisogno** (cosa ti chiede l'utente), poi c'è un indice **per sistema di gioco**. Come chiamare ogni generatore via URL (endpoint e parametri) è in `api.md`; gli id dei controlli delle pagine, per l'uso nel browser, sono in `controlli.md`.

Legenda sistemi: **Neutro** = fantasy generico, va bene per qualsiasi GdR fantasy (D&D, Pathfinder 2e, Daggerheart, OSR, ecc.) · **5e** = D&D 5e (2014) · **5.5** = D&D 2024 · **PF** = Pathfinder 1e · **d20** = D&D 3.5 · **AD&D** · **4e** · **M20** = Microlite20.

## Indice
1. Nomi
2. PNG (personaggi non giocanti)
3. Missioni, agganci e avventure
4. Insediamenti, locande e negozi
5. Dungeon e mappe
6. Incontri, mostri e trappole
7. Tesori, loot e oggetti
8. Mondo, ambientazione e campagna
9. Dettagli d'atmosfera (embellishment)
10. Fantascienza, horror e altri generi
11. Strumenti e calcolatori (non generatori creativi)
12. Indice per sistema
13. Mappe di watabou

---

## 1. Nomi

| Generatore | URL | Cosa produce | Proponilo quando |
|---|---|---|---|
| Fantasy Name Generator | `/fantasy/name/` | 10 nomi per tipo. **Razze** (umani, nani, elfi, halfling: maschili, femminili, città), **mostruosi** (draconici, drow, orcheschi), **outsider** (celestiali, infernali, modron, elementali), **quasi-storici** di 30 culture reali (es. Italian Male/Female/Town), **ambientazione**: gruppi di avventurieri, navi, divinità, festività, rituali blasfemi, guerre e battaglie, libri e tomi, armi, regni, castelli, dungeon, luoghi selvaggi, luoghi planari, città, quartieri, strade, locande e taverne | "dammi un nome per…", nome di un PNG, di una città, di una locanda, di una spada, di un dio, di un culto, di una gilda/compagnia, di una nave, di una battaglia |
| Markov Name Generator | `/name/markov.html` | Nomi nuovi a partire da una lista di esempi fornita da te (catene di Markov) | l'utente ha una lingua/cultura inventata o una lista di nomi "nello stile di…" da estendere |
| Avatar Legends Name | `/avatar/name/` | Nomi per Nomadi dell'Aria, Regno della Terra, Nazione del Fuoco, Tribù dell'Acqua, Repubblica Unita; nomi di villaggi | campagne Avatar Legends |
| Weird Name | `/weird/name/` | Nomi investigatori anni '20, **nomi impronunciabili** (entità), titoli di tomi dei Miti, nomi arabi/aztechi/cinesi/egizi/sumeri | Call of Cthulhu, horror cosmico, nome di un'entità o di un libro proibito |
| SciFi Name | `/scifi/name/` | Cyberpunk (nomi, handle da netrunner, megacorporazioni, luoghi), Space (nomi terrestri e alieni, motori FTL, navi, luoghi, pianeti, stelle), universi (Serenity, Star Trek, Star Wars, Na'vi, Babylon 5, Pern…) | nomi sci-fi, astronavi, pianeti, corporazioni |
| Alien RPG Name | `/alien/name/` | Nomi maschili/femminili, designazioni ICC, pianeti, stelle | Alien RPG o sci-fi "industriale" |
| Blade Runner Name | `/blade_runner/name/` | Nomi, bar e club, corporazioni | Blade Runner, noir futuristico |

## 2. PNG

| Generatore | URL | Cosa produce | Opzioni utili |
|---|---|---|---|
| Random Generator → NPCs (Neutro) | `/fantasy/random/` `type=npc` | una lista di PNG (circa 10), uno per riga: nome, sesso, razza, mestiere/classe, allineamento, aspetto, abbigliamento, arma, tratto o motivazione (a volte un compagno animale) | `npc-culture` (cultura dei nomi), `npc-gender`, `npc-race` (Human/Dwarf/Elf/Halfling), `npc-order` (Adventurer, Common=popolano, Arcane, Divine, Martial, Scoundrel, Wild) |
| Random Generator → NPCs (5e / 5.5 / PF / d20 / AD&D / 4e / M20) | `/5e/random/`, `/5e5/random/`, `/pathfinder/random/`, `/d20/random/`, `/adnd/random/`, `/4e/random/`, `/m20/random/` | come sopra, con razze e classi del sistema | razze del sistema (5.5: Aasimar, Goliath, Orc…; 4e: Eladrin, Deva, Shifter…) |
| Random Inn → Patrons | `/fantasy/inn/` | i clienti della locanda sono PNG completi | quando servono PNG "di contorno" in un luogo |
| RWBY Team Generator | `/5e/rwby/` | squadra di 3–6 avventurieri con nome di squadra a tema (colore, armatura, bestia, magia…) | gruppo rivale, squadra di avventurieri PNG, party pregenerato |
| Avatar Legends NPC | `/avatar/npc/` | PNG con descrizione, statistiche e ritratto | Avatar Legends |
| CoC NPC | `/weird/coc_npc/` | PNG per Call of Cthulhu (era, sesso, occupazione) | horror investigativo |
| Weird Random → NPCs | `/weird/random/` `type=coc_npc` | PNG Call of Cthulhu con era (1890, 1920, moderno) | |
| SciFi Random → Cyberpunk NPCs / Space NPCs / Gamma World NPCs | `/scifi/random/` | PNG cyberpunk (hacker, fixer, mercenario…), spaziali (pilota, ingegnere, robot, alieno), post-apocalittici | |
| Alien RPG NPC | `/alien/npc/` | scheda completa: attributi, abilità, talento, equipaggiamento | |
| Blade Runner NPC | `/blade_runner/npc/` | PNG per occupazione (corporate, sicurezza, strada, criminale, scienziato…) | |

## 3. Missioni, agganci e avventure

| Generatore | URL | Cosa produce | Proponilo quando |
|---|---|---|---|
| Random Generator → Quests | `/fantasy/random/` `type=Quest` | una lista di missioni pronte da proporre al tavolo | "dammi una missione/quest/incarico", bacheca degli annunci, lavori per il party |
| Random Generator → Rumors | `/fantasy/random/` `type=Rumor` | voci e dicerie | voci da taverna, agganci, informazioni da origliare |
| Random Adventure Generator | `/fantasy/adventure/` | struttura completa di avventura (dal *Dungeon Master's Design Kit* TSR): tema, obiettivo, aggancio, trama, climax, ambientazione generale e due specifiche, cattivo principale e due secondari, alleato, incontri con mostri e personaggi, trappola mortale, inseguimento, presagio/profezia, debolezza segreta, condizione speciale, dilemma morale, falsa pista, tiro mancino | "aiutami a creare un'avventura/one-shot", "mi serve una trama", blocco del master |
| Five Room Dungeon | `/fantasy/5_room/` e versioni 5e/5.5/AD&D | mini-avventura in 5 stanze (ingresso/guardiano, enigma, trucco, scontro, ricompensa) con nome; motivo opzionale (Abandoned, Undead, Giant, Aberrant, Vermin, Aquatic, Desert, Underdark, Arcane, Fire, Cold, Abyssal, Infernal) | one-shot breve, sessione improvvisata, "un dungeon veloce" |
| My Random Campaign | `/fantasy/my_campaign/` | ossatura di campagna (da un PDF di Matt Colville): mondo, regione, città di partenza, locanda, PNG locale, strade, fiumi, foreste, villaggi, città lontana, sovrano, anziani, opinioni delle razze, pantheon (conoscenza, vita, natura, tempeste, inganno, guerra), esperti, mostri di basso/medio livello, boss malvagio, oggetto nefasto, destino nefasto, "tutti sanno / pochi sanno / nessuno sa" | inizio di una nuova campagna, sessione zero, mondo da zero |
| Alien RPG Job / Random → Cargo Runs, Military Missions, Expeditions | `/alien/job/`, `/alien/random/` | incarichi con difficoltà | missioni sci-fi, lavori per l'equipaggio |
| SciFi Random → Cyberpunk Jobs, Space Jobs, Temporal Adventures, Corporate World Problems | `/scifi/random/` | lavori cyberpunk, spaziali, avventure di viaggi nel tempo, problemi da pianeta corporativo | |
| SWd20 Freight Jobs | `/scifi/swfj/` | carichi e trasporti a pagamento (Star Wars d20) in base a dimensione comunità e regione | lavori di contrabbando/trasporto |
| Blade Runner Case | `/blade_runner/case/` | caso investigativo per tema (crimini di replicanti, intrighi corporativi, minacce sotterranee, politica, ONU, tecnologie monitorate) | indagini, casi noir |

## 4. Insediamenti, locande e negozi

| Generatore | URL | Cosa produce | Opzioni |
|---|---|---|---|
| Random Inn Generator | `/fantasy/inn/` | nome, posizione, descrizione, oste, **menu con prezzi**, clienti (PNG), **dicerie** | `type`: Poor/Common/Good Inn · `order`: Townsfolk/Adventurers |
| Random Town Generator | `/fantasy/town/` | **mappa** di città o villaggio (canvas) con nome e quartieri | ambiente, topografia (interno/costa/isola), fiume, mura, dimensione (Thorp → Metropolis), razza, cultura |
| Random Generator → Towns and Cities | `/fantasy/random/` `type=town` | descrizioni testuali di insediamenti | dimensione, razza, cultura |
| Random Generator → Castles | `/fantasy/random/` `type=castle` | castelli, torri, mastii | dimensione, razza, cultura |
| Random Generator → Traction Cities | `/fantasy/random/`, `/5e/random/` | città semoventi (stile *Macchine mortali*) | |
| Random Magic Shop | `/5e/magic/shop.html` (anche 5.5, PF, d20, AD&D) | posizione, descrizione, negoziante, **elenco oggetti con prezzi** | dimensione città · tipo negozio (Trader, Armorer, Weaponsmith, Alchemist, Scribe, Wandwright) · rarità (5e/5.5) |
| Avatar Random → Villages | `/avatar/random/` | villaggi Avatar Legends | |
| Blade Runner Random → Animoid Shop, Food Stalls, Street Shops, Vending Machines | `/blade_runner/random/` | negozi e bancarelle | |
| Medieval Demographics | `/fantasy/demographics/` | popolazione, città, castelli, mestieri di un regno (da S. John Ross) | "quanti fabbri ci sono in…", realismo economico |

## 5. Dungeon e mappe

| Generatore | URL | Cosa produce | Note |
|---|---|---|---|
| Random Dungeon Generator | `/fantasy/dungeon/` (anche 5e, 5.5, PF, d20, AD&D, 4e, M20) | **mappa (PNG, da inviare all'utente)** + legenda delle stanze con mostri, trappole, tesori; download SVG/PDF/JSON | opzioni: livello, numero PG, motivo, dimensione, layout stanze/corridoi, porte, scale, stile mappa, griglia, **seed** (per riprodurlo) |
| Five Room Dungeon | vedi §3 | 5 stanze descritte + mappa | |
| The Endless Oubliette | `https://oubliette.bin.sh/` | dungeon infinito esplorabile con le geomorfe di Dyson | da linkare, non da leggere |
| Treasure Map Generator | `/fantasy/treasure_map/` | **mappa del tesoro** con marcatori, nomi e indizi | 4–6 marcatori, orientamento |
| Random Dungeon Wallpaper | `/fantasy/dungeon/wallpaper.cgi` | immagine decorativa | solo estetica |

## 6. Incontri, mostri e trappole

| Generatore | URL | Cosa produce | Opzioni |
|---|---|---|---|
| Random Generator → Encounters (5e) | `/5e/random/` `type=encounter` | incontri bilanciati per party (numero e livello PG, difficoltà Easy→Deadly, ambiente incl. piani ed elementali, tesoro) | `encounter-n_pc`, `encounter-level`, `encounter-difficulty`, `encounter-environment`, `encounter-loot` |
| Random Generator → Encounters (5.5) | `/5e5/random/` `type=encounter` | come sopra con difficoltà Low/Moderate/High | |
| Random Generator → Random Encounters (Neutro) | `/fantasy/random/` `type=encounter` | incontri narrativi in dungeon, strada, mare, città, terre selvagge | `encounter-enc_type` |
| Random Encounter (PF / d20 / 4e) | `/pathfinder/encounter/`, `/d20/encounter/`, `/4e/encounter/` | incontri con EL/XP per livello, piano, clima, terreno | |
| Random Generator → Traps | `/5e/random/`, `/5e5/random/`, `/pathfinder/random/`, `/d20/random/`, `/adnd/random/`, `/4e/random/`, `/m20/random/` | trappole con livello/CR e pericolosità | `trap-level` / `trap-cr`, `trap-danger` |
| AD&D Random → TPK | `/adnd/random/` `type=TPK` | trappole/situazioni ultra-letali | |
| 4e Random → Diseases | `/4e/random/` `type=disease` | malattie con livello | |
| M20 Random Monster | `/m20/monster/` | mostro casuale con statistiche Microlite20 per Dadi Vita | mostro inedito, creatura strana |
| Weird Random → Mythos Creatures | `/weird/random/` `type=coc_creature` | creature dei Miti (Deep One, Mi-go, Ghoul…) | |
| Alien Random → Star System / Surface / Colony Encounters | `/alien/random/` | incontri spaziali, planetari, nelle colonie | regione, dominio, tipo mondo |
| SciFi Random → Random Encounters, Mecha | `/scifi/random/` | incontri spaziali, mech (leggeri→pesanti, ruolo) | |
| Avatar Random → Animals | `/avatar/random/` `type=animal` | animali ibridi (stile "orso-ornitorinco") per ambiente | |

## 7. Tesori, loot e oggetti

| Generatore | URL | Cosa produce | Opzioni |
|---|---|---|---|
| Random Generator → Treasure (5e) | `/5e/random/` `type=treasure` | tesoro individuale o accumulo per GS (CR 0 → 20+), anche con oggetti/recupero | `treasure-cr`, `treasure-loot_type` |
| Random Generator → Treasure (5.5) | `/5e5/random/` `type=treasure` | come sopra + rarità per livello e tema (Arcana, Armaments, Implements, Relics) | |
| Random Treasure (PF / d20 / 4e / AD&D) | `/pathfinder/treasure/`, `/d20/treasure/`, `/4e/treasure/`, `/adnd/treasure/` | tesori per livello, tipo di creatura (PF), tipo di tesoro (AD&D A–Z) | |
| Pickpocket Loot (Purse) | `/fantasy/random/` e quasi tutti i *Random* | il contenuto delle tasche di un PNG | "cosa ha in tasca?", borseggio |
| Giant's Bag | `/fantasy/random/` `type=giant_bag` | il contenuto del sacco di un gigante (collina → tempesta) | |
| Trinkets | `/5e/random/`, `/5e5/random/` `type=Trinket` | ninnoli curiosi | dettaglio di colore, background |
| Art Objects | `/fantasy/random/`, `/5e/random/`, `/5e5/random/` | oggetti d'arte con valore e materiale | |
| Magic Items | `/5e/random/` (rarità, tipo), `/5e5/random/` (rarità/livello, tema), PF, d20, AD&D, 4e | oggetti magici del sistema | |
| Legendary Weapons | `/fantasy/random/` `type=Legendary Weapon` | armi leggendarie con storia | "un'arma unica per il boss/il guerriero" |
| Ancient Tomes / Arcane Tomes / Spellbook | `/fantasy/random/`, `/5e/random/`, `/d20/random/`; spellbook in 5e/5.5 | tomi antichi, libri arcani, **libro degli incantesimi** di un mago per livello e scuola | |
| Cyphers, Weird Magic Item | `/5e/random/` | oggetti monouso strani (stile Numenera), oggetti magici bizzarri | |
| Psionic Items | `/d20/random/` | oggetti psionici 3.5 | |
| Gamma World: Ancient Junk, Can of Food, Scavenged Drug | `/scifi/random/` | rottami, cibo, droghe post-apocalittiche | |
| Alien Artifacts / Alien Technology | `/alien/random/`, `/weird/random/` `type=coc_device` | artefatti alieni | |
| Eldritch Tomes, Sorcerous Songs | `/weird/random/` | tomi proibiti e canti stregoneschi (CoC) | |
| Blade Runner → Signature Items | `/blade_runner/random/` | oggetti personali iconici | |

## 8. Mondo, ambientazione e campagna

| Generatore | URL | Cosa produce |
|---|---|---|
| Fantasy World Generator | `/fantasy/world/` | mappa del mondo a esagoni con montagne, foreste, fiumi, città (stile Atlas/Antique, font runici) |
| Fractal World Generator | `/world/` | mappa planetaria frattale (varie proiezioni, palette) |
| Random Generator → Worlds and Planes | `/fantasy/random/` `type=World` | descrizioni di mondi e piani di esistenza |
| Fantasy Calendar Generator | `/fantasy/calendar/` | calendario con mesi, settimane, lune ed eventi celesti; salvabile |
| Random Weather | `/weather/`, `/d20/weather/` | meteo per clima e stagione, con eventi soprannaturali opzionali |
| My Random Campaign | `/fantasy/my_campaign/` | vedi §3 |
| SciFi World / Star System / SWd6 System / Traveller System / Alien System | `/scifi/world/`, `/scifi/system/`, `/scifi/swsg/`, `/scifi/tsg/`, `/alien/system/` | pianeti, sistemi stellari, sistemi per Star Wars d6 e Traveller (UWP), sistemi per Alien RPG |
| Random Generator → Ships | `/fantasy/random/` `type=ship` | navi con classe (esplorazione, mercantile, pirata, guerra…) |
| SciFi Random → Spaceships | `/scifi/random/` | astronavi |

## 9. Dettagli d'atmosfera

Tutti in `/fantasy/random/` salvo dove indicato. Ottimi quando l'utente chiede "un dettaglio", "qualcosa di evocativo", "come descrivo…".

- **Random Locations** (`type=location`): luoghi in dungeon, città, terre selvagge, piani.
- **Coats of Arms** (`type=Coat of Arms`): stemmi araldici blasonati.
- **Dungeon Graffiti**: scritte sui muri del dungeon.
- **Omens and Portents** (`type=Omen`), **Prophecies** (`type=Prophecy`): presagi e profezie.
- **Secret Doors** (`type=Secret Door Detail`): meccanismi di porte segrete.
- **Grim Fates**, **Weird Locations** (`/weird/random/`): destini funesti, luoghi inquietanti (anche per città specifiche: Arkham, Londra…).
- **Wild Magic Surges** (`/5e/random/`, `/5e5/random/`): impennate di magia selvaggia.
- **Business Events / Carousing Events** (`/5e/random/`): eventi da tempi morti (gestione attività, bagordi).
- **Bastion Events** (`/5e5/random/`): eventi del Bastione (D&D 2024).
- **Blade Runner → What's the Weather Like, What's on that Screen, What's Passing By, Urban Decay**: atmosfera urbana futuristica.

## 10. Fantascienza, horror e altri generi (riepilogo)

- **Weird Fiction / Call of Cthulhu**: `/weird/name/`, `/weird/random/` (Grim Fates, Weird Locations, NPC, creature, tecnologia aliena, tomi, canti), `/weird/coc_npc/`.
- **Sci-fi generica / Cyberpunk / Mecha / Gamma World / viaggi nel tempo**: `/scifi/name/`, `/scifi/random/`, `/scifi/world/`, `/scifi/system/`.
- **Star Wars**: nomi in `/scifi/name/` (Star Wars), `/scifi/swfj/` (d20), `/scifi/swsg/` (d6).
- **Traveller**: `/scifi/tsg/`.
- **Alien RPG**: `/alien/name/`, `/alien/random/`, `/alien/job/`, `/alien/npc/`, `/alien/system/`.
- **Blade Runner RPG**: `/blade_runner/name/`, `/blade_runner/random/`, `/blade_runner/case/`, `/blade_runner/npc/`.
- **Avatar Legends**: `/avatar/name/`, `/avatar/random/`, `/avatar/npc/`.

## 11. Strumenti e calcolatori

Non sono generatori creativi: proponili solo se l'utente chiede esattamente quella funzione.

- **Initiative Tracker**: `/5e/initiative/`, `/d20/initiative/`.
- **Encounter Size Calculator** (5e): `/5e/calc/enc_size.html` — quanti mostri di un GS per una certa difficoltà.
- **XP Calculator** (d20): `/d20/xp/`.
- **Power Attack Calculator**: `/d20/power/`, `/pathfinder/power/`.
- **Demographics**: `/fantasy/demographics/`, `/d20/demographics/`.
- **Riferimenti 5e / 5.5**: Quick Reference (`/5e/quickref/`, `/5e5/quickref/`), Spell Sheet (`/5e/spells/`, `/5e5/spells/`), Monster List (`/5e/monsters/`, `/5e5/monsters/`), Magic Items (`/5e/magic_items/`, `/5e5/magic_items/`) — elenchi filtrabili, utili per cercare, non per generare.
- **Microlite20** (regolamento PDF): `/m20/Microlite20.pdf`.
- **Code Library** (`/code/`): codice sorgente dei generatori di nomi, random, mondi e dungeon.

## 12. Indice per sistema

| Sistema dell'utente | Usa | Note |
|---|---|---|
| D&D 5e (2014) | `/5e/…` + Neutro | |
| D&D 2024 / 5.5 | `/5e5/…` + Neutro | |
| Pathfinder 1e | `/pathfinder/…` + Neutro | |
| **Pathfinder 2e, Daggerheart, Cosmere RPG, OSR, altri fantasy** | Neutro (`/fantasy/…`) per tutto ciò che è narrativo (nomi, PNG, missioni, locande, città, dungeon, tesori descrittivi); per statistiche usa il generatore 5e o d20 più vicino e **converti tu** i numeri, dicendolo | donjon non ha generatori dedicati |
| D&D 3.5 / d20 | `/d20/…` | |
| AD&D | `/adnd/…` | |
| D&D 4e | `/4e/…` | |
| Microlite20 | `/m20/…` | |
| Call of Cthulhu / horror | `/weird/…` | |
| Sci-fi, cyberpunk, Star Wars, Traveller | `/scifi/…` | |
| Alien RPG | `/alien/…` | |
| Blade Runner RPG | `/blade_runner/…` | |
| Avatar Legends | `/avatar/…` | |
| Sistema non indicato | Neutro | se servono statistiche, chiedi il sistema |

## 13. Mappe di watabou

Mappe illustrate, controllabili con parametri e tag: la scelta migliore quando serve **la mappa di un luogo descritto nell'avventura**. Dettagli in `watabou.md`, procedura in SKILL.md §5.

| Generatore | Produce | Proponilo quando |
|---|---|---|
| Village Generator | villaggi con fiumi, coste, palizzate, campi | "il villaggio di…", un borgo da esplorare |
| Medieval Fantasy City Generator | città con mura, quartieri con nome, porto (direzione del mare impostabile), fiume | "la città di…", una capitale, un porto |
| One Page Dungeon | dungeon d'atmosfera su una pagina, con storia e legenda delle stanze | cripta, tempio, tomba, covo per una sessione |
| Cave/Glade Generator | grotte o radure nel bosco, con acqua e ingressi | tana, caverna, radura di un rituale |
| Perilous Shores | mappa di una regione (esagoni opzionali) | regione, isola, costa, sandbox esagonale |
| Dwellings | pianta di una casa a più piani | casa di un PNG, villa, torre |
| Taverns | pianta di una taverna su più piani | la locanda dove si fermano i PG |
| Urban Places / Neighbourhood | scorcio o quartiere di una città | piazza, mercato, quartiere malfamato |
| Fantasy Manor, Sails, Tiny Pubs, Rune, Sigil, Compass Rose… | maniero, velieri, insegna di un pub, alfabeti runici, sigilli, rose dei venti | nave dei PG, alfabeto di un popolo, simbolo di un culto |
