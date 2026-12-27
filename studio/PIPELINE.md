# How the channel runs

Steps for the scheduled runs. The owner's instructions in the scheduled task come first.

## Content rules
- Educational, theme "Unrot your brain". A hook in the first line. 25-45 seconds, English, 1080x1920, 30 fps, captions, about 65-110 spoken words, one idea.
- Follow the `unrot-youtube-shorts` skill: five hooks, scored; title checked. Never bend a fact to raise a score.
- Every factual claim needs a source that was opened and read this run, preferably the study itself. Link it in the description. Match the wording to what the source shows. No medical, political or news topics.
- No copyrighted characters, footage, lyrics or real people's likenesses.
- No repeats: read the Videos tab first. Across a batch, use at least four different formats (for example comparison, myth test, puzzle, story, demonstration, step by step) and at least four hook types. Build new scenes for each video; reuse only the characters, helper functions and the look in `STYLE.md`.
- Fewer good Shorts beat seven weak ones. Skip an idea that cannot be verified.

## Making one
1. Read `studio/STYLE.md` and follow it for every new Short and remake. Use the shared engine in `studio/kit/` (see its README): write a new `script.json` and `scenes.js` in `studio/examples/short-title/`. The colours in the first two examples are the old look.
2. Draw stills at every scene and look at them. Fix overlaps, text outside x 60-960, and anything below y 1560 (covered by YouTube's buttons).
3. Render, mix to -14 LUFS, check 1080x1920, duration, and that audio is present. Look at stills from the finished file.
4. Save as `videos/YYYY-MM-DD-short-title.mp4` (planned post date) and the code in `studio/examples/short-title/`. Commit and push to main.

## Uploading (Zapier)
- YouTube `upload_video` with the raw.githubusercontent.com link to the file. Always `privacy_status: private`, `notify_subscribers: false`, `made_for_kids: false`, `category_id: 27`, language `en`. The description has the source link and says the voice is AI-generated.
- Then PUT `https://www.googleapis.com/youtube/v3/videos?part=status` with id and status: privacyStatus private, license youtube, embeddable true, publicStatsViewable true, selfDeclaredMadeForKids false, containsSyntheticMedia true. Send every field, because missing ones are reset.
- Never upload the same video twice. If an upload times out, look for it on the channel before retrying.
- Zapier's free plan allows five YouTube uploads in 24 hours, and failed attempts seem to count. "Throttled" means stop and wait a day, not retry. Finished Shorts that are waiting for an upload slot are listed in `studio/pending-uploads.json` with their title, description and caption. Upload those before making new ones, and take each one out of the file afterwards.
