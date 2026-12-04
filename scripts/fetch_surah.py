#!/usr/bin/env python3
"""Fetch a surah's text, English translation and Tafsir Muyassar from api.quran.com.

Usage:
    python3 scripts/fetch_surah.py 24

Writes data/<NN>/quran.json. Run once per surah; the site reads the saved JSON,
so it never depends on the API at runtime.
"""
import json
import re
import sys
import time
import urllib.request
from pathlib import Path

API = "https://api.quran.com/api/v4"
TRANSLATION_ID = 20  # Saheeh International
TAFSIR_ID = 16       # التفسير الميسر

ROOT = Path(__file__).resolve().parent.parent


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "quran-stories-fetch/1.0"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except Exception as e:  # network hiccup: retry with backoff
            if attempt == 3:
                raise
            print(f"  retry {url}: {e}", file=sys.stderr)
            time.sleep(2 ** attempt)


def clean(html):
    html = re.sub(r"<sup[^>]*>.*?</sup>", "", html or "", flags=re.S)
    html = re.sub(r"<br\s*/?>", "\n", html)
    html = re.sub(r"<[^>]+>", "", html)
    return re.sub(r"[ \t]+", " ", html).strip()


def main():
    if len(sys.argv) != 2 or not sys.argv[1].isdigit():
        sys.exit("usage: fetch_surah.py <surah number>")
    s = int(sys.argv[1])

    chapter = get(f"{API}/chapters/{s}?language=ar")["chapter"]
    chapter_en = get(f"{API}/chapters/{s}?language=en")["chapter"]
    count = chapter["verses_count"]

    texts = get(f"{API}/quran/verses/uthmani?chapter_number={s}")["verses"]
    trans = get(f"{API}/quran/translations/{TRANSLATION_ID}?chapter_number={s}")["translations"]
    if len(texts) != count or len(trans) != count:
        sys.exit(f"expected {count} ayat, got {len(texts)} texts / {len(trans)} translations")

    ayat = []
    for i in range(count):
        n = i + 1
        print(f"  tafsir {s}:{n}", file=sys.stderr)
        tafsir = get(f"{API}/tafsirs/{TAFSIR_ID}/by_ayah/{s}:{n}")["tafsir"]["text"]
        ayat.append({
            "n": n,
            "text": texts[i]["text_uthmani"],
            "translation_en": clean(trans[i]["text"]),
            "tafsir_muyassar": clean(tafsir),
        })
        time.sleep(0.15)

    empty = [a["n"] for a in ayat if not (a["text"] and a["translation_en"] and a["tafsir_muyassar"])]
    if empty:
        sys.exit(f"missing data for ayat {empty}")

    out = {
        "surah": s,
        "name_ar": chapter["name_arabic"],
        "name_en": chapter_en["name_simple"],
        "name_en_meaning": chapter_en["translated_name"]["name"],
        "revelation": chapter["revelation_place"],
        "verses_count": count,
        "sources": {
            "text": "Quran.com API (Uthmani script)",
            "translation": "Saheeh International (Quran.com API)",
            "tafsir": "التفسير الميسر (Quran.com API)",
        },
        "ayat": ayat,
    }
    path = ROOT / "data" / f"{s:02d}" / "quran.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"wrote {path.relative_to(ROOT)} ({count} ayat)")


if __name__ == "__main__":
    main()
