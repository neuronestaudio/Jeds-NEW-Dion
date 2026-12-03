#!/usr/bin/env bash
# Crop + resize the JED team photo (Danny, warehouse 30 Nov 2026, DSC00563,
# 4672x7008 portrait) into the two web assets WhyChooseUs.tsx imports.
# Usage: tools/make_team_photo.sh <source.jpg>
# The source has a lot of empty ceiling above the crew and floor below;
# heads top out around y=3370 and boots end around y=5940.
#   team-wide.jpg   1920x800  (2.4:1) heads to mid-thigh, for the full-width strip from md
#   team-mobile.jpg 1080x720  (3:2)   full length with the lift behind, for phones
set -euo pipefail
SRC="$1"
OUT="$(dirname "$0")/../src/assets/jed-install/team"; mkdir -p "$OUT"
ffmpeg -v error -y -i "$SRC" -vf "crop=4672:1947:0:3100,scale=1920:800:flags=lanczos,unsharp=3:3:0.3" -q:v 4 "$OUT/team-wide.jpg"
ffmpeg -v error -y -i "$SRC" -vf "crop=4672:3115:0:3000,scale=1080:720:flags=lanczos,unsharp=3:3:0.3" -q:v 4 "$OUT/team-mobile.jpg"
ls -la "$OUT"
