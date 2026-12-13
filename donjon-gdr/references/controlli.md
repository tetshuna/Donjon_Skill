# Controlli dei generatori donjon (id → opzioni)

Riferimento tecnico per l'uso nel browser (`scripts/donjon_run.js`) e per i valori dei parametri dell'API (`api.md`): per ogni pagina, gli `id` dei controlli da usare come chiavi in `CONFIG.set` e le opzioni disponibili.
Formato opzioni: `valore=Testo visibile` (se uguali, compare una sola parola). Allo script puoi passare il valore **o** il testo visibile.
I controlli senza id si indicano con `#0`, `#1`, ... (ordine dei `<select>` nella pagina).

**[CULTURE]** = Default Culture (valore vuoto) oppure: Ancient World: Babylonian, Celtic, Egyptian, Greek, Roman, Sumerian · Medieval Europe: English, French, German, Italian, Norse, Saxon, Slavic, Spanish · Asia/Far East: Arabic, Chinese, Hebrew, Hindu, Japanese, Mongolian, Persian · Africa: Congolese, Egyptian, Ethiopian, Malian · New World: Algonquin, Aztec, Inkan, Inuit, Navajo, Sioux.

Nei generatori *Random* il controllo `type` sceglie il sotto-generatore; i controlli con prefisso `tipo-` (es. `npc-race`) valgono solo per quel tipo.

Rilevato a dicembre 2026: se un id non viene trovato, lo script lo segnala e restituisce le opzioni reali — fidati della pagina, non di questo file.

## Fantasy Name Generator — `/fantasy/name/`
- `type`: com=Common Names|mon=Monstrous Names|out=Outsider Names|set=Fantasy Setting|aw=Ancient World|me=Medieval Europe|as=Asia and the Far East|af=Africa|nw=New World|al=Avatar Legends
- `com`: Human Male=Human Male Names|Human Female=Human Female Names|Human Town=Human Town Names|Dwarvish Male=Dwarvish Male Names|Dwarvish Female=Dwarvish Female Names|Dwarvish Town=Dwarvish Town Names|Elvish Male=Elvish Male Names|Elvish Female=Elvish Female Names|Elvish Town=Elvish Town Names|Halfling Male=Halfling Male Names|Halfling Female=Halfling Female Names|Halfling Town=Halfling Town Names
- `mon`: Draconic Male=Draconic Male Names|Draconic Female=Draconic Female Names|Drow Male=Drow Male Names|Drow Female=Drow Female Names|Drow Town=Drow Town Names|Orcish Male=Orcish Male Names|Orcish Female=Orcish Female Names|Orcish Town=Orcish Town Names
- `out`: Celestial=Celestial Names|Fiendish=Fiendish Names|Modron=Modron Names|Air Elemental=Air Elemental Names|Earth Elemental=Earth Elemental Names|Fire Elemental=Fire Elemental Names|Water Elemental=Water Elemental Names
- `set`: Party=Adventuring Parties|Ship=Ship Names|Deity=Deities and Demigods|Festival=Festivals and Holy Days|Blasphemy=Blasphemous Rituals|War=Wars and Battles|Tome=Books and Tomes|Weapon=Weapon Names|Kingdom=Kingdom Names|Stronghold=Castle Names|Dungeon=Dungeon Names|Geography=Wilderness Locations|Planar Location=Planar Locations|City=Towns and Cities|Ward=Ward Names|Street=Street Names|Inn=Inns and Taverns
- `aw`: Babylonian Male=Babylonian Male Names|Babylonian Female=Babylonian Female Names|Babylonian Town=Babylonian Town Names|Celtic Male=Celtic Male Names|Celtic Female=Celtic Female Names|Celtic Town=Celtic Town Names|Egyptian Male=Egyptian Male Names|Egyptian Female=Egyptian Female Names|Egyptian Town=Egyptian Town Names|Greek Male=Greek Male Names|Greek Female=Greek Female Names|Greek Town=Greek Town Names|Roman Male=Roman Male Names|Roman Female=Roman Female Names|Roman Town=Roman Town Names|Sumeri
- `me`: English Male=English Male Names|English Female=English Female Names|English Town=English Town Names|French Male=French Male Names|French Female=French Female Names|French Town=French Town Names|German Male=German Male Names|German Female=German Female Names|German Town=German Town Names|Italian Male=Italian Male Names|Italian Female=Italian Female Names|Italian Town=Italian Town Names|Norse Male=Norse Male Names|Norse Female=Norse Female Names|Norse Town=Norse Town Names|Saxon Male=Saxon Male Na
- `as`: Arabic Male=Arabic Male Names|Arabic Female=Arabic Female Names|Arabic Town=Arabic Town Names|Chinese Male=Chinese Male Names|Chinese Female=Chinese Female Names|Chinese Town=Chinese Town Names|Hebrew Male=Hebrew Male Names|Hebrew Female=Hebrew Female Names|Hebrew Town=Hebrew Town Names|Hindu Male=Hindu Male Names|Hindu Female=Hindu Female Names|Hindu Town=Hindu Town Names|Japanese Male=Japanese Male Names|Japanese Female=Japanese Female Names|Japanese Town=Japanese Town Names|Japanese Castle=Ja
- `af`: Congolese Male=Congolese Male Names|Congolese Female=Congolese Female Names|Congolese Town=Congolese Town Names|Egyptian Male=Egyptian Male Names|Egyptian Female=Egyptian Female Names|Egyptian Town=Egyptian Town Names|Ethiopian Male=Ethiopian Male Names|Ethiopian Female=Ethiopian Female Names|Ethiopian Town=Ethiopian Town Names|Malian Male=Malian Male Names|Malian Female=Malian Female Names|Malian Town=Malian Town Names
- `nw`: Algonquin Male=Algonquin Male Names|Algonquin Female=Algonquin Female Names|Algonquin Town=Algonquin Town Names|Aztec Male=Aztec Male Names|Aztec Female=Aztec Female Names|Aztec Town=Aztec Town Names|Inkan Male=Inkan Male Names|Inkan Female=Inkan Female Names|Inkan Town=Inkan Town Names|Inuit Male=Inuit Male Names|Inuit Female=Inuit Female Names|Inuit Town=Inuit Town Names|Navajo Male=Navajo Male Names|Navajo Female=Navajo Female Names|Navajo Town=Navajo Town Names|Sioux Male=Sioux Male Names|Si
- `al`: Air Nomad Male=Air Nomad Male Names|Air Nomad Female=Air Nomad Female Names|Earth Kingdom Male=Earth Kingdom Male Names|Earth Kingdom Female=Earth Kingdom Female Names|Fire Nation Male=Fire Nation Male Names|Fire Nation Female=Fire Nation Female Names|Water Tribe Male=Water Tribe Male Names|Water Tribe Female=Water Tribe Female Names|United Republic Male=United Republic Male Names|United Republic Female=United Republic Female Names|Earth Kingdom Village=Earth Kingdom Village Names|Fire Nation Vi

