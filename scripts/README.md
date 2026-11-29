# Slice 0 audio scripts

These scripts produce the offline clips for the Audio Audition Bench. They do not run inside the web app. Generated mp3 files are what the lab plays.

Sanskrit terms below: *litmus set* means the short list of sounds and words used to judge a voice. *TTS* means text-to-speech. *IAST* means the accented Roman spelling of Sanskrit.

## Vāgdhenu (Apache-2.0 Sanskrit TTS)

[Vāgdhenu](https://github.com/prathoshap/vagdhenu) is an open chanting voice. On Apple silicon the official path is the MLX backend, which does not need NVIDIA CUDA. Use Python 3.12. Newer system Pythons (3.15 here) are outside what the torch conversion step supports.

```sh
bash scripts/setup_vagdhenu_mlx.sh
.cache/vagdhenu/.venv/bin/python scripts/generate_vagdhenu_clips.py
```

The generator's log stays empty until the process exits. A quiet process can still be rendering on the GPU. New clips show up under `.cache/vagdhenu/litmus-wav` while the log is still blank. Let it exit on its own.

What that does:

1. Clones the Vāgdhenu repo into `.cache/vagdhenu` (gitignored).
2. Downloads the Apache-2.0 weights from Hugging Face (`prathoshap/vagdhenu`).
3. Converts them once, in a throwaway Python 3.12 environment that has torch, to `.cache/vagdhenu/models/mlx`.
4. Renders each litmus item with the prose reference (`gadya` — ordinary speech rhythm, not a verse meter) and encodes a mono `.mp3` under `content/audio/audition/vagdhenu/`.
5. Marks those clips `available` in `content/audio/audition-manifest.json`.

`uv` is required, and so is `ffmpeg`. The pip installs use `uv pip --system-certs` because a stock `uv` trust store failed against PyPI on the machine that first ran this.

The voice is trained on metered chant, so a single letter may sound sung. The bench is meant to show that, not hide it. The vocoder derives from NVIDIA BigVGAN-v2 (MIT). Keep that attribution with the Apache-2.0 credit for Vāgdhenu.

A single letter often comes back silent. The script then says that same letter three times. If that is still silent, the manifest cell stays `unavailable` with a reason. It does not substitute a Hindi voice.

## Human recordings

The second candidate is an audit, not a generator. Bundle a clip only when the license is CC BY or CC0 (Creative Commons attribution, or public domain) and the speech is Sanskrit. Do not bundle CC BY-SA (share-alike): that license is a poor fit for a future iOS App Store binary, which is the bar in `technical-strategy.md`.

Checked on 2026-11-28:

- Wikimedia Commons category [Sanskrit pronunciation](https://commons.wikimedia.org/wiki/Category:Sanskrit_pronunciation), with the license read off each file.
- Sanskrit Wiktionary and English Wiktionary for the twelve litmus items.
- A Commons search that found Lingua Libre clips of कमल. Those are tagged Hindi (`hin`) or Marathi, so they were not bundled.

The one match is public-domain [File:Sa-ऋ.oga](https://commons.wikimedia.org/wiki/File:Sa-%E0%A4%8B.oga), described there as the pronunciation of the Sanskrit vowel ऋ. It is about 0.2 seconds. It is stored as `content/audio/audition/wikimedia-human/r.mp3`. Every other litmus item stays `unavailable` with that reason.

## indic-parler-tts

Human coverage is 1 of 12, and Vāgdhenu is weak on isolated letters, so the design names [indic-parler-tts](https://huggingface.co/ai4bharat/indic-parler-tts) (Apache-2.0) as the optional third voice. On 2026-11-28 that Hugging Face repo was gated: a download returns 401 until someone accepts the terms and sets `HF_TOKEN`. No clips from it are bundled. Re-run a small downloader once access is granted, then add a `indic-parler` candidate to `content/audio/audition-manifest.json`.
