#!/usr/bin/env python3
"""Render the Slice 0 litmus set with Vāgdhenu and store mono mp3 clips.

Run after scripts/setup_vagdhenu_mlx.sh, with that environment's Python:

    .cache/vagdhenu/.venv/bin/python scripts/generate_vagdhenu_clips.py

The model is a chanting voice. Isolated letters use the prose reference
(`gadya`) so they are not forced into a verse meter. Clips can still sound
sung. That is the pipeline this bench is here to judge.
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
MANIFEST = ROOT / "content" / "audio" / "audition-manifest.json"
OUT_DIR = ROOT / "content" / "audio" / "audition" / "vagdhenu"
WAV_DIR = CACHE / "litmus-wav"
CANDIDATE = "vagdhenu"
METER = "gadya"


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


def main() -> None:
    if not (MODEL / "dit.safetensors").is_file():
        fail(
            "MLX weights are missing. Run scripts/setup_vagdhenu_mlx.sh first, "
            f"expected {MODEL / 'dit.safetensors'}."
        )
    sys.path.insert(0, str(CACHE / "src"))
    try:
        from vagdhenu_mlx import Renderer
    except ImportError as error:
        fail(
            "Could not import vagdhenu_mlx. Run this script with "
            ".cache/vagdhenu/.venv/bin/python.\n"
            f"Import error: {error}"
        )

    import numpy as np
    import soundfile as sf

    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    items = manifest["items"]
    renderer = Renderer(str(MODEL))
    WAV_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    audible_rms = 0.02

    rendered: dict[str, dict[str, str]] = {}
    for item in items:
        text = item["devanagari"]
        spoken = text
        sample_rate, audio = renderer.render_one(spoken, METER, seed=60, no_sandhi=True)
        audio = np.asarray(audio, dtype=np.float32)
        rms = float(np.sqrt((audio**2).mean())) if audio.size else 0.0
        tripled = False
        if rms < audible_rms:
            # A single akshara often comes back as silence from this chant model.
            # Saying it three times is still the same Sanskrit letter, not a Hindi substitute.
            spoken = f"{text} {text} {text}"
            sample_rate, audio = renderer.render_one(spoken, METER, seed=60, no_sandhi=True)
            audio = np.asarray(audio, dtype=np.float32)
            rms = float(np.sqrt((audio**2).mean())) if audio.size else 0.0
            tripled = True
        if rms < audible_rms:
            print(f"{item['id']}: silence (rms {rms:.5f}), left unavailable")
            continue
        wav = WAV_DIR / f"{item['id']}.wav"
        mp3 = OUT_DIR / f"{item['id']}.mp3"
        sf.write(wav, audio, sample_rate)
        encode_mp3(wav, mp3)
        rendered[item["id"]] = {
            "file": f"audition/vagdhenu/{item['id']}.mp3",
            "notes": (
                "Said three times. Saying it once came out silent, "
                "so the clip repeats the same Devanagari."
                if tripled
                else ""
            ),
        }
        print(f"{item['id']}: {audio.size / sample_rate:.1f}s rms={rms:.3f} -> {mp3.name}")

    silence_reason = (
        "Vāgdhenu rendered this as silence, both once and said three times. "
        "This chant model does not voice the isolated letter. No other voice was substituted."
    )
    for clip in manifest["clips"]:
        if clip.get("candidateId") != CANDIDATE:
            continue
        saved = rendered.get(clip["itemId"])
        if not saved:
            clip["status"] = "unavailable"
            clip["reason"] = silence_reason
            clip.pop("file", None)
            clip.pop("notes", None)
            continue
        clip["status"] = "available"
        clip["file"] = saved["file"]
        clip.pop("reason", None)
        if saved["notes"]:
            clip["notes"] = saved["notes"]
        else:
            clip.pop("notes", None)

    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Updated {MANIFEST.relative_to(ROOT)} with {len(rendered)} Vāgdhenu clips.")


if __name__ == "__main__":
    main()