## Fantasy Random Generator — `/fantasy/random/`
- `type`: Quest=Quests|Rumor=Rumors|location=Random Locations|encounter=Random Encounters|npc=NPCs|art_object=Art Objects|Legendary Weapon=Legendary Weapons|Ancient Tome=Ancient Tomes|Purse=Pickpocket Loot|giant_bag=Giant's Bag|castle=Castles|town=Towns and Cities|traction_city=Traction Cities|ship=Ships|World=Worlds and Planes|Coat of Arms=Coats of Arms|Dungeon Graffiti|Omen=Omens and Portents|Prophecy=Prophecies|Secret Door Detail=Secret Doors
- `location-loc_type`: =Anywhere|Dungeon=in a Dungeon|Town=in Town|Wilderness=in the Wilderness|World=Worlds and Planes
- `encounter-enc_type`: Dungeon=in a Dungeon|Road=on the Road|Sea=at Sea|Town=in Town|Wilderness=in the Wilderness
- `npc-culture`: [CULTURE]
- `npc-gender`: =Any Gender|Male|Female
- `npc-race`: =Any Race|Human|Dwarf|Elf|Halfling
- `npc-order`: =Any Class|Adventurer=Adventurer Class|Common=NPC Class|Arcane=Arcane Class|Divine=Divine Class|Martial=Martial Class|Scoundrel=Scoundrel Class|Wild=Wild Class
- `art_object-quality`: =Any Value|Crafted=10 to 180 gp|Ornamental=100 to 1000 gp|Fancy=200 to 1800 gp|Exceptional=400 to 3000 gp|Fine=1000 to 6000 gp|Superior=2000 to 12000 gp
- `art_object-group`: =Any Material|Bone=Bone/Ivory|Ceramic|Cloth|Jewelry|Leather|Metal|Stone|Wood
- `giant_bag-giant_type`: Hill Giant|Stone Giant|Frost Giant|Fire Giant|Cloud Giant|Storm Giant
- `castle-culture`: [CULTURE]
- `castle-size`: =Any Size|Tower|Keep|Castle
- `castle-race`: =Any Race|Human|Dwarf|Elf|Monstrous
- `ship-culture`: [CULTURE]
- `ship-class`: =Any Type|Explorer's Ship|Merchant Ship|Noble's Yacht|Pirate Ship|Warship
- `ship-race`: =Any Race|Human|Dwarf|Elf|Monstrous
- `town-culture`: [CULTURE]
- `town-size`: =Any Size|Thorp|Hamlet|Village|Small Town|Large Town|Small City|Large City|Metropolis
- `town-race`: =Any Race|Human|Dwarf|Elf|Monstrous
- `traction_city-culture`: [CULTURE]
- `traction_city-size`: =Any Size|Thorp|Hamlet|Village|Small Town|Large Town|Small City|Large City|Metropolis
- `traction_city-race`: =Any Race|Human|Dwarf|Elf|Monstrous

## Random Adventure Generator — `/fantasy/adventure/`
- nessuna opzione: basta premere Generate (o leggere il risultato già presente)

## My Random Campaign — `/fantasy/my_campaign/`
- campi: `world_name(text)`, `area_name(text)`, `starting_town(text)`, `local_inn(text)`, `local_npc(text)`, `main_road(text)`, `local_river(text)`, `local_forest(text)`, `nearby_hills(text)`, `nearby_villages(text)`, `distant_city(text)`, `area_ruler(text)`, `town_elders(text)`, `elf_opinion(text)`, `dwarf_opinion(text)`, `halfling_opinion(text)`, `human_opinion(text)`, `god_of_knowledge(text)`, `god_of_life(text)`, `god_of_nature(text)`, `god_of_storms(text)`, `trickster_god(text)`, `god_of_war(text)`, `arcane_expert(text)`, `religion_expert(text)`, `history_expert(text)`, `geography_expert(text)`, `low-level_monster(text)`, `mid-level_monster(text)`, `evil_boss(text)`, `fell_item(text)`, `fell_fate(text)`, `everyone_knows(text)`, `few_people_know(text)`, `no_one_knows(text)`

## Random Inn and Tavern Generator — `/fantasy/inn/`
- `type`: Poor Inn|Common Inn|Good Inn
- `order`: Common=Townsfolk|Adventurer=Adventurers

## Fantasy Town Generator — `/fantasy/town/`
- `in-environment`: Arctic|Desert|Forest|Grassland|Mountain|Subterranean
- `in-topography`: Inland|Coastal|Island
- `in-size`: Thorp|Hamlet|Village|Small Town|Large Town|Small City|Large City|Metropolis
- `in-race`: =Any Race|Human|Dwarf|Elf
- `in-culture`: [CULTURE]
- campi: `in-name(text)`, `in-river(checkbox)`, `in-walled(checkbox)`, `in-normal(checkbox)`, `in-label_map(checkbox)`

## Five Room Dungeon Generator — `/fantasy/5_room/`
- `input-motif`: =None|Abandoned|Aberrant|Giant|Undead|Vermin|Aquatic|Desert|Underdark|Arcane|Fire|Cold|Abyssal|Infernal
- campi: `input-name(text)`

## Random Dungeon Generator — `/fantasy/dungeon/`
- `input-level`: (riempito dinamicamente)
- `input-infest`: (riempito dinamicamente)
- `input-n_pc`: (riempito dinamicamente)
- `input-motif`: =None|Abandoned|Aberrant|Giant|Undead|Vermin|Aquatic|Desert|Underdark|Arcane|Fire|Cold|Abyssal|Infernal
- `input-dungeon_size`: Fine|Diminutive|Tiny|Small|Medium|Large|Huge|Gargantuan|Colossal|Custom
- `input-dungeon_layout`: (riempito dinamicamente)
- `input-peripheral_egress`: =No|Yes|Many|Tiling
- `input-room_layout`: Sparse|Scattered|Dense|Symmetric
- `input-room_size`: Small|Medium|Large|Huge|Gargantuan|Colossal
- `input-room_polymorph`: =No|Yes|Many
- `input-door_set`: None|Basic|Secure|Standard|Deathtrap
- `input-corridor_layout`: Labyrinth|Errant|Straight
- `input-remove_deadends`: =None|Some|All
- `input-add_stairs`: =No|Yes|Many
- `input-image_size`: (riempito dinamicamente)
- `input-map_style`: Standard|Classic|Crosshatch|GraphPaper|Parchment|Marble|Sandstone|Slate|Aquatic|Infernal|Glacial|Wooden|Asylum|Steampunk|Gamma
- `input-grid`: None|Square|Hex|VertHex
- campi: `input-name(text)`, `input-seed(text)`, `input-map_cols(text)`, `input-map_rows(text)`

## Treasure Map Generator — `/fantasy/treasure_map/`
- `input-markers`: =Random Markers|4=4 markers|5=5 markers|6=6 markers
- `input-layout`: =Random Layout|0=Left to Right|1=Top to Bottom|2=Right to Left|3=Bottom to Top

## Fantasy World Generator — `/fantasy/world/`
- `in-map_style`: Atlas|Antique
- `in-map_font`: =Default|Black Castle|Cloister Black|English Runes|Livingstone|Morris Roman|Angerthas|Tengwar
- `in-geography`: =No|1=Yes
- `in-rivers`: =No|1=Yes|2=Many
- `in-cities`: =No|1=Yes|2=Many
- campi: `in-name(text)`, `in-seed(text)`, `in-pct_water(text)`, `in-pct_ice(text)`, `in-hex_grid(checkbox)`, `in-label_map(checkbox)`

## Fantasy Calenðar Generator — `/fantasy/calendar/`
- `set_cal`: =-
- `layout`: block=Block|vertical=Vertical|text=Text
- campi: `year_len(text)`, `events(checkbox)`, `n_months(text)`, `week_len(text)`, `n_moons(text)`, `json_file(file)`

## Medieval Demographics Calculator — `/fantasy/demographics/`
- `density`: 20=Desolate|40=Low|60=Settled|80=Average|100=High|120=Maximum
- campi: `kingdom(text)`, `area(text)`, `age(text)`

## Markov Name Generator — `/name/markov.html`
- nessuna opzione: basta premere Generate (o leggere il risultato già presente)

## Fractal World Generator — `/world/`
- `in-projection`: Square|Mercator|Transverse Mercator|Icosahedral|Mollweide|Sinusoidal|Spherical|Animated Globe|Polar Orthographic|Polar Stereographic|Polar Gnomonic
- `in-palette`: Olsson|Mogensen|Atlas|Antique|Barren|Martian|Chthonian|Greyscale|Landmask
- campi: `in-seed(text)`, `in-pct_water(text)`, `in-pct_ice(text)`, `in-height(text)`, `in-iter(text)`, `in-rotate(text)`

