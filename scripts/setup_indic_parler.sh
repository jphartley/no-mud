#!/usr/bin/env bash
# One-time setup for indic-parler-tts (Apache-2.0 spoken TTS from AI4Bharat).
# Creates a Python 3.12 virtual environment and downloads the model weights
# into gitignored .cache/indic-parler/. The web app never calls Hugging Face.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cache="$root/.cache/indic-parler"
cd "$root"

if ! command -v uv >/dev/null 2>&1; then
  echo "uv is required (https://docs.astral.sh/uv/). Install it, then re-run." >&2
  exit 1
fi

load_hf_token() {
  if [[ -n "${HF_TOKEN:-}" ]]; then
    return 0
  fi
  local envfile="$root/.env.local"
  if [[ ! -f "$envfile" ]]; then
    echo "HF_TOKEN is missing. Export it, or add it to .env.local (that file stays gitignored)." >&2
    exit 1
  fi
  local line value
  line="$(grep -E '^[[:space:]]*(export[[:space:]]+)?HF_TOKEN=' "$envfile" | tail -n 1 || true)"
  if [[ -z "$line" ]]; then
    echo "HF_TOKEN is missing from .env.local." >&2
    exit 1
  fi
  value="${line#*=}"
  value="${value#"${value%%[![:space:]]*}"}"
  value="${value%"${value##*[![:space:]]}"}"
  if [[ "$value" == \"*\" && "$value" == *\" ]]; then
    value="${value:1:${#value}-2}"
  elif [[ "$value" == \'*\' && "$value" == *\' ]]; then
    value="${value:1:${#value}-2}"
  fi
  if [[ -z "$value" ]]; then
    echo "HF_TOKEN is empty." >&2
    exit 1
  fi
  export HF_TOKEN="$value"
}

load_hf_token

uv python install 3.12
uv venv "$cache/.venv" --python 3.12
# --system-certs avoids a local TLS failure against PyPI seen on some Macs.
# sentencepiece 0.2 needs protobuf's runtime_version module. parler-tts only asks
# for protobuf>=4, which can resolve to 4.25 and then fail at tokenizer load.
uv pip install --system-certs --python "$cache/.venv/bin/python" \
  "git+https://github.com/huggingface/parler-tts.git" \
  "protobuf>=5.29.1" \
  soundfile

HF_HUB_DISABLE_TELEMETRY=1 "$cache/.venv/bin/python" - <<'PY'
import os
import sys
from pathlib import Path

from huggingface_hub import snapshot_download

root = Path.cwd()
cache = root / ".cache" / "indic-parler"
token = os.environ.get("HF_TOKEN", "")
weights = cache / "model" / "model.safetensors"
expected_bytes = 3_751_321_772


def fail(message: str) -> None:
    if token:
        message = message.replace(token, "[redacted]")
    print(message, file=sys.stderr)
    raise SystemExit(1)


def download(repo_id: str, local_dir: Path, allow_patterns: list[str] | None = None) -> None:
    local_dir.mkdir(parents=True, exist_ok=True)
    try:
        snapshot_download(
            repo_id=repo_id,
            local_dir=str(local_dir),
            token=token,
            allow_patterns=allow_patterns,
        )
    except Exception as error:
        fail(f"Could not download {repo_id}: {error}")


if weights.is_file() and weights.stat().st_size == expected_bytes:
    print(f"Weights already present: {weights}")
else:
    print("Downloading ai4bharat/indic-parler-tts into .cache/indic-parler/model")
    download("ai4bharat/indic-parler-tts", cache / "model")

if not weights.is_file() or weights.stat().st_size != expected_bytes:
    fail(
        "model.safetensors is missing or incomplete. "
        f"Expected {expected_bytes} bytes at {weights}."
    )

tokenizer_dir = cache / "flan-t5-large"
tokenizer_file = tokenizer_dir / "spiece.model"
if not tokenizer_file.is_file():
    print("Downloading the description tokenizer (google/flan-t5-large tokenizer files only)")
    download(
        "google/flan-t5-large",
        tokenizer_dir,
        allow_patterns=[
            "config.json",
            "tokenizer_config.json",
            "tokenizer.json",
            "spiece.model",
            "special_tokens_map.json",
        ],
    )

if not tokenizer_file.is_file():
    fail(f"Description tokenizer is missing. Expected {tokenizer_file}.")

print(f"indic-parler-tts weights are ready ({weights.stat().st_size} bytes).")
PY

echo "Next: $cache/.venv/bin/python scripts/generate_indic_parler_clips.py"
