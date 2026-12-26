Drawn in a browser canvas instead of cairo, with the characters bouncing on the beat of the music.

1. `python3 voice.py` makes `voice.wav` and `t.json`
2. `python3 sound.py` makes `mix.wav` and `beat.json` (the beat timing the animation follows)
3. `python3 render.py still 0 5 10` draws stills, `python3 render.py go 0 9999 v.mp4` renders the picture
4. Join `v.mp4` and `mix.wav` with ffmpeg at -14 LUFS