## Random Weather Generator — `/weather/`
- `input-climate`: cold=Cold|temperate=Temperate|warm=Warm
- `input-season`: spring=Spring|summer=Summer|autumn=Autumn|winter=Winter
- `input-super`: 0=No|5=Rare|20=Uncommon|50=Common

## 5e Random Generator — `/5e/random/`
- `type`: encounter=Encounters|trap=Traps|treasure=Treasure|npc=NPCs|Trinket=Trinkets|art_object=Art Objects|Cypher=Cyphers|magic_item=Magic Items|arcane_tome=Arcane Tomes|spellbook=Spellbook|Weird Magic Item|traction_city=Traction Cities|wild_surge=Wild Magic Surges|business=Business Events|carousing=Carousing Events
- `encounter-n_pc`: 1|2|3|4|5|6|7|8|9|10|11|12|13
- `encounter-level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `encounter-difficulty`: any=Any Difficulty|easy=Easy|medium=Medium|hard=Hard|deadly=Deadly
- `encounter-environment`: Arctic|Coastal|Desert|Forest|Grassland|Hill|Jungle|Mountain|Swamp|Underdark|Underwater|Urban|Celestial=Celestial Plane|Abyssal=Abyssal Plane|Infernal=Infernal Plane|Air Elemental=Elemental Air|Earth Elemental=Elemental Earth|Fire Elemental=Elemental Fire|Water Elemental=Elemental Water
- `encounter-loot`: =No Treasure|Individual Treasure|Treasure Hoard
- `trap-level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `trap-danger`: =Any Danger|Setback|Dangerous|Deadly
- `treasure-cr`: 0=CR 0|1/8=CR 1/8|1/4=CR 1/4|1/2=CR 1/2|1=CR 1|2=CR 2|3=CR 3|4=CR 4|5=CR 5|6=CR 6|7=CR 7|8=CR 8|9=CR 9|10=CR 10|11=CR 11|12=CR 12|13=CR 13|14=CR 14|15=CR 15|16=CR 16|17=CR 17|18=CR 18|19=CR 19|20=CR 20+
- `treasure-loot_type`: Individual Treasure|Individual Treasure with Items|Treasure Hoard|Treasure Hoard with Salvage
- `npc-culture`: [CULTURE]
- `npc-gender`: =Any Gender|Male|Female
- `npc-race`: =Any Race|Human|Dwarf|Elf|Halfling|Dragonborn|Gnome|Half-elf|Half-orc|Tiefling
- `npc-order`: =Any Class|Adventurer=Adventurer Class|Common=NPC Class|Arcane=Arcane Class|Divine=Divine Class|Martial=Martial Class|Scoundrel=Scoundrel Class|Wild=Wild Class
- `art_object-quality`: =Any Value|Crafted=25 gp|Fancy=250 gp|Exceptional=750 gp|Fine=2500 gp|Superior=7500 gp
- `art_object-group`: =Any Material|Bone=Bone/Ivory|Ceramic|Cloth|Jewelry|Leather|Metal|Stone|Wood
- `magic_item-rarity`: =Any Rarity|Common|Uncommon|Rare|Very Rare|Legendary
- `magic_item-item_type`: =Any Type|Magic Armor=Armor|Magic Potion=Potions|Magic Ring=Rings|Magic Rod=Rods|Magic Scroll=Scrolls|Magic Staff=Staffs|Magic Wand=Wands|Magic Weapon=Weapons|Wondrous Item=Wondrous Items
- `arcane_tome-rank`: Mundane=Mundane Tome|Minor=Minor Tome|Medium=Medium Tome|Major=Major Tome
- `spellbook-level`: 1=Level 1 Wizard|2=Level 2|3=Level 3|4=Level 4|5=Level 5|6=Level 6|7=Level 7|8=Level 8|9=Level 9|10=Level 10|11=Level 11|12=Level 12|13=Level 13|14=Level 14|15=Level 15|16=Level 16|17=Level 17|18=Level 18|19=Level 19|20=Level 20
- `spellbook-spec`: =Generalist|Abjuration=Abjurer|Conjuration=Conjurer|Divination=Diviner|Enchantment=Enchanter|Evocation=Evoker|Illusion=Illusionist|Necromancy=Necromancer|Transmutation=Transmuter
- `traction_city-culture`: [CULTURE]
- `traction_city-size`: =Any Size|Thorp|Hamlet|Village|Small Town|Large Town|Small City|Large City|Metropolis
- `traction_city-race`: =Any Race|Human|Dwarf|Elf|Halfling|Dragonborn|Gnome|Half-elf|Half-orc|Tiefling|Monstrous
- `wild_surge-level`: 1=1st Level Trigger|2=2nd Level|3=3rd Level|4=4th Level|5=5th Level|6=6th Level|7=7th Level|8=8th Level|9=9th Level
- `business-days`: 1=1 day|2=2 days|3=3 days|4=4 days|5=5 days|6=6 days|7=7 days|8=8 days|9=9 days|10=10 days|11=11 day|12=12 days|13=13 days|14=14 days|15=15 days|16=16 days|17=17 days|18=18 days|19=19 days|20=20 days|21=21 day|22=22 days|23=23 days|24=24 days|25=25 days|26=26 days|27=27 days|28=28 days|29=29 days|30=30 days
- `business-debts`: 0=No unpaid debts|1=1 unpaid debt|2=2 unpaid debts|3=3 unpaid debts|4=4 unpaid debts|5=5 unpaid debts|6=6 unpaid debts|7=7 unpaid debts|8=8 unpaid debts|9=9 unpaid debts|10=10 unpaid debts
- `carousing-level`: 1=Level 1 PC|2=Level 2|3=Level 3|4=Level 4|5=Level 5|6=Level 6|7=Level 7|8=Level 8|9=Level 9|10=Level 10|11=Level 11|12=Level 12|13=Level 13|14=Level 14|15=Level 15|16=Level 16|17=Level 17|18=Level 18|19=Level 19|20=Level 20

