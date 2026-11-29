#!/usr/bin/env python3
"""Render the 48-item starter pack with Vāgdhenu and write its manifest.

Run with the Vāgdhenu environment:

    .cache/vagdhenu/.venv/bin/python scripts/build_starter_audio.py

The voice rule was locked on 2026-11-29: Vāgdhenu is the single starter voice,
and it is a placeholder. Isolated अ (short a) is not rendered. A single saying
is kept when it is audible. When one saying is silent, the same text is said
three times. Clips already accepted in the litmus listen are copied, not
rendered again. An mp3 already on disk is kept, so a rerun does not repeat a
finished clip. The manifest is written only when every item except अ has a clip.
"""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / ".cache" / "vagdhenu"
MODEL = CACHE / "models" / "mlx"
OUT_DIR = ROOT / "content" / "audio" / "starter"
WAV_DIR = CACHE / "starter-wav"
MANIFEST_PATH = ROOT / "content" / "audio" / "starter-manifest.json"
AUDITION_DIR = ROOT / "content" / "audio" / "audition" / "vagdhenu"
METER = "gadya"
AUDIBLE_RMS = 0.02
# Seed 60 is the locked render. Each call also tries the next three seeds internally.
# 64, 68, and 72 are only used when 60 and its triple are still silent.
SEEDS = (60, 64, 68, 72)
REUSE_FROM_LITMUS = {"ka", "ma", "kamala", "deva", "yoga"}

# id, devanagari, iast, category, gloss, example item ids
ITEMS: list[tuple[str, str, str, str, str | None, list[str]]] = [
    ("a", "अ", "a", "vowel", None, ["kamala", "vana", "jala", "gaja", "pada"]),
    ("aa", "आ", "ā", "vowel", None, ["tara"]),
    ("i", "इ", "i", "vowel", None, ["muni"]),
    ("ii", "ई", "ī", "vowel", None, ["nadi"]),
    ("u", "उ", "u", "vowel", None, ["guru"]),
    ("uu", "ऊ", "ū", "vowel", None, ["puja"]),
    ("e", "ए", "e", "vowel", None, ["deva"]),
    ("o", "ओ", "o", "vowel", None, ["yoga"]),
    ("ka", "क", "ka", "consonant", None, []),
    ("ga", "ग", "ga", "consonant", None, []),
    ("ja", "ज", "ja", "consonant", None, []),
    ("ta", "त", "ta", "consonant", None, []),
    ("da", "द", "da", "consonant", None, []),
    ("na", "न", "na", "consonant", None, []),
    ("pa", "प", "pa", "consonant", None, []),
    ("ma", "म", "ma", "consonant", None, []),
    ("ya", "य", "ya", "consonant", None, []),
    ("ra", "र", "ra", "consonant", None, []),
    ("la", "ल", "la", "consonant", None, []),
    ("va", "व", "va", "consonant", None, []),
    ("sa", "स", "sa", "consonant", None, []),
    ("kaa", "का", "kā", "matra", None, []),
    ("ki", "कि", "ki", "matra", None, []),
    ("kii", "की", "kī", "matra", None, []),
    ("ku", "कु", "ku", "matra", None, []),
    ("kuu", "कू", "kū", "matra", None, []),
    ("ke", "के", "ke", "matra", None, []),
    ("ko", "को", "ko", "matra", None, []),
    ("kamala", "कमल", "kamala", "word", "lotus", []),
    ("vana", "वन", "vana", "word", "forest", []),
    ("jala", "जल", "jala", "word", "water", []),
    ("gaja", "गज", "gaja", "word", "elephant", []),
    ("pada", "पद", "pada", "word", "step, word", []),
    ("tara", "तारा", "tārā", "word", "star", []),
    ("mala", "माला", "mālā", "word", "garland", []),
    ("nadi", "नदी", "nadī", "word", "river", []),
    ("muni", "मुनि", "muni", "word", "sage", []),
    ("puja", "पूजा", "pūjā", "word", "worship", []),
    ("deva", "देव", "deva", "word", "god", []),
    ("yoga", "योग", "yoga", "word", "union, practice", []),
    ("guru", "गुरु", "guru", "word", "teacher", []),
    ("gita", "गीता", "gītā", "word", "song", []),
    ("veda", "वेद", "veda", "word", "the Veda, sacred knowledge", []),
    ("asana", "आसन", "āsana", "word", "seat, posture", []),
    ("eka", "एक", "eka", "word", "one", []),
    ("rama", "राम", "rāma", "word", "Rāma", []),
    ("maya", "माया", "māyā", "word", "creative power, illusion", []),
    ("seva", "सेवा", "sevā", "word", "service", []),
]

VOICE_RULE = (
    "Vāgdhenu is the single starter voice. This is a placeholder: the 2026-11-29 listen "
    "found that none of the auditioned tools is close to good enough, and the voice must "
    "be revisited. Isolated अ has no clip; the short a is heard in कमल, वन, जल, गज, and पद. "
    "A single saying is used when it is audible. When one saying is silent, the same text "
    "is said three times."
)
SHORT_A_REASON = (
    "Vāgdhenu rendered isolated अ as silence, including when the letter was said three times. "
    "indic-parler-tts rendered it as a long aaaa. The short a is heard in the example words "
    "कमल, वन, जल, गज, and पद."
)


def fail(message: str) -> None:
    print(message, file=sys.stderr)
    raise SystemExit(1)


