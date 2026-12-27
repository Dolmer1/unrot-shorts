Shared engine for new Shorts, so each one only needs two files of its own.

In `studio/examples/<short-title>/`:
- `script.json`: spoken lines (`say`), captions (`cap`, when they differ), scene number, pauses, music settings and sound cues
- `scenes.js`: `function scene(i,t)`, the drawing for each scene. `W(line,'word')` gives the time a word is said.

Then, from that folder:
1. `python3 ../../kit/voice.py` (needs the kokoro files, folder set with `TTS=`)
2. `python3 ../../kit/sound.py`
3. `../../kit/sheet.sh 0 2 5 9` draws stills into `sheet.jpg`. Look at them.
4. `../../kit/finish.sh ../../../videos/YYYY-MM-DD-short-title.mp4` renders, mixes to -14 LUFS and prints the checks
