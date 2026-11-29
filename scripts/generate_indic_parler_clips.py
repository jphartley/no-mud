#!/usr/bin/env python3
"""Render the Slice 0 litmus set with indic-parler-tts and store mono mp3 clips.

Run after scripts/setup_indic_parler.sh, with that environment's Python:

    .cache/indic-parler/.venv/bin/python scripts/generate_indic_parler_clips.py

The speaker description is fixed so every clip uses the same Sanskrit voice.
A silent item stays unavailable. This script does not substitute another voice.
"""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / ".cache" / "indic-parler"
MODEL_DIR = CACHE / "model"
TOKENIZER_DIR = CACHE / "flan-t5-large"
MANIFEST = ROOT / "content" / "audio" / "audition-manifest.json"
OUT_DIR = ROOT / "content" / "audio" / "audition" / "indic-parler"
WAV_DIR = CACHE / "litmus-wav"
CANDIDATE = "indic-parler"
SPEAKER_DESCRIPTION = (
    "Aryan speaks slowly in a clear, calm voice. "
    "The recording is very clear audio, studio quality, and very close, with zero background noise."
)
AUDIBLE_PEAK = 0.01
AUDIBLE_RMS = 0.005
SEED = 60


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


def trim_edges(audio, sample_rate: int):
    """Drop long quiet edges. Keep a short pad so the vowel onset and release stay."""
    import numpy as np

    if audio.size == 0:
        return audio
    magnitude = np.abs(audio)
    peak = float(magnitude.max())
    if peak <= 0:
        return audio
    cutoff = max(0.005, peak * 0.02)
    voiced = np.flatnonzero(magnitude >= cutoff)
    if voiced.size == 0:
        return audio
    front_pad = int(sample_rate * 0.08)
    tail_pad = int(sample_rate * 0.18)
    start = max(0, int(voiced[0]) - front_pad)
    end = min(audio.size, int(voiced[-1]) + tail_pad)
    return audio[start:end]


def prepare_audio(raw, sample_rate: int):
    import numpy as np

    audio = np.asarray(raw, dtype=np.float32).reshape(-1)
    peak = float(np.max(np.abs(audio))) if audio.size else 0.0
    rms = float(np.sqrt(np.mean(audio**2))) if audio.size else 0.0
    if peak < AUDIBLE_PEAK or rms < AUDIBLE_RMS:
        return None, peak, rms
    trimmed = trim_edges(audio, sample_rate)
    trimmed_peak = float(np.max(np.abs(trimmed))) if trimmed.size else 0.0
    if trimmed_peak <= 0 or trimmed.size < int(sample_rate * 0.05):
        return None, peak, rms
    trimmed = trimmed * (0.9 / trimmed_peak)
    return trimmed, peak, rms


def choose_device(torch) -> str:
    if torch.backends.mps.is_available():
        return "mps"
    return "cpu"


def move_model(model, device: str):
    try:
        model.to(device)
        return device
    except Exception as error:
        if device == "cpu":
            raise
        print(
            f"Could not move the model to MPS ({error.__class__.__name__}). Using CPU.",
            file=sys.stderr,
        )
        model.to("cpu")
        return "cpu"


def synthesize(model, tokenizer, description_tokenizer, text: str, device: str, torch):
    torch.manual_seed(SEED)
    if device == "mps":
        torch.mps.manual_seed(SEED)
    description = description_tokenizer(SPEAKER_DESCRIPTION, return_tensors="pt").to(device)
    prompt = tokenizer(text, return_tensors="pt").to(device)
    with torch.inference_mode():
        audio = model.generate(
            input_ids=description.input_ids,
            attention_mask=description.attention_mask,
            prompt_input_ids=prompt.input_ids,
            prompt_attention_mask=prompt.attention_mask,
        )
    return audio.detach().float().cpu().numpy().squeeze()


def ensure_candidate(manifest: dict, device: str) -> None:
    method = (
        "Pre-rendered locally with ai4bharat/indic-parler-tts (Apache-2.0). "
        f'Speaker description: "{SPEAKER_DESCRIPTION}" '
        f"Device used for this render: {device}. "
        "Quiet edges trimmed, then peak-normalized to 0.9, then encoded to mono "
        "44.1 kHz 96 kbps mp3. See scripts/generate_indic_parler_clips.py."
    )
    notes = (
        "Apache-2.0 spoken TTS from AI4Bharat and the Hugging Face audio team. "
        "Sanskrit's recommended speaker in the model card is Aryan, so every clip uses that voice. "
        "The web app does not call Hugging Face; these clips are static files."
    )
    for candidate in manifest["candidates"]:
        if candidate.get("id") == CANDIDATE:
            candidate["name"] = "indic-parler-tts"
            candidate["sourceUrl"] = "https://huggingface.co/ai4bharat/indic-parler-tts"
            candidate["license"] = "Apache-2.0"
            candidate["appStoreSafe"] = True
            candidate["method"] = method
            candidate["notes"] = notes
            return
    manifest["candidates"].append(
        {
            "id": CANDIDATE,
            "name": "indic-parler-tts",
            "sourceUrl": "https://huggingface.co/ai4bharat/indic-parler-tts",
            "license": "Apache-2.0",
            "appStoreSafe": True,
            "method": method,
            "notes": notes,
        }
    )