## 5e Five Room Dungeon Generator — `/5e/5_room/`
- `input-level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `input-motif`: =None|Abandoned|Aberrant|Giant|Undead|Vermin|Aquatic|Desert|Underdark|Arcane|Fire|Cold|Abyssal|Infernal
- campi: `input-name(text)`

## 5e Random Dungeon Generator — `/5e/dungeon/`
- stessi controlli di /fantasy/dungeon/

## 5e Random Magic Shop Generator — `/5e/magic/shop.html`
- `town_size`: Thorp|Hamlet|Village|Small Town|Large Town|Small City|Large City|Metropolis
- `shop_type`: Trader|Armorer|Weaponsmith|Alchemist|Scribe|Wandwright
- `rarity`: =by Location|Common|Uncommon|Rare|Very Rare|Legendary

## RWBY Team Generator — `/5e/rwby/`
- `motif`: =Any Motif|Color|Armor|Beast|Magic|Treasure|Weapon
- `n`: =Any Size|3|4|5|6
- `gender`: =Any Gender|Male|Female
- `race`: =Any Race|Human|Dwarf|Elf|Halfling|Dragonborn|Gnome|Half-elf|Half-orc|Tiefling
- `order`: Adventurer=Any Class|Arcane=Arcane Class|Divine=Divine Class|Martial=Martial Class|Scoundrel=Scoundrel Class|Wild=Wild Class

## 5e Encounter Size Calculator — `/5e/calc/enc_size.html`
- `difficulty`: any=any difficulty|easy=an easy|medium=a medium|hard=a hard|deadly=a deadly
- `n_pc`: 1|2|3|4|5|6|7|8|9|10|11|12|13
- `level`: any=any level|1=1st level|2=2nd level|3=3rd level|4=4th level|5=5th level|6=6th level|7=7th level|8=8th level|9=9th level|10=10th level|11=11th level|12=12th level|13=13th level|14=14th level|15=15th level|16=16th level|17=17th level|18=18th level|19=19th level|20=20th level

## 5e Spell Sheet — `/5e/spells/`
- `class`: |Bard|Cleric|Druid|Paladin|Ranger|Sorcerer|Warlock|Wizard
- `level`: |Cantrip|1st|2nd|3rd|4th|5th|6th|7th|8th|9th
- `school`: |Abjuration|Conjuration|Divination|Enchantment|Evocation|Illusion|Necromancy|Transmutation
- `ritual`: |no|yes
- `casting_time`: |1 action|1 bonus action|1 reaction|other
- `components`: |no verbal|no somatic|no material|no cost
- `concentration`: |no|yes
- `source`: |phb=PHB|ee=EE|scag=SCAG|tce=TCE|xge=XGE

## 5e Monster List — `/5e/monsters/`
- `size`: |Tiny|Small|Medium|Large|Huge|Gargantuan
- `type`: |Aberration|Beast|Celestial|Construct|Dragon|Elemental|Fey|Fiend|Giant|Humanoid|Monstrosity|Ooze|Plant|Undead
- `tags`: |demon|devil|goblinoid|shapechanger|titan|yugoloth
- `alignment`: |Unaligned|LG|NG|CG|LN|N|CN|LE|NE|CE
- `challenge`: |0|1/8|1/4|1/2|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30
- `environment`: |Arctic|Coastal|Desert|Forest|Grassland|Hill|Jungle|Mountain|Swamp|Underdark|Underwater|Urban
- `source`: |mm=MM|vgm=VGM|mtf=MTF|motm=MotM

## 5e Magic Items — `/5e/magic_items/`
- `type`: |Armor|Potion|Ring|Rod|Scroll|Staff|Wand|Weapon|Wondrous Item
- `rarity`: |Common|Uncommon|Rare|Very Rare|Legendary
- `attunement`: |no|yes
- `source`: |dmg=DMG|tce=TCE|xge=XGE

## Initiative Tracker — `/5e/initiative/`
- campi: `dice(text)`, `result(text)`

## D&D 5e quick reference — `/5e/quickref/`
- nessuna opzione: basta premere Generate (o leggere il risultato già presente)

## 5.5 Random Generator — `/5e5/random/`
- `type`: encounter=Encounters|trap=Traps|treasure=Treasure|npc=NPCs|Trinket=Trinkets|art_object=Art Objects|magic_item=Magic Items|spellbook=Spellbook|wild_surge=Wild Magic Surges|Bastion Event=Bastion Events
- `encounter-n_pc`: 1|2|3|4|5|6|7|8|9|10|11|12|13
- `encounter-level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `encounter-difficulty`: any=Any Difficulty|low=Low|moderate=Moderate|high=High
- `encounter-environment`: Arctic|Coastal|Desert|Forest|Grassland|Hill|Jungle|Mountain|Swamp|Underdark|Underwater|Urban|Celestial=Celestial Plane|Abyssal=Abyssal Plane|Infernal=Infernal Plane|Air Elemental=Elemental Air|Earth Elemental=Elemental Earth|Fire Elemental=Elemental Fire|Water Elemental=Elemental Water
- `encounter-loot`: =No Treasure|Individual Treasure|Treasure Hoard
- `trap-level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `trap-danger`: =Any Danger|Nuisance|Deadly
- `treasure-cr`: 0=CR 0|1/8=CR 1/8|1/4=CR 1/4|1/2=CR 1/2|1=CR 1|2=CR 2|3=CR 3|4=CR 4|5=CR 5|6=CR 6|7=CR 7|8=CR 8|9=CR 9|10=CR 10|11=CR 11|12=CR 12|13=CR 13|14=CR 14|15=CR 15|16=CR 16|17=CR 17|18=CR 18|19=CR 19|20=CR 20+
- `treasure-loot_type`: Individual Treasure|Individual Treasure with Items|Treasure Hoard|Treasure Hoard with Salvage
- `treasure-rarity`: =by Level|Common|Uncommon|Rare|Very Rare|Legendary
- `treasure-level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `treasure-theme`: =Any Theme|Arcana|Armaments|Implements|Relics
- `npc-culture`: [CULTURE]
- `npc-gender`: =Any Gender|Male|Female
- `npc-race`: =Any Species|Aasimar|Dragonborn|Dwarf|Elf|Gnome|Goliath|Halfling|Human|Orc|Tiefling
- `npc-order`: =Any Class|Adventurer=Adventurer Class|Common=NPC Class|Arcane=Arcane Class|Divine=Divine Class|Martial=Martial Class|Scoundrel=Scoundrel Class|Wild=Wild Class
- `art_object-quality`: =Any Value|Crafted=25 gp|Fancy=250 gp|Exceptional=750 gp|Fine=2500 gp|Superior=7500 gp
- `art_object-group`: =Any Material|Bone=Bone/Ivory|Ceramic|Cloth|Jewelry|Leather|Metal|Stone|Wood
- `magic_item-rarity`: =by Level|Common|Uncommon|Rare|Very Rare|Legendary
- `magic_item-level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `magic_item-theme`: =Any Theme|Arcana|Armaments|Implements|Relics
- `spellbook-level`: 1=Level 1 Wizard|2=Level 2|3=Level 3|4=Level 4|5=Level 5|6=Level 6|7=Level 7|8=Level 8|9=Level 9|10=Level 10|11=Level 11|12=Level 12|13=Level 13|14=Level 14|15=Level 15|16=Level 16|17=Level 17|18=Level 18|19=Level 19|20=Level 20
- `spellbook-spec`: =Generalist|Abjuration=Abjurer|Conjuration=Conjurer|Divination=Diviner|Enchantment=Enchanter|Evocation=Evoker|Illusion=Illusionist|Necromancy=Necromancer|Transmutation=Transmuter
- `wild_surge-level`: 1=1st Level Trigger|2=2nd Level|3=3rd Level|4=4th Level|5=5th Level|6=6th Level|7=7th Level|8=8th Level|9=9th Level

## 5e5 Five Room Dungeon Generator — `/5e5/5_room/`
- stessi controlli di /5e/5_room/

## 5.5 Random Dungeon Generator — `/5e5/dungeon/`
- stessi controlli di /fantasy/dungeon/

## 5.5 Random Magic Shop Generator — `/5e5/magic/shop.html`
- stessi controlli di /5e/magic/shop.html

## Pathfinder Random Generator — `/pathfinder/random/`
- `type`: trap=Traps|npc=NPCs|Purse=Pickpocket Loot|magic_item=Magic Items
- `trap-cr`: CR 1|CR 2|CR 3|CR 4|CR 5|CR 6|CR 7|CR 8|CR 9|CR 10|CR 11|CR 12|CR 13|CR 14|CR 15|CR 16|CR 17|CR 18|CR 19|CR 20
- `npc-culture`: [CULTURE]
- `npc-gender`: =Any Gender|Male|Female
- `npc-race`: =Any Race|Human|Dwarf|Elf|Gnome|Half-elf|Half-orc|Halfling
- `npc-order`: =Any Class|Adventurer=Adventurer Class|Common=NPC Class|Arcane=Arcane Class|Divine=Divine Class|Martial=Martial Class|Scoundrel=Scoundrel Class|Wild=Wild Class
- `magic_item-rank`: Lesser Minor|Greater Minor|Lesser Medium|Greater Medium|Lesser Major|Greater Major
- `magic_item-item_type`: Magic Item=Any Type|Armor|Potion=Potions|Ring=Rings|Rod=Rods|Scroll=Scrolls|Staff=Staffs|Wand=Wands|Weapon=Weapons|Wondrous Item=Wondrous Items

## Pathfinder Random Encounter Generator — `/pathfinder/encounter/`
- `level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `plane`: =Prime World|Abyssal Plane|Infernal Plane
- `climate`: Cold|Temperate|Warm
- `terrain`: Aquatic|Desert|Forest|Hill|Marsh|Mountain|Plain|Underground
- `n_pc`: 1|2|3|4|5|6|7|8|9|10
- campi: `actual_el(text)`, `total_xp(text)`, `xp_per_pc(text)`

