#!/usr/bin/env python3
"""save_image.py — estrae un'immagine codificata in base64 da un file di testo e la salva.

Serve quando l'immagine di una mappa arriva come testo, per esempio dall'output
salvato su file di uno strumento "esegui JavaScript" del browser (vedi
scripts/donjon_image.js, che restituisce un oggetto con i campi name, mime e b64).

Uso:
  python3 save_image.py <file_con_output> [cartella_destinazione]

Cerca il campo "b64" (anche dentro JSON annidato o con virgolette escape),
decodifica e salva il file con il nome indicato nel campo "name"
(default: donjon_map.png). Stampa il percorso del file creato.
"""
import base64
import os
import re
import sys


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = sys.argv[1]
    dest_dir = sys.argv[2] if len(sys.argv) > 2 else os.getcwd()
    raw = open(src, encoding="utf-8", errors="replace").read()
    # Il JSON può essere annidato una o più volte: le virgolette diventano \" o \\\"
    m = re.search(r'\\*"b64\\*"\s*:\s*\\*"([A-Za-z0-9+/=]+)', raw)
    if not m:
        sys.exit("Nessun campo b64 trovato nel file.")
    data = base64.b64decode(m.group(1))
    n = re.search(r'\\*"name\\*"\s*:\s*\\*"([\w.\- ]+?)\\*"', raw)
    name = n.group(1) if n else "donjon_map.png"
    name = re.sub(r"[^\w.\- ]", "_", name) or "donjon_map.png"
    os.makedirs(dest_dir, exist_ok=True)
    path = os.path.join(dest_dir, name)
    with open(path, "wb") as f:
        f.write(data)
    print(f"{path} ({len(data)} byte)")


if __name__ == "__main__":
    main()
