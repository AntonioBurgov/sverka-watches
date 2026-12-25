#!/bin/zsh
# render/*.png -> assets/*.webp. Стрелките се изрязват до квадрат около центъра (820 от 1100), за да тежат по-малко.
cd "$(dirname "$0")/.."; mkdir -p assets/w assets/x assets/img
# секундната стрелка: Blender избледнява жълтото, връщаме му цвета
for f in render/w/s.png render/img/face-s.png; do ffmpeg -v error -y -i $f -vf "format=rgba,colorchannelmixer=rr=1.02:gg=.98:bb=.22" ${f:r}.tmp.png && mv ${f:r}.tmp.png $f; done
for f in render/w/*.png; do n=${f:t:r}; case $n in [hms]|[hms]-*) cwebp -quiet -q 88 -alpha_q 95 -crop 140 602 820 820 $f -o assets/w/$n.webp;; *) cwebp -quiet -q 86 -alpha_q 95 $f -o assets/w/$n.webp;; esac; done
for f in render/img/*.png; do cwebp -quiet -q 86 -alpha_q 95 $f -o assets/img/${f:t:r}.webp; done
for f in render/x/0*.png; do n=${f:t:r}; cwebp -quiet -q 80 -alpha_q 90 $f -o assets/x/${n#0}.webp; done; du -sh assets/w assets/x assets/img