## Pathfinder Random Treasure Generator — `/pathfinder/treasure/`
- `in-level_1`: |1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `in-type_1`: Aberration|Animal|Construct|Construct (guardian)|Dragon|Fey|Humanoid|Magical Beast|Monstrous Humanoid|Ooze|Outsider|Plant|Undead|Undead (intelligent)|Vermin
- `in-treasure_1`: incidental|standard|double|triple
- `in-rate`: Slow|Medium|Fast
- `in-salvage`: none|10%|20%|30%|40%|50%|60%|70%|80%|90%|100%
- campi: `in-n_1(text)`, `in-pocket(checkbox)`, `in-glob(checkbox)`

## Pathfinder Random Magic Shop Generator — `/pathfinder/magic/shop.html`
- `town_size`: Thorp|Hamlet|Village|Small Town|Large Town|Small City|Large City|Metropolis
- `shop_type`: Trader|Armorer|Weaponsmith|Alchemist|Scribe|Wandwright

## Pathfinder Random Dungeon Generator — `/pathfinder/dungeon/`
- stessi controlli di /fantasy/dungeon/

## Power Attack Calculator — `/pathfinder/power/`
- `bab`: 0=+0|1=+1|2=+2|3=+3|4=+4|5=+5|6=+6|7=+7|8=+8|9=+9|10=+10|11=+11|12=+12|13=+13|14=+14|15=+15|16=+16|17=+17|18=+18|19=+19|20=+20
- `att`: -20|-19|-18|-17|-16|-15|-14|-13|-12|-11|-10|-9|-8|-7|-6|-5|-4|-3|-2|-1|0=+0|1=+1|2=+2|3=+3|4=+4|5=+5|6=+6|7=+7|8=+8|9=+9|10=+10|11=+11|12=+12|13=+13|14=+14|15=+15|16=+16|17=+17|18=+18|19=+19|20=+20|21=+21|22=+22|23=+23|24=+24|25=+25|26=+26|27=+27|28=+28|29=+29|30=+30|31=+31|32=+32|33=+33|34=+34|35=+35|36=+36|37=+37|38=+38|39=+39|40=+40
- `act`: single=Single attack|full=Full attack
- `threat`: 20|19=19-20|18=18-20|17=17-20|16=16-20|15=15-20|14=14-20|13=13-20|12=12-20|11=11-20
- `crit`: 2=x2|3=x3|4=x4|5=x5
- campi: `ext(text)`, `dmg_dice(text)`, `dmg_avg(text)`, `add_dice(text)`, `add_avg(text)`, `ohw(checkbox)`, `thw(checkbox)`, `ac(text)`, `nocr(checkbox)`

## d20 Random Generator — `/d20/random/`
- `type`: trap=Traps|npc=NPCs|Purse=Pickpocket Loot|magic_item=Magic Items|psionic_item=Psionic Items|arcane_tome=Arcane Tomes
- `trap-cr`: CR 1|CR 2|CR 3|CR 4|CR 5|CR 6|CR 7|CR 8|CR 9|CR 10|CR 11|CR 12|CR 13|CR 14|CR 15|CR 16|CR 17|CR 18|CR 19|CR 20
- `npc-culture`: [CULTURE]
- `npc-gender`: =Any Gender|Male|Female
- `npc-race`: =Any Race|Human|Dwarf|Elf|Gnome|Half-elf|Half-orc|Halfling
- `npc-order`: =Any Class|Adventurer=Adventurer Class|Common=NPC Class|Arcane=Arcane Class|Divine=Divine Class|Martial=Martial Class|Scoundrel=Scoundrel Class|Wild=Wild Class|Psionic=Psionic Class
- `magic_item-rank`: Minor|Medium|Major
- `magic_item-item_type`: Magic Item=Any Type|Magic Armor=Armor|Potion=Potions|Ring=Rings|Rod=Rods|Scroll=Scrolls|Staff=Staffs|Wand=Wands|Magic Weapon=Weapons|Wondrous Item=Wondrous Items
- `psionic_item-rank`: Minor|Medium|Major
- `psionic_item-item_type`: Psionic Item=Any Type|Psionic Armor=Armor|Cognizance Crystal=Cognizance Crystals|Dorje=Dorjes|Power Stone=Power Stones|Psicrown=Psicrowns|Psionic Tattoo=Psionic Tattoos|Universal Item=Universal Items|Psionic Weapon=Weapons
- `arcane_tome-rank`: Mundane=Mundane Tome|Minor=Minor Tome|Medium=Medium Tome|Major=Major Tome

## d20 Random Encounter Generator — `/d20/encounter/`
- `level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `plane`: =Prime World|Abyssal Plane|Infernal Plane
- `climate`: Cold|Temperate|Warm
- `terrain`: Aquatic|Desert|Forest|Hill|Marsh|Mountain|Plain|Underground
- `n_pc`: 1|2|3|4|5|6|7|8|9|10
- `pc_level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- campi: `actual_el(text)`, `total_xp(text)`, `xp_per_pc(text)`

## d20 Random Treasure Generator — `/d20/treasure/`
- `in-level_1`: |1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `in-coins_1`: none|1/10|1/2|standard|double|triple
- `in-valuables_1`: none|50%|standard|double|triple
- `in-items_1`: none|50%|standard|double|triple
- `in-salvage`: none|10%|20%|30%|40%|50%|60%|70%|80%|90%|100%
- campi: `in-n_1(text)`, `in-pocket(checkbox)`, `in-gem(checkbox)`, `in-art(checkbox)`, `in-magic(checkbox)`, `in-psionic(checkbox)`, `in-chaositech(checkbox)`, `in-A16cWCRLJ8f4AmKMO48jew(checkbox)`, `in-magic_armor(checkbox)`, `in-magic_weapon(checkbox)`, `in-potion(checkbox)`, `in-ring(checkbox)`, `in-rod(checkbox)`, `in-scroll(checkbox)`, `in-staff(checkbox)`, `in-wand(checkbox)`, `in-wondrous_item(checkbox)`, `in-z8DzbzEJfkrH44PBcFEWvA(checkbox)`, `in-psionic_armor(checkbox)`, `in-psionic_weapon(checkbox)`, `in-crystal(checkbox)`, `in-dorje(checkbox)`, `in-stone(checkbox)`, `in-psicrown(checkbox)`, `in-tattoo(checkbox)`, `in-universal_item(checkbox)`, `in-XY23Jy7Pq7EfnCWLCfQInQ(checkbox)`, `in-chaos_armor(checkbox)`, `in-chaos_weapon(checkbox)`, `in-chaos_elixir(checkbox)`, `in-chaos_device(checkbox)`, `in-minor(checkbox)`, `in-medium(checkbox)`, `in-major(checkbox)`, `in-gp_limit(text)`, `in-glob(checkbox)`

## d20 Random Magic Shop Generator — `/d20/magic/shop.html`
- `town_size`: Thorp|Hamlet|Village|Small Town|Large Town|Small City|Large City|Metropolis
- `shop_type`: Trader|Armorer|Weaponsmith|Alchemist|Scribe|Wandwright

## d20 Random Dungeon Generator — `/d20/dungeon/`
- stessi controlli di /fantasy/dungeon/

## Random Weather Generator — `/d20/weather/`
- `input-climate`: cold=Cold|temperate=Temperate|warm=Warm
- `input-season`: spring=Spring|summer=Summer|autumn=Autumn|winter=Winter
- `input-super`: 0=No|5=Rare|20=Uncommon|50=Common

