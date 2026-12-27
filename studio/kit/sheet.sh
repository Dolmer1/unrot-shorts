#!/bin/bash
# sheet.sh 0 1.5 3 ... : draws stills and joins them in sheet.jpg
rm -f s_*.jpg; python3 "$(dirname "$0")/render.py" still "$@" && ffmpeg -y -loglevel error -pattern_type glob -i 's_*.jpg' -vf "scale=400:-1,tile=6x$(( ($#+5)/6 ))" -frames:v 1 sheet.jpg; rm -f s_*.jpg
