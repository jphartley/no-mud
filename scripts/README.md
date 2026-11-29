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

## indic-parler-tts (Apache-2.0 spoken TTS)

[indic-parler-tts](https://huggingface.co/ai4bharat/indic-parler-tts) is an open spoken voice from AI4Bharat. Sanskrit is one of its supported languages. The recommended Sanskrit speaker in the model card is Aryan. The Hugging Face repo is gated: accept the terms once, then put `HF_TOKEN` in the shell environment or in gitignored `.env.local`. The scripts read that token and never print it.

```sh
bash scripts/setup_indic_parler.sh
.cache/indic-parler/.venv/bin/python scripts/generate_indic_parler_clips.py
```

What that does:

1. Creates a Python 3.12 environment in `.cache/indic-parler/.venv` (gitignored).
2. Downloads the Apache-2.0 weights (`ai4bharat/indic-parler-tts`) into `.cache/indic-parler/model`, plus the small description tokenizer from `google/flan-t5-large` (tokenizer files only, not that model's weights).
3. Renders each litmus item with one fixed speaker description and encodes a mono `.mp3` under `content/audio/audition/indic-parler/`.
4. Marks those clips `available` in `content/audio/audition-manifest.json`. A silent item stays `unavailable` with a reason. Nothing is swapped in from another voice.

`uv` is required, and so is `ffmpeg`. The pip installs use `uv pip --system-certs` because a stock `uv` trust store failed against PyPI on the machine that first ran the Vāgdhenu setup.

The speaker description, recorded in the manifest, is: "Aryan speaks slowly in a clear, calm voice. The recording is very clear audio, studio quality, and very close, with zero background noise." Inference tries Apple silicon MPS (Metal) and falls back to CPU if a PyTorch operation is unsupported there. The weights are about 3.8 GB and can be deleted after the clips exist.

## Starter pack (Vāgdhenu)

The 2026-11-29 listen locked Vāgdhenu as the single starter voice. It is a placeholder: none of the auditioned tools was close to good enough. The joint notes are in `kb/script/litmus-ear-check.md`.

```sh
.cache/vagdhenu/.venv/bin/python scripts/build_starter_audio.py
```

What that does:

1. Copies the five litmus clips already accepted for `क`, `म`, `कमल`, `देव`, and `योग`.
2. Renders the other starter items with the prose reference (`gadya`), seed 60. A silent single saying is repeated three times. If that is still silent, seeds 64, 68, and 72 are tried. Isolated `अ` (*a*, the short vowel) is left as a gap with a reason. The short vowel is carried by `कमल`, `वन`, `जल`, `गज`, and `पद`. An `.mp3` already on disk is kept.
3. Encodes mono `.mp3` files under `content/audio/starter/` and writes `content/audio/starter-manifest.json`.

`ffmpeg` is required. The script uses the environment created by `scripts/setup_vagdhenu_mlx.sh`.