## XP Calculator — `/d20/xp/`
- `in-n_pc`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `in-pc_level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- `in-cr_1`: |1/10|1/8|1/6|1/4|1/3|1/2|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20
- campi: `in-n_1(text)`, `in-total_xp(text)`, `in-xp_per_pc(text)`

## d20 Demographics Calculator — `/d20/demographics/`
- `density`: 20=Desolate|40=Low|60=Settled|80=Average|100=High|120=Maximum
- campi: `kingdom(text)`, `area(text)`, `age(text)`

## Power Attack Calculator — `/d20/power/`
- `bab`: 0=+0|1=+1|2=+2|3=+3|4=+4|5=+5|6=+6|7=+7|8=+8|9=+9|10=+10|11=+11|12=+12|13=+13|14=+14|15=+15|16=+16|17=+17|18=+18|19=+19|20=+20
- `att`: -20|-19|-18|-17|-16|-15|-14|-13|-12|-11|-10|-9|-8|-7|-6|-5|-4|-3|-2|-1|0=+0|1=+1|2=+2|3=+3|4=+4|5=+5|6=+6|7=+7|8=+8|9=+9|10=+10|11=+11|12=+12|13=+13|14=+14|15=+15|16=+16|17=+17|18=+18|19=+19|20=+20|21=+21|22=+22|23=+23|24=+24|25=+25|26=+26|27=+27|28=+28|29=+29|30=+30|31=+31|32=+32|33=+33|34=+34|35=+35|36=+36|37=+37|38=+38|39=+39|40=+40
- `act`: single=Single attack|full=Full attack
- `threat`: 20|19=19-20|18=18-20|17=17-20|16=16-20|15=15-20|14=14-20|13=13-20|12=12-20|11=11-20
- `crit`: 2=x2|3=x3|4=x4|5=x5
- campi: `ext(text)`, `dmg_dice(text)`, `dmg_avg(text)`, `add_dice(text)`, `add_avg(text)`, `thw(checkbox)`, `ac(text)`, `nocr(checkbox)`

## Initiative Tracker — `/d20/initiative/`
- campi: `dice(text)`, `result(text)`

## AD&D Random Generator — `/adnd/random/`
- `type`: trap=Traps|TPK|npc=NPCs|Purse=Pickpocket Loot|magic_item=Magic Items
- `trap-level`: Level I=Level 1|Level II=Level 2|Level III=Level 3|Level IV=Level 4|Level V=Level 5|Level VI=Level 6|Level VII=Level 7|Level VIII=Level 8|Level IX=Level 9|Level X=Level 10|Level XI=Level 11|Level XII=Level 12|Level XIII=Level 13|Level XIV=Level 14|Level XV=Level 15|Level XVI=Level 16|Level XVII=Level 17|Level XVIII=Level 18|Level XIX=Level 19|Level XX=Level 20
- `npc-culture`: [CULTURE]
- `npc-gender`: =Any Gender|Male|Female
- `npc-race`: =Any Race|Human|Dwarf|Elf|Gnome|Half-elf|Half-orc|Halfling
- `npc-order`: =Any Class|Adventurer=Adventurer Class|Common=NPC Class|Arcane=Arcane Class|Divine=Divine Class|Martial=Martial Class|Scoundrel=Scoundrel Class|Wild=Wild Class
- `magic_item-item_type`: Magic Item=Magic Items|Magic Potion=Potions|Magic Scroll=Scrolls|Magic Ring=Rings|Magic Device=Rods, Staves, and Wands|Miscellaneous Magic|Magic Armor or Shield=Armor and Shields|Magic Sword=Swords|Magic Weapon=Miscellaneous Weapons

## AD&D Random Treasure Generator — `/adnd/treasure/`
- `in-type_1`: A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z
- `in-salvage`: none|10%|20%|30%|40%|50%|60%|70%|80%|90%|100%
- campi: `in-n_1(text)`, `in-pocket(checkbox)`, `in-glob(checkbox)`

## AD&D Random Magic Shop Generator — `/adnd/magic/shop.html`
- `town_size`: Thorp|Hamlet|Village|Small Town|Large Town|Small City|Large City|Metropolis
- `shop_type`: Trader|Armorer|Weaponsmith|Alchemist|Scribe|Wandwright

## AD&D Five Room Dungeon Generator — `/adnd/5_room/`
- `input-motif`: =None|Abandoned|Aberrant|Giant|Undead|Vermin|Aquatic|Desert|Underdark|Arcane|Fire|Cold|Abyssal|Infernal
- campi: `input-name(text)`

## AD&D Random Dungeon Generator — `/adnd/dungeon/`
- stessi controlli di /fantasy/dungeon/

## 4e Random Generator — `/4e/random/`
- `type`: trap=Traps|disease=Diseases|npc=NPCs|Purse=Pickpocket Loot|magic_item=Magic Items
- `trap-level`: Level 1|Level 2|Level 3|Level 4|Level 5|Level 6|Level 7|Level 8|Level 9|Level 10|Level 11|Level 12|Level 13|Level 14|Level 15|Level 16|Level 17|Level 18|Level 19|Level 20|Level 21|Level 22|Level 23|Level 24|Level 25|Level 26|Level 27|Level 28|Level 29|Level 30
- `disease-level`: Level 1|Level 2|Level 3|Level 4|Level 5|Level 6|Level 7|Level 8|Level 9|Level 10|Level 11|Level 12|Level 13|Level 14|Level 15|Level 16|Level 17|Level 18|Level 19|Level 20|Level 21|Level 22|Level 23|Level 24|Level 25|Level 26|Level 27|Level 28|Level 29|Level 30
- `npc-culture`: [CULTURE]
- `npc-gender`: =Any Gender|Male|Female
- `npc-race`: =Any Race|Human|Dragonborn|Dwarf|Eladrin|Elf|Half-elf|Halfling|Tiefling|Deva|Gnome|Goliath|Half-orc|Shifter|Githzerai|Minotaur|Shardmind|Wilden
- `npc-order`: =Any Class|Adventurer=Adventurer Class|Common=NPC Class|Arcane=Arcane Class|Divine=Divine Class|Martial=Martial Class|Primal=Primal Class|Psionic=Psionic Class|Controller=Controller Class|Defender=Defender Class|Leader=Leader Class|Striker=Striker Class
- `magic_item-level`: Level 1|Level 2|Level 3|Level 4|Level 5|Level 6|Level 7|Level 8|Level 9|Level 10|Level 11|Level 12|Level 13|Level 14|Level 15|Level 16|Level 17|Level 18|Level 19|Level 20|Level 21|Level 22|Level 23|Level 24|Level 25|Level 26|Level 27|Level 28|Level 29|Level 30
- `magic_item-item_type`: Magic Item=Any Type|Magic Armor=Armor|Magic Consumable=Consumables|Magic Equipment=Equipment|Magic Implement=Implements|Ritual Book|Magic Weapon=Weapons|Wondrous Item=Wondrous Items

## 4e Random Encounter Generator — `/4e/encounter/`
- `input-level`: 1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30
- `input-plane`: =Mortal World|Abyss=The Abyss|Astral=The Astral Sea|Elemental=The Elemental Chaos|Feywild=The Feywild|Hell=The Nine Hells|Shadowfell=The Shadowfell
- `input-climate`: Cold|Temperate|Warm
- `input-terrain`: Aquatic|Desert|Forest|Hill|Marsh|Mountain|Plain|Underground
- `input-n_pc`: 1|2|3|4|5|6|7|8|9|10
- campi: `input-actual_el(text)`, `input-total_xp(text)`, `input-xp_per_pc(text)`

## 4e Random Treasure Generator — `/4e/treasure/`
- `in-level_1`: |1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30
- `in-salvage`: none|10%|20%|30%|40%|50%|60%|70%|80%|90%|100%
- campi: `in-n_1(text)`, `in-pocket(checkbox)`, `in-glob(checkbox)`

## 4e Random Dungeon Generator — `/4e/dungeon/`
- stessi controlli di /fantasy/dungeon/

## Microlite20 Random Generator — `/m20/random/`
- `type`: trap=Traps|npc=NPCs|Purse=Pickpocket Loot
- `trap-level`: Level 1|Level 2|Level 3|Level 4|Level 5|Level 6|Level 7|Level 8|Level 9|Level 10
- `npc-culture`: [CULTURE]
- `npc-gender`: =Any Gender|Male|Female
- `npc-race`: =Any Race|Human|Dwarf|Elf|Halfling
- `npc-order`: =Any Class|Martial=Fighter|Scoundrel=Rogue|Arcane=Magi|Divine=Cleric

## M20 Random Monster Generator — `/m20/monster/`
- `HD`: 1=1 HD|2=2 HD|3=3 HD|4=4 HD|5=5 HD|6=6 HD|7=7 HD|8=8 HD|9=9 HD|10=10 HD|11=11 HD|12=12 HD|13=13 HD|14=14 HD|15=15 HD|16=16 HD|17=17 HD|18=18 HD|19=19 HD|20=20 HD

## M20 Random Dungeon Generator — `/m20/dungeon/`
- stessi controlli di /fantasy/dungeon/

## Avatar Legends Name Generator — `/avatar/name/`
- `type`: Air Nomad Male=Air Nomad Male Names|Air Nomad Female=Air Nomad Female Names|Earth Kingdom Male=Earth Kingdom Male Names|Earth Kingdom Female=Earth Kingdom Female Names|Fire Nation Male=Fire Nation Male Names|Fire Nation Female=Fire Nation Female Names|Water Tribe Male=Water Tribe Male Names|Water Tribe Female=Water Tribe Female Names|United Republic Male=United Republic Male Names|United Republic Female=United Republic Female Names|Earth Kingdom Village=Earth Kingdom Village Names|Fire Nation Vi

## Avatar Legends Random Generator — `/avatar/random/`
- `type`: animal=Animals
- `npc-importance`: Minor|Major
- `npc-nation`: =Any Nation|Air Nomad|Earth Kingdom|Fire Nation|Water Tribe
- `npc-gender`: =Any Gender|Male|Female
- `animal-environment`: Aquatic|Arctic|Desert|Forest|Grassland|Marine|Mountain|Swamp|Urban
- `village-nation`: =Any Nation|Air Nomad|Earth Kingdom|Fire Nation|Water Tribe
- `village-size`: =Any Size|Village|Small Town|Large Town

## Avatar Legends NPC Generator — `/avatar/npc/`
- `#0`: =Any Nation|Air Nomad|Earth Kingdom|Fire Nation|Water Tribe|United Republic
- `#1`: =Any Gender|Male|Female
- `#2`: =Any Minor Role|Champion Pit-Fighter|Military Commander|Noble|Outlaw Captain|Political Leader|Shopkeeper|Soldier|Tough Bruiser|Town Guard|Trader|Village Hunter