def encode_mp3(wav: Path, mp3: Path) -> None:
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        fail("ffmpeg is required to encode mp3 clips.")
    mp3.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            ffmpeg,
            "-y",
            "-i",
            str(wav),
            "-ac",
            "1",
            "-ar",
            "44100",
            "-codec:a",
            "libmp3lame",
            "-b:a",
            "96k",
            str(mp3),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def render_audible(renderer, text: str):
    import numpy as np

    for seed in SEEDS:
        for repeat in (1, 3):
            spoken = text if repeat == 1 else f"{text} {text} {text}"
            sample_rate, audio = renderer.render_one(spoken, METER, seed=seed, no_sandhi=True)
            audio = np.asarray(audio, dtype=np.float32)
            rms = float(np.sqrt((audio**2).mean())) if audio.size else 0.0
            print(f"  {spoken} seed {seed}: rms={rms:.3f}", flush=True)
            if rms >= AUDIBLE_RMS:
                return sample_rate, audio, repeat == 3
    return None


def manifest_item(row: tuple[str, str, str, str, str | None, list[str]], saved: dict[str, str]) -> dict:
    item_id, devanagari, iast, category, gloss, examples = row
    entry: dict = {
        "id": item_id,
        "devanagari": devanagari,
        "iast": iast,
        "category": category,
        "gloss": gloss,
        "sourceId": None if item_id == "a" else "vagdhenu",
    }
    if examples:
        entry["exampleItemIds"] = examples
    if item_id == "a":
        entry["unavailableReason"] = SHORT_A_REASON
        return entry
    entry["file"] = saved[item_id]
    if item_id in REUSE_FROM_LITMUS:
        entry["notes"] = "Same clip accepted in the 2026-11-29 litmus listen."
    return entry


def main() -> None:
    if len(ITEMS) != 48:
        fail(f"The starter list must have 48 items, found {len(ITEMS)}.")
    if not (MODEL / "dit.safetensors").is_file():
        fail("MLX weights are missing. Run scripts/setup_vagdhenu_mlx.sh first.")
    sys.path.insert(0, str(CACHE / "src"))
    try:
        from vagdhenu_mlx import Renderer
    except ImportError as error:
        fail(
            "Could not import vagdhenu_mlx. Run this script with "
            ".cache/vagdhenu/.venv/bin/python.\n"
            f"Import error: {error}"
        )

    import soundfile as sf

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    WAV_DIR.mkdir(parents=True, exist_ok=True)
    renderer = None
    saved: dict[str, str] = {}

    for row in ITEMS:
        item_id, devanagari, _iast, _category, _gloss, _examples = row
        if item_id == "a":
            print(f"{item_id}: gap, no clip")
            continue
        mp3 = OUT_DIR / f"{item_id}.mp3"
        if mp3.is_file() and mp3.stat().st_size > 0:
            saved[item_id] = f"starter/{item_id}.mp3"
            print(f"{item_id}: kept existing {mp3.name}")
            continue
        audition = AUDITION_DIR / f"{item_id}.mp3"
        if item_id in REUSE_FROM_LITMUS and audition.is_file() and audition.stat().st_size > 0:
            shutil.copyfile(audition, mp3)
            saved[item_id] = f"starter/{item_id}.mp3"
            print(f"{item_id}: copied litmus clip -> {mp3.name}")
            continue
        if renderer is None:
            print("Loading Vāgdhenu…")
            renderer = Renderer(str(MODEL))
        rendered = render_audible(renderer, devanagari)
        if rendered is None:
            if mp3.exists():
                mp3.unlink()
            # Isolated vowels are the known failure mode. Keep going so a later
            # consonant, mātrā, or word is not thrown away, but do not invent a clip.
            if row[3] == "vowel":
                print(f"{item_id}: silence. No starter clip was written for {devanagari}.")
                continue
            fail(f"{item_id}: silence. No starter clip was written for {devanagari}.")
        sample_rate, audio, tripled = rendered
        wav = WAV_DIR / f"{item_id}.wav"
        sf.write(wav, audio, sample_rate)
        encode_mp3(wav, mp3)
        if not mp3.is_file() or mp3.stat().st_size == 0:
            fail(f"{item_id}: encoded mp3 is missing or empty.")
        saved[item_id] = f"starter/{item_id}.mp3"
        repeat = ", said three times" if tripled else ""
        print(f"{item_id}: {audio.size / sample_rate:.1f}s{repeat} -> {mp3.name}")

    missing = [row[0] for row in ITEMS if row[0] != "a" and row[0] not in saved]
    if missing:
        fail(
            "No starter manifest written. These items are still silent after "
            f"one saying and three sayings: {', '.join(missing)}."
        )

    manifest = {
        "voiceRule": VOICE_RULE,
        "sources": [
            {
                "id": "vagdhenu",
                "name": "Vāgdhenu",
                "sourceUrl": "https://github.com/prathoshap/vagdhenu",
                "license": "Apache-2.0",
                "appStoreSafe": True,
                "method": (
                    "Pre-rendered with the official Apple-silicon MLX backend "
                    "(prose meter gadya). A single saying is kept when it is audible; "
                    "otherwise the same Devanagari is said three times. Encoded to mono "
                    "44.1 kHz 96 kbps mp3. See scripts/build_starter_audio.py."
                ),
                "notes": (
                    "Apache-2.0 code and weights from Prof. Prathosh (IISc). The vocoder "
                    "derives from NVIDIA BigVGAN-v2 (MIT); keep that attribution. "
                    "Placeholder voice from the 2026-11-29 listen: none of the auditioned "
                    "tools is close to good enough, so this voice must be revisited."
                ),
            }
        ],
        "items": [manifest_item(row, saved) for row in ITEMS],
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    total = sum(path.stat().st_size for path in OUT_DIR.glob("*.mp3"))
    print(f"Wrote {MANIFEST_PATH.relative_to(ROOT)} with {len(saved)} clips, {total / 1_000_000:.2f} MB.")


if __name__ == "__main__":
    main()
