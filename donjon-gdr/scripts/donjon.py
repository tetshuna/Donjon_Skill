#!/usr/bin/env python3
"""donjon.py — chiama direttamente l'API JSON dei generatori di donjon.bin.sh.

Solo libreria standard (Python 3.8+): funziona in Codex, Claude Code, ChatGPT
(se la sandbox ha internet) e in qualunque terminale.

Esempi:
  python3 donjon.py name "Elvish Female"
  python3 donjon.py name "Italian Town" -n 5
  python3 donjon.py random fantasy Quest
  python3 donjon.py random fantasy NPC race=Elf gender=Female culture=Italian order=Arcane
  python3 donjon.py random 5e "Treasure Hoard" cr=10 -n 1
  python3 donjon.py random 5e Encounter n_pc=4 level=5 difficulty=hard environment=Forest
  python3 donjon.py random pathfinder "CR 5 Room Trap" -n 3
  python3 donjon.py inn good --patrons adventurers
  python3 donjon.py shop 5e --town "Small Town" --type Alchemist
  python3 donjon.py five-room 5e --level 3 --motif Undead
  python3 donjon.py adventure
  python3 donjon.py get /alien/npc/rpc.cgi gender=Female role=Corporate
  python3 donjon.py random fantasy Rumor --url-only     # stampa solo l'URL

Opzioni globali: -n N (quanti risultati, max 20), --json (output grezzo),
--url-only (non chiama nulla: stampa gli URL da aprire con un altro strumento).
Riferimento completo di endpoint e parametri: references/api.md
"""
import argparse
import html
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

BASE = os.environ.get("DONJON_BASE", "https://donjon.bin.sh").rstrip("/")
UA = "donjon-gdr-skill/1.0 (generatore per GdR; uso personale)"
MAX_N = 20

# sistema -> endpoint del "Random Generator"
RANDOM_ENDPOINTS = {
    "fantasy": "/fantasy/random/rpc-fantasy.fcgi",
    "5e": "/5e/random/rpc-5e.fcgi",
    "5e5": "/5e5/random/rpc-5e5.fcgi",
    "pathfinder": "/pathfinder/random/rpc.cgi",
    "d20": "/d20/random/rpc.cgi",
    "adnd": "/adnd/random/rpc.cgi",
    "4e": "/4e/random/rpc.cgi",
    "m20": "/m20/random/rpc.cgi",
    "avatar": "/avatar/random/rpc.cgi",
    "weird": "/weird/random/rpc.cgi",
    "scifi": "/scifi/random/rpc.cgi",
    "alien": "/alien/random/rpc.cgi",
    "blade_runner": "/blade_runner/random/rpc.cgi",
}
ALIASES = {"2024": "5e5", "5.5": "5e5", "dnd2024": "5e5", "pf": "pathfinder", "pf1": "pathfinder",
           "3.5": "d20", "dnd35": "d20", "ad&d": "adnd", "coc": "weird", "cthulhu": "weird",
           "br": "blade_runner", "bladerunner": "blade_runner", "neutro": "fantasy", "generic": "fantasy"}
FIVE_ROOM = {"fantasy": "/fantasy/5_room/rpc.cgi", "5e": "/5e/5_room/rpc.cgi",
             "5e5": "/5e5/5_room/rpc.cgi", "adnd": "/adnd/5_room/rpc.cgi"}


def system_key(s):
    s = s.lower()
    s = ALIASES.get(s, s)
    if s not in RANDOM_ENDPOINTS:
        sys.exit(f"Sistema sconosciuto: {s}. Validi: {', '.join(RANDOM_ENDPOINTS)}")
    return s


def build_url(path, params):
    q = urllib.parse.urlencode({k: v for k, v in params.items() if v is not None})
    return f"{BASE}{path}" + (f"?{q}" if q else "")


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json, text/html"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            body = r.read().decode("utf-8", "replace")
            ctype = r.headers.get("Content-Type", "")
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"HTTP {e.code} su {url}")
    except urllib.error.URLError as e:
        raise RuntimeError(f"Rete non raggiungibile ({e.reason}). Serve accesso a internet: in Codex abilita "
                           f"sandbox_workspace_write.network_access o approva il comando; altrimenti apri l'URL "
                           f"con lo strumento web: {url}")
    if "json" in ctype or body[:1] in "[{":
        try:
            return json.loads(body)
        except json.JSONDecodeError:
            pass
    return body