## Weird Name Generator — `/weird/name/`
- `type`: cm=Cthulhu Mythos
- `cm`: Investigator Male=Male Names|Investigator Female=Female Names|Eldritch=Unspeakable Names|Mythos Tome=Mythos Tomes|Arabic Male=Arabic Male Names|Arabic Female=Arabic Female Names|Aztec Male=Aztec Male Names|Aztec Female=Aztec Female Names|Chinese Male=Chinese Male Names|Chinese Female=Chinese Female Names|Egyptian Male=Egyptian Male Names|Egyptian Female=Egyptian Female Names|Sumerian Male=Sumerian Male Names|Sumerian Female=Sumerian Female Names

## Weird Random Generator — `/weird/random/`
- `type`: Grim Fate=Grim Fates|Weird Location=Weird Locations|coc_location=Weird Locations|coc_npc=NPCs|coc_creature=Mythos Creatures|coc_device=Alien Technology|coc_tome=Eldritch Tomes|coc_song=Sorcerous Songs
- `coc_location-setting`: Arkham=in Arkham|New England=in New England|North America II=in North America|London=in London|British Isles II=in the British Isles|Europe=in Europe|Earth=on Earth|Alien World=on an Alien World
- `coc_npc-era`: Gaslight=1890s Victorian England|Jazz=1920s New England|Modern
- `coc_npc-gender`: =Any Gender|Male|Female
- `coc_npc-class`: =Any Occupation|Common|Esotericist|Investigator|Scholar|Socialite|Tough
- `coc_creature-myc_type`: =Any Type|Deep One|Elder Thing|Ghoul|Yithian=Great Race of Yith|Shan=Insects from Shaggai|Mi-go|Serpent Person=Serpent People
- `coc_device-race`: =Any Race|Deep One|Elder Thing|Yithian=Great Race of Yith|Shan=Insects from Shaggai|Mi-go|Serpent People
- `coc_tome-subject`: =Any Subject|Mythos|Occult
- `coc_tome-tome_type`: =Any Type|Tome|Grimoire
- `coc_song-era`: Gaslight=from 1890s Victorian England|Jazz=from 1920s New England|Modern=from the Modern era

## Call of Cthulhu NPC Generator — `/weird/coc_npc/`
- `#0`: Jazz=1920s New England
- `#1`: =Any Gender|Male|Female
- `#2`: =Any Occupation|Common|Esotericist|Investigator|Scholar|Socialite|Tough

## SciFi Name Generator — `/scifi/name/`
- `type`: cp=Cyberpunk|sx=Space|ff=Serenity|st=Star Trek|sw=Star Wars|mx=Miscellany
- `cp`: Modern Male=Male Names|Modern Female=Female Names|Chinese Male=Chinese Male Names|Chinese Female=Chinese Female Names|Japanese Male=Japanese Male Names|Japanese Female=Japanese Female Names|Russian Male=Russian Male Names|Russian Female=Russian Female Names|Netrunner=Netrunner Handles|MegaCorp=MegaCorp Names|Cyberpunk Location=Locations
- `sx`: Terran Male=Terran Male Names|Terran Female=Terran Female Names|Alien=Alien Names|FTL Drive=FTL Drives|Spaceship=Spaceship Names|Space Location=Locations|SciFi World=Planet Names|Star=Star Names
- `ff`: Serenity Male=Male Names|Serenity Female=Female Names|Serenity Spaceship=Spaceship Names|Serenity Alliance Spaceship=Alliance Spaceships|Serenity Location=Locations|Serenity World=Worlds
- `st`: Star Trek Male=Human Male Names|Star Trek Female=Human Female Names|Andorian Male=Andorian Male Names|Andorian Female=Andorian Female Names|Cardassian Male=Cardassian Male Names|Cardassian Female=Cardassian Female Names|Klingon Male=Klingon Male Names|Klingon Female=Klingon Female Names|Romulan Male=Romulan Male Names|Romulan Female=Romulan Female Names|Tellarite=Tellarite Names|Vulcan Male=Vulcan Male Names|Vulcan Female=Vulcan Female Names|Borg=Borg Designation|Star Trek Location=Locations|Sta
- `sw`: Star Wars Male=Male Names|Star Wars Female=Female Names|Bothan=Bothan Names|Chiss=Chiss Names|Duros=Duros Names|Gamorrean=Gamorrean Names|Hutt=Hutt Names|Ithorian=Ithorian Names|Mon Calamari=Mon Calamari Names|Quarren=Quarren Names|Rodian=Rodian Names|Sullustan=Sullustan Names|Trandoshan=Trandoshan Names|Twilek=Twi'lek Names|Wookiee=Wookiee Names|Droid=Droid Names|Star Wars Location=Locations|Star Wars Planet=Planet Names
- `mx`: Navi Male=Na'vi Male Names|Navi Female=Na'vi Female Names|Centauri=Centauri Names|Minbari=Minbari Names|Narn=Narn Names|Abh Male=Abh Male Names|Abh Female=Abh Female Names|Pern Male=Pern Male Names|Pern Female=Pern Female Names|Pern Dragon=Pern Dragon Names

