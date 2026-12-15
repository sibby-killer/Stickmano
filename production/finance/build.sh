#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
PY=../../.venv/bin/python
export LD_LIBRARY_PATH=/tmp/dist/Linux6.1_x86_64_cc_glibc_PTH_64_OPT.OBJ/lib:${LD_LIBRARY_PATH:-}
export PATH="$PWD/bin:$PATH"
"$PY" audio.py
"$PY" mix.py
RESUME=1 node render.mjs out/frames '0-1354'
FF=$("$PY" -c 'import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())')
"$FF" -hide_banner -y -framerate 30 -i out/frames/f%04d.jpg -i mix.wav -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest ../../output/.02-finance-rendering.mp4
"$FF" -hide_banner -i ../../output/.02-finance-rendering.mp4 -vf 'blackdetect=d=0.4:pix_th=0.05,freezedetect=n=-55dB:d=0.4' -f null - 2> work/qa.log
mv ../../output/.02-finance-rendering.mp4 ../../output/02-finance-the-payment-that-never-shrank.mp4
echo 'FINISHED: output/02-finance-the-payment-that-never-shrank.mp4'
