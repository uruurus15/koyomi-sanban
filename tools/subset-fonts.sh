#!/bin/bash
# 画面に出る和文の字だけを、しっぽり明朝から抜き出して src/fonts/ に置く。
# 使いかた: tools/subset-fonts.sh <ShipporiMincho-Bold.ttf と -ExtraBold.ttf のあるフォルダ>   (要 fonttools, brotli)
set -e
FONTS=$(cd "${1:?フォントのあるフォルダ}" && pwd)
cd "$(dirname "$0")/.."
T=$(mktemp)
# 注釈をのぞいた文字列のなかの、ASCII でない字を集める
python3 - > "$T" <<'PY'
import re, glob
s = ""
for f in ["src/page.html", *glob.glob("src/game/*.js")]:
    t = open(f, encoding="utf8").read()
    t = re.sub(r"/\*.*?\*/", "", t, flags=re.S)
    t = re.sub(r"(?m)(^|\s)//.*$", "", t)
    s += t
print("".join(sorted({c for c in s if ord(c) >= 0x2000})) + "。、「」（）・ー")
PY
for p in "Bold 700" "ExtraBold 800"; do
  set -- $p
  "${PYFTSUBSET:-pyftsubset}" "$FONTS/ShipporiMincho-$1.ttf" --text-file="$T" --flavor=woff2 --layout-features='kern,palt,vert' --output-file="src/fonts/jp$2.woff2"
done
rm "$T"; ls -la src/fonts