## SciFi Random Generator — `/scifi/random/`
- `type`: Cyberpunk Job=Cyberpunk Jobs|cyberpunk_npc=Cyberpunk NPCs|Corporate World Problem=Corporate World Problems|mecha=Mecha|Space Job=Space Jobs|Space Encounter=Random Encounters|space_npc=Space NPCs|Spaceship=Spaceships|Temporal Adventure=Temporal Adventures|Gamma World NPC=Gamma World NPCs|Ancient Junk|Can of Food|Scavenged Drug
- `cyberpunk_npc-culture`: =Any Culture|Modern|Japanese|Chinese|Russian
- `cyberpunk_npc-gender`: =Any Gender|Male|Female
- `cyberpunk_npc-class`: =Any Class|Corporate|Data Broker|Driver|Hacker|Mechanic|Media|Mercenary|Paramedic|Smuggler|Technician
- `mecha-size`: =Any Size|Light|Medium|Heavy
- `mecha-class`: =Any Type|Aerospace Mech=Aerospace|Artillery Mech=Artillery|Assault Mech=Assault|Combat Mech=Combat|Recon Mech=Recon|Urban Combat Mech=Urban Combat
- `space_npc-npc_type`: =Any Type|Terran|Alien|Robot
- `space_npc-gender`: =Any Gender|Male|Female
- `space_npc-class`: =Any Class|Engineer|Explorer|Mercenary|Paramedic|Pilot|Rogue|Scientist|Smuggler|Technician
- `cargo_run-job_diff`: =Any difficulty|Routine|Easy|Normal|Difficult
- `military_mission-job_diff`: =Any difficulty|Routine|Easy|Normal|Difficult
- `expedition-job_diff`: =Any difficulty|Routine|Easy|Normal|Difficult
- `space_enc-region`: Core Systems|Outer Veil|Outer Rim Territories|Frontier|Uncharted Space
- `space_enc-domain`: =Neutral Space|3WE=Three World Empire|UA=United Americas|UPP=Union of Progressive Peoples|ICSC=Independent Core System Colonies
- `surface_enc-world`: Colonized|Uninhabited
- `surface_enc-domain`: =Neutral Space|3WE=Three World Empire|UA=United Americas|UPP=Union of Progressive Peoples|ICSC=Independent Core System Colonies
- `colony_enc-colony_size`: Start-Up|Young|Established
- `colony_enc-domain`: =Neutral Space|3WE=Three World Empire|UA=United Americas|UPP=Union of Progressive Peoples|ICSC=Independent Core System Colonies

## Star Wars d20 Freight Jobs — `/scifi/swfj/`
- `comm_size`: 1d4-2=Thorp|1d4-1=Hamlet|1d4=Village|1d6-1=Small Town|1d6=Large Town|1d8=Small City|1d10=Large City|1d12=Metropolis|1d20=Megalopolis
- `region`: -1=Inner Core|6=Core World|4=Colonies|3=Inner Rim|2=Expansion Region|1=Mid Rim|-1=Outer Rim
- `mods`: -2=Backwater planet|0=-|1=On a sporadic hyperspace route|3=On a minor hyperspace route|6=On a major hyperspace route
- campi: `number_jobs(text)`

## SciFi World Generator — `/scifi/world/`
- `in-projection`: Square|Mercator|Transverse Mercator|Icosahedral|Mollweide|Sinusoidal|Spherical|Animated Globe|Polar Orthographic|Polar Stereographic|Polar Gnomonic
- `in-palette`: Olsson|Mogensen|Atlas|Antique|Barren|Martian|Chthonian|Greyscale|Landmask
- campi: `in-name(text)`, `in-seed(text)`, `in-pct_water(text)`, `in-pct_ice(text)`, `in-height(text)`, `in-iter(text)`, `in-rotate(text)`

## Star System Generator — `/scifi/system/`
- `in-binary`: =Random|None|Close|Distant
- `in-n_planets`: =Random|None|Few|Several|Many
- campi: `in-name(text)`, `in-seed(text)`, `in-force_terran(checkbox)`

## SWd6 System Generator — `/scifi/swsg/`
- campi: `new_name(image)`

## Traveller System Generator — `/scifi/tsg/`
- campi: `new_name(image)`

## Alien RPG Name Generator — `/alien/name/`
- `type`: Alien RPG Male=Male Names|Alien RPG Female=Female Names|Alien RPG ICC=ICC Designations|Alien RPG Planet=Planet Names|Alien RPG Star=Star Names

## Alien RPG Random Generator — `/alien/random/`
- `type`: cargo_run=Cargo Runs|military_mission=Military Missions|expedition=Expeditions|space_enc=Star System Encounters|surface_enc=Surface Encounters|colony_enc=Colony Encounters|Alien Artifact=Alien Artifacts
- `cargo_run-job_diff`: =Any difficulty|Routine|Easy|Normal|Difficult
- `military_mission-job_diff`: =Any difficulty|Routine|Easy|Normal|Difficult
- `expedition-job_diff`: =Any difficulty|Routine|Easy|Normal|Difficult
- `space_enc-region`: Core Systems|Outer Veil|Outer Rim Territories|Frontier|Uncharted Space
- `space_enc-domain`: =Neutral Space|3WE=Three World Empire|UA=United Americas|UPP=Union of Progressive Peoples|ICSC=Independent Core System Colonies
- `surface_enc-world`: Colonized|Uninhabited
- `surface_enc-domain`: =Neutral Space|3WE=Three World Empire|UA=United Americas|UPP=Union of Progressive Peoples|ICSC=Independent Core System Colonies
- `colony_enc-colony_size`: Start-Up|Young|Established
- `colony_enc-domain`: =Neutral Space|3WE=Three World Empire|UA=United Americas|UPP=Union of Progressive Peoples|ICSC=Independent Core System Colonies

## Alien RPG Job Generator — `/alien/job/`
- `#0`: Cargo Run|Military Mission|Expedition
- `#1`: =Any difficulty|Routine|Easy|Normal|Difficult

## Alien RPG NPC Generator — `/alien/npc/`
- `#0`: =Neutral Space|3WE=Three World Empire|UA=United Americas|UPP=Union of Progressive Peoples|ICSC=Independent Core System Colonies
- `#1`: =Any Gender|Male|Female
- `#2`: =Any Occupation|Combat|Corporate|Laborer|Professional

## Alien RPG System Generator — `/alien/system/`
- `in-star_type`: =Random|MV=Red Dwarf|KV=Orange Main Sequence|GV=Yellow Main Sequence|AV=White Main Sequence|BV=Blue Main Sequence|MIV=Red Subgiant|KIV=Orange Subgiant|AIV=White Subgiant|BIV=Blue Subgiant|MIII=Red Giant|KIII=Orange Giant|AIII=White Giant|BIII=Blue Giant|D=White Dwarf
- `in-domain`: 3WE=Three World Empire|UA=United Americas|UPP=Union of Progressive Peoples|ICSC=Independent Core System Colonies|ICC=The Frontier|=Unsurveyed
- campi: `in-star_name(text)`

## Blade Runner Name Generator — `/blade_runner/name/`
- `type`: BR Male=Male Names|BR Female=Female Names|BR Bar=Bars and Clubs|BR Corporation=Corporation Names

## Blade Runner Random Generator — `/blade_runner/random/`
- `type`: Signature Item=Signature Items|Animoid Shop|Food Stall=Food Stalls|Street Shop=Street Shops|Vending Machine=Vending Machines|Weather=What's the Weather Like|Screen=What's on that Screen|Passing By=What's Passing By|Urban Decay

## Blade Runner Case Generator — `/blade_runner/case/`
- `#0`: =Any Theme|Replicant Crimes and Punishments|Corporate Intrigues and Courtroom Dramas|Organized and Underground Threats|Political Machinations and Internal Affairs|UN Assignments and Joint Investigations|Monitored Entities and Technologies

## Blade Runner NPC Generator — `/blade_runner/npc/`
- `#0`: =Any Gender|Male|Female
- `#1`: =Any Occupation|Corporate|Security|Entertainer|Street|Criminal|Scientist|Technician|Other