def refresh_human_note(manifest: dict) -> None:
    stale = (
        "indic-parler-tts (Apache-2.0) was the fallback second voice, "
        "but the Hugging Face repo is gated and was not downloaded."
    )
    replacement = (
        "indic-parler-tts is a separate candidate on this bench, "
        "not a substitute inside this human-recording set."
    )
    for candidate in manifest["candidates"]:
        notes = candidate.get("notes") or ""
        if stale in notes:
            candidate["notes"] = notes.replace(stale, replacement)


def write_clips(manifest: dict, rendered: dict[str, str]) -> None:
    silence_reason = (
        "indic-parler-tts rendered this item as silence. "
        "No other voice was substituted."
    )
    existing = {
        (clip["itemId"], clip["candidateId"]): clip
        for clip in manifest["clips"]
        if clip.get("candidateId") != CANDIDATE
    }
    clips = []
    for item in manifest["items"]:
        for candidate in manifest["candidates"]:
            if candidate["id"] == CANDIDATE:
                saved = rendered.get(item["id"])
                if saved:
                    clips.append(
                        {
                            "itemId": item["id"],
                            "candidateId": CANDIDATE,
                            "status": "available",
                            "file": saved,
                        }
                    )
                else:
                    clips.append(
                        {
                            "itemId": item["id"],
                            "candidateId": CANDIDATE,
                            "status": "unavailable",
                            "reason": silence_reason,
                        }
                    )
                continue
            clip = existing.get((item["id"], candidate["id"]))
            if clip:
                clips.append(clip)
    manifest["clips"] = clips


def main() -> None:
    weights = MODEL_DIR / "model.safetensors"
    if not weights.is_file():
        fail(
            "indic-parler-tts weights are missing. Run scripts/setup_indic_parler.sh first, "
            f"expected {weights}."
        )
    if not (TOKENIZER_DIR / "spiece.model").is_file():
        fail(
            "The description tokenizer is missing. Re-run scripts/setup_indic_parler.sh, "
            f"expected {TOKENIZER_DIR / 'spiece.model'}."
        )
    try:
        import soundfile as sf
        import torch
        from parler_tts import ParlerTTSForConditionalGeneration
        from transformers import AutoTokenizer
    except ImportError as error:
        fail(
            "Could not import parler_tts. Run this script with "
            ".cache/indic-parler/.venv/bin/python.\n"
            f"Import error: {error}"
        )

    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    print("Loading indic-parler-tts…")
    model = ParlerTTSForConditionalGeneration.from_pretrained(str(MODEL_DIR))
    tokenizer = AutoTokenizer.from_pretrained(str(MODEL_DIR))
    description_tokenizer = AutoTokenizer.from_pretrained(str(TOKENIZER_DIR))
    device = move_model(model, choose_device(torch))
    model.eval()
    sample_rate = int(model.config.sampling_rate)
    print(f"Ready on {device}, sample rate {sample_rate}")

    WAV_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    rendered: dict[str, str] = {}

    for item in manifest["items"]:
        text = item["devanagari"]
        try:
            raw = synthesize(model, tokenizer, description_tokenizer, text, device, torch)
        except Exception as error:
            if device != "mps":
                fail(f"{item['id']}: inference failed: {error.__class__.__name__}: {error}")
            print(
                f"MPS inference failed ({error.__class__.__name__}). Falling back to CPU.",
                file=sys.stderr,
            )
            device = move_model(model, "cpu")
            raw = synthesize(model, tokenizer, description_tokenizer, text, device, torch)

        audio, peak, rms = prepare_audio(raw, sample_rate)
        mp3 = OUT_DIR / f"{item['id']}.mp3"
        if audio is None:
            if mp3.exists():
                mp3.unlink()
            print(f"{item['id']}: silence (peak {peak:.5f}, rms {rms:.5f}), left unavailable")
            continue
        wav = WAV_DIR / f"{item['id']}.wav"
        sf.write(wav, audio, sample_rate)
        encode_mp3(wav, mp3)
        if not mp3.is_file() or mp3.stat().st_size == 0:
            fail(f"{item['id']}: encoded mp3 is missing or empty.")
        rendered[item["id"]] = f"audition/indic-parler/{item['id']}.mp3"
        duration = audio.size / sample_rate
        print(f"{item['id']}: {duration:.1f}s rms={rms:.3f} -> {mp3.name}")

    ensure_candidate(manifest, device)
    refresh_human_note(manifest)
    write_clips(manifest, rendered)
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Updated {MANIFEST.relative_to(ROOT)} with {len(rendered)} indic-parler-tts clips.")


if __name__ == "__main__":
    main()
