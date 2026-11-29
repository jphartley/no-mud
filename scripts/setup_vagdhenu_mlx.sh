#!/usr/bin/env bash
# One-time Apple-silicon setup for Vāgdhenu (Apache-2.0 Sanskrit TTS).
# Downloads the public weights and converts them to MLX safetensors.
# Python 3.12 is required. The system Python may be newer (3.15 on this machine)
# and is not a supported target for the torch conversion step.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cache="$root/.cache/vagdhenu"
cd "$root"

if ! command -v uv >/dev/null 2>&1; then
  echo "uv is required (https://docs.astral.sh/uv/). Install it, then re-run." >&2
  exit 1
fi

uv python install 3.12
if [[ ! -d "$cache/.git" ]]; then
  git clone --depth 1 https://github.com/prathoshap/vagdhenu.git "$cache"
fi

uv venv "$cache/.venv" --python 3.12
# --system-certs avoids a local TLS failure against PyPI seen on some Macs.
uv pip install --system-certs --python "$cache/.venv/bin/python" \
  -r "$cache/requirements-mlx.txt" huggingface_hub

"$cache/.venv/bin/python" "$cache/scripts/download_weights.py"

if [[ ! -f "$cache/models/mlx/dit.safetensors" ]]; then
  uv venv "$cache/.convert-venv" --python 3.12
  uv pip install --system-certs --python "$cache/.convert-venv/bin/python" \
    torch safetensors numpy
  PYTHONPATH="$cache/src" "$cache/.convert-venv/bin/python" -m vagdhenu_mlx.convert \
    --voice "$cache/models/voice_steer_ema_2026-06-17.pt" \
    --vocoder "$cache/models/voc_bigvgan_EMA_2026-06-11.pth" \
    --vocab "$cache/models/vocab.txt" \
    --out "$cache/models/mlx"
fi

echo "Vāgdhenu MLX weights are ready in $cache/models/mlx"
echo "Next: $cache/.venv/bin/python scripts/generate_vagdhenu_clips.py"
