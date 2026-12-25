# unrot-shorts

Finished Shorts for the Unrot Your Brain YouTube channel, and the code that makes them.

- `videos/` finished Shorts, named `YYYY-MM-DD-short-title.mp4`
- `studio/examples/` the script timing, drawing and sound code for each Short

## Making a Short
1. `pip install cairocffi kokoro-onnx soundfile opencv-python-headless`. Download `kokoro-v1.0.int8.onnx` and `voices-v1.0.bin` from the `model-files-v1.0` release of github.com/thewh1teagle/kokoro-onnx, and set their paths in `voice.py`.
2. `voice.py` makes the narration and `t.json`, `draw.py` draws the frames, `sound.py` adds music and mixes. Join with ffmpeg and set loudness to -14 LUFS.
3. Check still frames before the full render: `python3 draw.py still 0 5 10`.

This repository is public: no keys, account details or private notes.
