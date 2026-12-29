#!/bin/sh
# Draws the moving cat, in light and dark: art/cat.sh <output folder>. Needs Node, ffmpeg, and Puppeteer's headless Chrome or your own in $CHROME.
set -eu
here=$(cd "$(dirname "$0")" && pwd) out=$1
export CHROME="${CHROME:-$(ls "$HOME"/.cache/puppeteer/chrome-headless-shell/*/*/chrome-headless-shell | tail -1)}"
for look in light dark; do
    work=$(mktemp -d)
    node "$here/cat.mjs" "$look" "$work"
    # Few colors, and no dots of its own: the drawing has them already.
    ffmpeg -v error -y -framerate 20 -i "$work/%04d.png" -vf "split[a][b];[a]palettegen=max_colors=96:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" "$out/406-$look.gif"
    rm -rf "${work:?}"
done
