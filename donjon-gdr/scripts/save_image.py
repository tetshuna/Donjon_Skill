#!/usr/bin/env python3
"""save_image.py — estrae un'immagine codificata in base64 da un file di testo e la salva.

Serve quando l'immagine di una mappa arriva come testo, per esempio dall'output
salvato su file di uno strumento "esegui JavaScript" del browser
(scripts/donjon_image.js e scripts/watabou_capture.js restituiscono un oggetto
con i campi name, mime e b64).

Uso:
  python3 save_image.py <file_con_output> [cartella_destinazione]

Cerca l'oggetto che contiene il campo "b64" (anche dentro JSON annidato o
codificato più volte), decodifica e salva il file con il nome del campo "name"
di quello stesso oggetto (default: donjon_map.png). Stampa il percorso creato.
"""
import base64
import json
import os
import re
import sys

EXT = {"image/png": ".png", "image/jpeg": ".jpg", "image/gif": ".gif", "image/webp": ".webp"}


def find_image(obj, depth=0):
    """Restituisce il dizionario che contiene 'b64', cercando in profondità."""
    if depth > 8:
        return None
    if isinstance(obj, str):
        s = obj.strip()
        if s[:1] in "[{\"" and "b64" in s:
            try:
                val, _ = json.JSONDecoder().raw_decode(s)
                return find_image(val, depth + 1)
            except ValueError:
                return None
        return None
    if isinstance(obj, dict):
        if isinstance(obj.get("b64"), str) and len(obj["b64"]) > 100:
            return obj
        for v in obj.values():
            r = find_image(v, depth + 1)
            if r:
                return r
    if isinstance(obj, list):
        for v in obj:
            r = find_image(v, depth + 1)
            if r:
                return r
    return None


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = sys.argv[1]
    dest_dir = sys.argv[2] if len(sys.argv) > 2 else os.getcwd()
    raw = open(src, encoding="utf-8", errors="replace").read()

    img = None
    try:
        img = find_image(json.JSONDecoder().raw_decode(raw.strip())[0])
    except ValueError:
        pass
    if img:
        b64, name, mime = img["b64"], img.get("name"), img.get("mime")
    else:  # ripiego: espressione regolare sul testo grezzo
        m = re.search(r'\\*"b64\\*"\s*:\s*\\*"([A-Za-z0-9+/=]+)', raw)
        if not m:
            sys.exit("Nessun campo b64 trovato nel file.")
        b64, name, mime = m.group(1), None, None

    data = base64.b64decode(b64)
    if not mime:
        mime = "image/jpeg" if data[:3] == b"\xff\xd8\xff" else "image/png"
    name = re.sub(r"[^\w.\- ]", "_", name or "donjon_map") or "donjon_map"
    if not re.search(r"\.(png|jpe?g|gif|webp)$", name, re.I):
        name = re.sub(r"\.[A-Za-z0-9]{1,4}$", "", name) + EXT.get(mime, ".png")
    os.makedirs(dest_dir, exist_ok=True)
    path = os.path.join(dest_dir, name)
    with open(path, "wb") as f:
        f.write(data)
    print(f"{path} ({len(data)} byte)")


if __name__ == "__main__":
    main()
