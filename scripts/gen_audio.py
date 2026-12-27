"""Gera clipes MP3 neurais em árabe (ar-SA-HamedNeural) via edge-tts e cria js/audio-map.js."""
import asyncio
import hashlib
import json
import os
import re
import subprocess
import sys

ROOT = r"G:\Meu Drive\Hub Arabe"
AUDIO_DIR = os.path.join(ROOT, "audio")
MAP_PATH = os.path.join(ROOT, "js", "audio-map.js")
VOICE = "ar-SA-HamedNeural"
HARAKAT_RE = re.compile(r"[\u064B-\u065F\u0670\u0640\u200D]")
AR_CHAR_RE = re.compile(r"[\u0621-\u064A]")


def strip_harakat(s: str) -> str:
    return HARAKAT_RE.sub("", s or "").strip()


def clean_phrase(s: str) -> str:
    s = str(s or "").strip()
    # Ignora placeholders ou símbolos sem conteúdo árabe
    if not s or s in ("؟", "?", "—", "…") or not AR_CHAR_RE.search(s):
        return ""
    # Remove anotações entre parênteses como (٠)
    s = re.sub(r"\([^)]*\)", "", s).strip()
    # Se tiver "/" pega só a primeira parte para pronúncia natural
    if " / " in s:
        s = s.split(" / ")[0].strip()
    return s


def collect_phrases() -> tuple[list[str], dict[str, str]]:
    node_script = r"""
const vm = require('vm'), fs = require('fs'), path = require('path');
const root = process.argv[1];
global.window = global;
global.document = { getElementById: () => null, querySelectorAll: () => [], addEventListener: () => {} };
global.localStorage = { getItem: () => null, setItem(){}, removeItem(){} };
['js/data-alphabet.js','js/core.js','js/culture.js','js/units-sec1.js','js/units-sec2.js','js/units-sec3.js','js/practice-hub.js','js/lesson-engine.js'].forEach(f => {
  vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'));
});
const out = new Set();
const letterOverrides = {};
const add = s => { if (s && typeof s === 'string') out.add(s.trim()); };
AR_LETTERS.forEach(l => {
  if (l.soundAr) { add(l.soundAr); letterOverrides[l.ar] = l.soundAr; }
  add(l.ex.ar);
});
AR_VOCAB.forEach(v => { add(v.ar); });
AR_COGNATES.forEach(c => add(c.ar));
AR_PROVERBS.forEach(p => add(p.ar));
if (typeof AR_DIALECT_MAP !== 'undefined') AR_DIALECT_MAP.forEach(d => add(d.msa));
AR_ROOTS.forEach(r => r.words.forEach(w => add(w.ar)));
UNITS.forEach(u => u.lessons.forEach(l => {
  if (l.intro) add(l.intro.ar);
  (l.steps || []).forEach(s => {
    if (s.ar && s.ar !== '؟') add(s.ar);
    (s.breakdown || []).forEach(b => { if (b.ar) add(b.ar); });
  });
}));
AR_STORIES.forEach(st => st.lines.forEach(ln => { if (ln.ar) add(ln.ar); }));
if (typeof WORD_BANK_DATA !== 'undefined') WORD_BANK_DATA.forEach(w => { if (w.ar) add(w.ar); });
if (typeof SPOT_WORDS !== 'undefined') SPOT_WORDS.forEach(w => { if (w.word) add(w.word); });
['مَاءٌ','أَبٌ','إِلَى','سُؤَالٌ','عَائِلَةٌ','لا','مَدِينَةٌ','عَلَى','بَ','بِ','بُ','مَكْتَبٌ','مُعَلِّمٌ','شُكْرًا','بَيْتٍ','كِتَابٌ','آ','صِفْرٌ','وَاحِدٌ','اِثْنَانِ','ثَلَاثَةٌ','أَرْبَعَةٌ','خَمْسَةٌ','سِتَّةٌ','سَبْعَةٌ','ثَمَانِيَةٌ','تِسْعَةٌ'].forEach(add);
console.log(JSON.stringify({ list: [...out], letterOverrides }));
"""
    res = subprocess.run(["node", "-e", node_script, ROOT], capture_output=True, text=True, check=True, encoding="utf-8")
    data = json.loads(res.stdout.strip())
    raw_list = data["list"]
    overrides = data["letterOverrides"]
    seen = {}
    for raw in raw_list:
        cleaned = clean_phrase(raw)
        if not cleaned:
            continue
        if cleaned not in seen:
            seen[cleaned] = raw
    return list(seen.keys()), overrides


def file_id_for(text: str) -> str:
    h = hashlib.sha1(text.encode("utf-8")).hexdigest()[:10]
    return f"a_{h}.mp3"


async def gen_one(sem, edge_tts, text: str, fname: str):
    out_path = os.path.join(AUDIO_DIR, fname)
    if os.path.exists(out_path) and os.path.getsize(out_path) > 500:
        return True
    async with sem:
        for attempt in range(3):
            try:
                tts_text = text.replace("·", "، ").replace("  ", " ").strip()
                comm = edge_tts.Communicate(tts_text, VOICE, rate="-8%")
                await comm.save(out_path)
                if os.path.exists(out_path) and os.path.getsize(out_path) > 400:
                    return True
            except Exception as exc:
                if attempt == 2:
                    print(f"FAIL [{text}]: {exc}", file=sys.stderr)
                    return False
                await asyncio.sleep(1.0 * (attempt + 1))
    return False


async def main():
    import edge_tts

    os.makedirs(AUDIO_DIR, exist_ok=True)
    phrases, letter_overrides = collect_phrases()
    print(f"Collected {len(phrases)} unique Arabic clips to ensure.")
    sem = asyncio.Semaphore(5)
    tasks = []
    mapping = {}
    for text in phrases:
        fname = file_id_for(text)
        mapping[text] = f"audio/{fname}"
        plain = strip_harakat(text)
        if plain and plain not in mapping:
            mapping[plain] = f"audio/{fname}"
        tasks.append(gen_one(sem, edge_tts, text, fname))

    # Garante que toda letra isolada (ا، ب، ع، و...) toque o som fonético aberto limpo (soundAr)
    for iso_char, sound_ar in letter_overrides.items():
        fname = file_id_for(sound_ar)
        mapping[iso_char] = f"audio/{fname}"
        mapping[sound_ar] = f"audio/{fname}"

    results = await asyncio.gather(*tasks)
    ok = sum(1 for r in results if r)
    print(f"Generated/verified {ok}/{len(results)} MP3 clips in {AUDIO_DIR}")

    # Remove keys whose file failed
    clean_map = {}
    for k, rel in mapping.items():
        full = os.path.join(ROOT, rel.replace("/", os.sep))
        if os.path.exists(full) and os.path.getsize(full) > 400:
            clean_map[k] = rel

    with open(MAP_PATH, "w", encoding="utf-8") as f:
        f.write("// Mapa de áudio neural árabe (gerado via scripts/gen_audio.py — edge-tts ar-SA-HamedNeural)\n")
        f.write("const AR_AUDIO_MAP = ")
        json.dump(clean_map, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print(f"Wrote {MAP_PATH} with {len(clean_map)} lookup keys.")


if __name__ == "__main__":
    asyncio.run(main())
