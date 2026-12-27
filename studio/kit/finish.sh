#!/bin/bash
# finish.sh OUT.mp4  (run inside the Short's folder, after voice.py, sound.py and checked stills)
set -e
K=$(cd "$(dirname "$0")";pwd)
python3 $K/render.py go v.mp4
J=$(ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -y -loglevel error -i v.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest "$1"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,channels -show_entries format=duration,size -of compact "$1"
ffmpeg -hide_banner -i "$1" -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):"
ffmpeg -hide_banner -i "$1" -af silencedetect=n=-45dB:d=0.8 -f null - 2>&1 | grep silence_start || true
rm v.mp4
