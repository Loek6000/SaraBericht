"""Zet een nieuw versienummer op alle plekken. Gebruik: python gereedschap/versie.py 0.6

Daarna committen en pushen: de telefoon ziet het dan vanzelf."""
import re
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NIEUW = sys.argv[1]
MAANDEN = "januari februari maart april mei juni juli augustus september oktober november december".split()


def vervang(bestand, patroon, door):
    pad = ROOT / bestand
    tekst, aantal = re.subn(patroon, door, pad.read_bytes().decode("utf-8"))
    assert aantal, bestand
    pad.write_bytes(tekst.encode("utf-8"))


nu = datetime.now()
vervang("app.js", r"const VERSIE = '[^']*'", f"const VERSIE = '{NIEUW}'")
vervang("app.js", r"const BIJGEWERKT = '[^']*'",
        f"const BIJGEWERKT = '{nu.day} {MAANDEN[nu.month - 1]} {nu.year} om {nu:%H:%M}'")
vervang("versie.json", r'"versie": "[^"]*"', f'"versie": "{NIEUW}"')
vervang("index.html", r"\?v=[\d.]+", f"?v={NIEUW}")
vervang("sw.js", r"\?v=[\d.]+", f"?v={NIEUW}")
