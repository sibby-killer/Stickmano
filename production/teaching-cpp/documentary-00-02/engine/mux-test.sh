#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
FF=/tmp/teach-bin/ffmpeg
mkdir -p ../../../output
"$FF" -y -v warning -i work/test-silent.mp4 -i audio/01.mp3 -i audio/02.mp3 -i audio/03.mp3 -i audio/05.mp3 -i audio/04.mp3 -filter_complex '[1:a]adelay=0|0[a1];[2:a]adelay=23500|23500[a2];[3:a]adelay=44000|44000[a3];[4:a]adelay=66000|66000[a4];[5:a]adelay=89000|89000[a5];[a1][a2][a3][a4][a5]amix=inputs=5:duration=longest:normalize=0,apad=whole_dur=120[a]' -map 0:v -map '[a]' -t 120 -c:v copy -c:a aac -b:a 192k -movflags +faststart ../../../output/05-cpp-documentary-test.mp4