def clean(text):
    """HTML -> testo leggibile (le descrizioni degli oggetti arrivano con <p><i>)."""
    if not isinstance(text, str):
        return text
    text = re.sub(r"<\s*br\s*/?>", "\n", text, flags=re.I)
    text = re.sub(r"</?p[^>]*>", " — ", text, flags=re.I)
    text = re.sub(r"</(li|h\d|div|tr)>", "\n", text, flags=re.I)
    text = re.sub(r"<[^>]+>", "", text)
    text = html.unescape(text)
    text = re.sub(r"( — )+", " — ", text)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n\s*\n+", "\n", text)
    return text.strip(" —\n")


SKIP_KEYS = re.compile(r"^(image|tile_.*|n_.*|space)$")


def render(data, indent=""):
    if isinstance(data, list):
        if all(isinstance(x, str) for x in data):
            return "\n".join(f"{indent}{i}. {clean(x)}" for i, x in enumerate(data, 1))
        return "\n".join(render(x, indent) for x in data)
    if isinstance(data, dict):
        lines = []
        for k, v in data.items():
            if SKIP_KEYS.match(k) or v in (None, "", []):
                continue
            label = k.replace("_", " ")
            if isinstance(v, (list, dict)):
                lines.append(f"{indent}{label}:")
                lines.append(render(v, indent + "  "))
            else:
                lines.append(f"{indent}{label}: {clean(str(v))}")
        return "\n".join(lines)
    return clean(str(data))


def kv_pairs(items):
    out = {}
    for it in items or []:
        if "=" not in it:
            sys.exit(f"Parametro non valido (serve chiave=valore): {it}")
        k, v = it.split("=", 1)
        out[k] = v
    return out


def emit(args, sections):
    """sections: lista di (titolo, url). Chiama (o stampa solo gli URL) e mostra il risultato."""
    if args.url_only:
        for title, url in sections:
            print(f"{title}: {url}" if title else url)
        return
    results = []
    for title, url in sections:
        try:
            data = fetch(url)
        except RuntimeError as e:
            print(f"ERRORE: {e}", file=sys.stderr)
            sys.exit(2)
        results.append((title, url, data))
    if args.json:
        print(json.dumps([{"part": t, "url": u, "data": d} for t, u, d in results], ensure_ascii=False, indent=2))
        return
    for title, url, data in results:
        if title:
            print(f"## {title}")
        print(render(data) if not isinstance(data, str) else clean(data))
        print()
    print("Fonte: " + ", ".join(u for _, u, _ in results))


def cmd_name(a):
    emit(a, [("", build_url("/name/rpc-name.fcgi", {"type": a.type, "n": a.n, "as_json": 1}))])


def cmd_random(a):
    s = system_key(a.system)
    params = {"type": a.type, **kv_pairs(a.params), "n": a.n}
    emit(a, [("", build_url(RANDOM_ENDPOINTS[s], params))])


def cmd_inn(a):
    q = a.quality.capitalize()
    ep = RANDOM_ENDPOINTS["fantasy"]
    order = "Adventurer" if a.patrons.lower().startswith("adv") else "Common"
    parts = [("Nome", {"type": f"{q} Inn Name", "n": 1}),
             ("Posizione", {"type": f"{q} Inn Location", "n": 1}),
             ("Descrizione", {"type": f"{q} Inn Description", "n": 1}),
             ("Oste", {"type": f"{q} Innkeeper", "n": 1}),
             ("Menu", {"type": f"{q} Inn Fare", "n": 5}),
             ("Clienti", {"type": "Inn NPC", "n": 6, "order": order}),
             ("Dicerie", {"type": f"{q} Inn Rumor", "n": 7})]
    emit(a, [(t, build_url(ep, p)) for t, p in parts])


def cmd_shop(a):
    s = system_key(a.system)
    ep = RANDOM_ENDPOINTS[s]
    base = {"town_size": a.town, "shop_type": a.type}
    parts = [("Nome", {"type": "Magic Shop Name", "n": 1, "shop_type": a.type}),
             ("Posizione", {"type": "Magic Shop Location", "n": 1, **base}),
             ("Descrizione", {"type": "Magic Shop Description", "n": 1, **base}),
             ("Negoziante", {"type": "Magic Shopkeeper", "n": 1, "shop_type": a.type}),
             ("Oggetti", {"type": "Magic Shop Item", "n": a.n if a.n != 10 else 20, "sort": 1, **base,
                          "rarity": a.rarity or ""})]
    emit(a, [(t, build_url(ep, p)) for t, p in parts])


def cmd_five_room(a):
    s = system_key(a.system)
    if s not in FIVE_ROOM:
        sys.exit(f"Five Room Dungeon esiste per: {', '.join(FIVE_ROOM)}")
    p = {"type": "5_room", "motif": a.motif or ""}
    if s != "fantasy":
        p = {"type": "5_room", "level": a.level, "motif": a.motif or ""}
    emit(a, [("Nome", build_url(RANDOM_ENDPOINTS["fantasy"], {"type": "Dungeon Name", "n": 1})),
             ("Stanze", build_url(FIVE_ROOM[s], p))])


