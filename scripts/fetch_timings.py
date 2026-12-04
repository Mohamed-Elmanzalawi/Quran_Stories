#!/usr/bin/env python3
"""Fetch word timings of Abdul Basit's murattal recitation from Quran.com.

Usage:
    python3 scripts/fetch_timings.py 24

Writes data/<NN>/timings.json: for every ayah, the moment each word starts,
as a fraction of the ayah's recitation (0 = start, 1 = end). Fractions are used
instead of milliseconds so the timings also fit the per-ayah files the site plays.
The surah page uses them to show each phrase of the animation as it is recited.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fetch_surah import get, ROOT  # noqa: E402

RECITER_ID = 2  # AbdulBaset AbdulSamad, murattal (same reciter as EveryAyah's Abdul_Basit_Murattal)


def main():
    surah = int(sys.argv[1]) if len(sys.argv) > 1 else 24
    url = f"https://api.qurancdn.com/api/qdc/audio/reciters/{RECITER_ID}/audio_files?chapter={surah}&segments=true"
    data = get(url)["audio_files"][0]
    out = {}
    for v in data["verse_timings"]:
        n = int(v["verse_key"].split(":")[1])
        t0, t1 = v["timestamp_from"], v["timestamp_to"]
        span = max(1, t1 - t0)
        starts = {}
        for seg in v["segments"]:
            if len(seg) >= 3:
                starts.setdefault(int(seg[0]), seg[1])
        out[str(n)] = [round((starts[w] - t0) / span, 3) for w in sorted(starts)]
    path = ROOT / "data" / f"{surah:02d}" / "timings.json"
    path.write_text(json.dumps(out, separators=(",", ":")), encoding="utf-8")
    print(f"wrote {path} ({len(out)} ayat)")


if __name__ == "__main__":
    main()
