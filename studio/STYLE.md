# Style guide: Clean dark

Chosen by the owner on 26 December 2026. It replaces the purple and lime look of the first two Shorts. Newer lines in the sheet's Preferences tab win over this file.

## Colours
| Use | Colour |
| --- | --- |
| Background, flat, no gradient, dots or pattern | `#0b0b0d` |
| Main text, captions, white cards | `#ffffff` |
| The one accent: highlighted word, key number, outlines, "you" | `#3d8bff` |
| Darker blue: shading, and blue text on white | `#1f5cc0` |
| Second character, "the other side" of a comparison | `#e6e7ec`, shading `#a9abb5` |
| Panels | `#17181c`, lighter grey objects `#2a2c34` and `#3a3d47` |
| Dark text on white or blue | `#16131f` |
| Quiet text and lines | `#8f8f9b`, `#5a5c66` |

- Blue is the only accent. Red `#ff3b4e` is only for a cross or "wrong", and small.
- No purple, lime, coral or gold.
- Compare two things as blue versus light grey, and label both, so colour is never the only difference.

## Text and captions
- Archivo Black everywhere. Inter only for a small source line.
- Captions: capitals, up to about 17 characters at a time, 78 px, centred at x 510, y 1410. White, with the spoken word in blue.
- One big headline or number per scene, at the top. Keep content inside x 60-960 and above y 1560.

## Characters
- The two brains: blue with a white headband ("you"), light grey with a dark cap ("the other one"). Use one or both, whichever the idea needs.
- Flat shapes, thick limbs, simple faces. No outlines, no 3D.

## Movement and sound
- When there is a beat, characters bounce on it together (`beat.json`, see `examples/you-vs-your-bro/`).
- Something changes on screen with every spoken line. Quick pops and slides, no slow fades.
- Music is original and made in code. The owner likes gqom-style drums with strong bass. Use that for motivation and challenge videos, and a calmer version for explaining videos. Keep the voice clearly on top.

## Tone
- Short sentences, plain words, dry humour. Never insult the viewer.

## Building
Start from `template/draw.html`: "You vs. your bro" redrawn in this style. Keep the colour constants and helper functions, and replace the scenes. `examples/you-vs-your-bro/` has the matching `voice.py`, `sound.py` and `render.py`. Do not reuse the colours from `examples/`.