def cmd_adventure(a):
    url = build_url("/fantasy/adventure/", {})
    if a.url_only:
        print(url)
        return
    page = fetch(url)
    # Struttura: <td class="section_title">Campo</td><td><b>Valore</b></td></tr><tr><td>Spiegazione</td>
    rows = re.findall(r'section_title">(.*?)</td>\s*<td>\s*<b>(.*?)</b>\s*</td>\s*</tr>\s*<tr>\s*<td>(.*?)</td>',
                      page, re.S)
    if a.json:
        print(json.dumps([{"campo": clean(f), "valore": clean(v), "spiegazione": clean(d)} for f, v, d in rows],
                         ensure_ascii=False, indent=2))
        return
    if not rows:
        print(clean(re.sub(r"(?is)<(script|style|nav|select|form).*?</\1>", "", page))[:6000])
    for field, value, desc in rows:
        print(f"**{clean(field)}: {clean(value)}** — {' '.join(clean(desc).split())}")
    print(f"\nFonte: {url}")


def cmd_get(a):
    path = a.path if a.path.startswith("/") else "/" + a.path
    emit(a, [("", build_url(path, kv_pairs(a.params)))])


def main():
    def common(parser, default):
        d = (lambda v: v) if default else (lambda v: argparse.SUPPRESS)
        parser.add_argument("-n", type=int, default=d(10), help="numero di risultati (max 20)")
        parser.add_argument("--json", action="store_true", default=d(False), help="output JSON grezzo")
        parser.add_argument("--url-only", action="store_true", default=d(False), help="stampa solo gli URL, senza chiamarli")
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    common(p, True)
    sub = p.add_subparsers(dest="cmd", required=True)
    _add = sub.add_parser
    def add_parser(*args, **kw):
        sp = _add(*args, **kw)
        common(sp, False)
        return sp
    sub.add_parser = add_parser

    s = sub.add_parser("name", help="nomi: type = valore dell'elenco nomi (es. 'Elvish Female', 'Inn', 'Klingon Male')")
    s.add_argument("type"); s.set_defaults(fn=cmd_name)

    s = sub.add_parser("random", help="Random Generator di un sistema")
    s.add_argument("system", help=", ".join(RANDOM_ENDPOINTS))
    s.add_argument("type", help="tipo RPC, es. NPC, Quest, Rumor, 'Treasure Hoard', 'CR 5 Room Trap'")
    s.add_argument("params", nargs="*", help="chiave=valore")
    s.set_defaults(fn=cmd_random)

    s = sub.add_parser("inn", help="locanda completa (7 chiamate)")
    s.add_argument("quality", nargs="?", default="common", choices=["poor", "common", "good"])
    s.add_argument("--patrons", default="townsfolk", help="townsfolk | adventurers")
    s.set_defaults(fn=cmd_inn)

    s = sub.add_parser("shop", help="negozio magico completo (5 chiamate)")
    s.add_argument("system", help="5e, 5e5, pathfinder, d20, adnd")
    s.add_argument("--town", default="Small Town", help="Thorp, Hamlet, Village, Small Town, Large Town, Small City, Large City, Metropolis")
    s.add_argument("--type", default="Trader", help="Trader, Armorer, Weaponsmith, Alchemist, Scribe, Wandwright")
    s.add_argument("--rarity", default="", help="(5e/5e5) Common, Uncommon, Rare, Very Rare, Legendary")
    s.set_defaults(fn=cmd_shop)

    s = sub.add_parser("five-room", help="dungeon a 5 stanze")
    s.add_argument("system", help="fantasy, 5e, 5e5, adnd")
    s.add_argument("--level", default="1")
    s.add_argument("--motif", default="", help="Abandoned, Aberrant, Giant, Undead, Vermin, Aquatic, Desert, Underdark, Arcane, Fire, Cold, Abyssal, Infernal")
    s.set_defaults(fn=cmd_five_room)

    s = sub.add_parser("adventure", help="struttura di avventura (Dungeon Master's Design Kit)")
    s.set_defaults(fn=cmd_adventure)

    s = sub.add_parser("get", help="qualsiasi endpoint: percorso + chiave=valore")
    s.add_argument("path"); s.add_argument("params", nargs="*")
    s.set_defaults(fn=cmd_get)

    a = p.parse_args()
    a.n = max(1, min(MAX_N, a.n))
    a.fn(a)


if __name__ == "__main__":
    main()
