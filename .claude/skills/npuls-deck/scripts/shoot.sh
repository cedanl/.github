#!/usr/bin/env bash
# Screenshots van een Reveal-deck (eindstand van animaties via ?shot).
# Gebruik: shoot.sh <deckmap> [slide-index ...]
# Output:  <deckmap>/../.shots/NN.png  (ruim zelf op na controle)
set -euo pipefail
DECK=$(cd "$1" && pwd); shift || true
OUT="$(dirname "$DECK")/.shots"; PROF="$(dirname "$DECK")/.ffprof"
mkdir -p "$OUT" "$PROF"
trap 'rm -rf "$PROF"' EXIT
if [ $# -eq 0 ]; then
  N=$(grep -o '<section class="[^"]*" data-id=' "$DECK/index.html" | wc -l)
  set -- $(seq 0 $((N-1)))
fi
for i in "$@"; do
  f=$(printf '%s/%02d.png' "$OUT" "$i")
  firefox --headless -no-remote -profile "$PROF" --window-size=1920,1080 \
    --screenshot "$f" "file://$DECK/index.html?shot#/$i" >/dev/null 2>&1
  echo "$f"
done
