#!/bin/sh
# Draws the banners from banner.html, in light and dark: art/draw.sh <output folder> codes
# Needs a Mac, for its font, and Puppeteer's headless Chrome or your own in $CHROME.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
out=$1; shift
chrome=${CHROME:-$(ls "$HOME"/.cache/puppeteer/chrome-headless-shell/*/*/chrome-headless-shell | tail -1)}
for banner in "$@"; do
    for look in light dark; do
        "$chrome" --allow-file-access-from-files --hide-scrollbars --default-background-color=00000000 \
            --force-device-scale-factor=2 --window-size=830,270 --virtual-time-budget=2000 \
            --screenshot="$out/$banner-$look.png" "file://$here/banner.html?v=$banner&t=$look" 2>/dev/null
    done
done
