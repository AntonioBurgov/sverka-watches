#!/bin/zsh
# Всички картинки наведнъж (един Blender!): tools/render.sh   ~15 минути
cd "$(dirname "$0")/.."; B=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}
node tools/print.mjs; $B -b -P tools/watch.py -- layers | grep -E "^OK|Error"; $B -b -P tools/watch.py -- face | grep -E "^OK|Error"; $B -b -P tools/watch.py -- angle | grep -E "^OK|Error"
SAMPLES=64 $B -b -P tools/watch.py -- explode 0-59 1000 | grep -E "^OK|Error"; echo край
