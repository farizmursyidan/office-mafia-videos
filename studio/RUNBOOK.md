# Office Mafia daily Short: runbook

This is the procedure for producing one Office Mafia YouTube Short / TikTok per day, end to end,
without human input. Account IDs and the Gemini API key are given in the scheduled task's prompt,
never in this public repo.

## 0. Setup (fresh workspace)

```bash
cd ~/office-mafia-videos/studio && bash setup.sh
mkdir -p /root/.secrets && chmod 700 /root/.secrets
# write the Gemini key from the task prompt to /root/.secrets/gemini_key (chmod 600). Never commit it.
```

Chromium for rendering: `ls -d /opt/pw-browsers/chromium_headless_shell-*/*/{headless_shell,chrome-headless-shell} 2>/dev/null`
(newer images use `chrome-headless-shell-linux64/chrome-headless-shell`, older ones `chrome-linux/headless_shell`). Machine has 2 CPU cores:
never run renders in parallel.

## 1. Refresh stats for earlier videos (Notion)

Before making the new video, update every earlier row in the Notion Videos data source:
- Metricool `getScheduledPosts` from the first Publish date to now: posts with status PUBLISHED give the
  public TikTok and Instagram URLs (and YouTube URLs up to Day 44). Fill TikTok URL and Instagram URL.
  From Day 45 on, YouTube does not go through Metricool: the separate task "Office Mafia YouTube upload" posts it
  through vidIQ, fills YouTube URL and sets Status "Published". Never clear or overwrite a YouTube URL. If a row's
  Publish date is past and its YouTube URL is empty, say so prominently in the report; do not post it yourself.
  A row counts as Published once the YouTube video is live, even if TikTok and Instagram failed.
  Never change a row whose Status is "Archived".
- Metricool analytics (`getAnalyticsDataByMetrics`, range = first Publish date to today):
  - TikTok per video: TKPO03 (url), TKPO07 views, TKPO08 likes, TKPO10 shares. Match rows by video id in the URL.
  - Instagram reels: IGRE06 (url), IGRE23 views. Match by URL or publish date.
  - YouTube per video: YTVV05 (url), YTVV06 views, YTVV11 comments, YTVV08 avg view duration. Write to
    Views and Comments only when the value is not null. Metricool's YouTube per-video numbers can lag or
    stay empty; never overwrite a number someone typed in with an empty value.
  - Do not fetch youtube.com pages directly (YouTube blocks automated reads).
- Set "Stats updated" to today on every row you refreshed.

## 2. Pick the day number, topic and post time

- Query the Notion Videos data source. Day N = highest `Day` + 1.
- Read every existing Title and Hook so the new topic does not repeat one already covered.
- Post time: 20:45 Asia/Jakarta on the day after the latest `Publish date` in Notion
  (videos are always made one day ahead). If that moment is less than 2 hours away or already past,
  use the next day at 20:45.

## 3. Write the script (brand rules)

Voice: a sharp friend explaining office politics over coffee. Practical, slightly conspiratorial, never
preachy, never motivational-poster. English only.

Hard rules:
- No em dashes or en dashes anywhere (script, titles, descriptions, captions, code strings).
- FAST STYLE (owner's choice, Jan 1 2027; replaces the slower 30 to 45 s videos): about one minute, full of useful
  information, at a fast pace. 225 to 250 words, so the finished video is 55 to 59 s. Must stay under 60 s.
  Model script: `scripts/day56.txt`.
- No pause tags like `<short pause>` (TTS reads them aloud). Pauses are added in the edit.
- Structure:
  1. Hook (1 to 3 very short sentences, under 2.5 s each). Talk to "you", make it about something happening
     to the viewer right now, and end on tension, e.g. "Your company is planning a reorg right now. Your boss
     already knows. You'll be the last to know." Avoid generic openers ("X is never a surprise", "Here's why").
     The first frame must already show the hook's main visual (no empty card fading in), with motion within 0.5 s.
  2. One line of context or the rule behind it (vary the wording, see the humanizer pass)
  3. Five to seven short steps, each a different thing to do, in the order the viewer would do them: check, ask, what to
     do if the answer is no, what to do once it worked, when to take it further. At least three give the exact words to
     say or send. Every step must add something new; if one only repeats another, cut it and write fewer steps.
     Say them as a story ("Okay, you're in."), not as "Move one". The step counter on screen does the numbering.
  4. Question for the comments, then an unfinished last line that leads back into the first line, so the video loops
     ("Go check. Because I bet..." then "Your team has a planning chat."). No logo scene and no slow ending.
     The on-screen pill "Full playbook: link in bio" in the last but one shot replaces the spoken plug.
- Topic choice (Dec 14 2026, from the first stick-figure results: "Your Boss Picked You to Work the Holidays" 1.3K
  and "Your Boss Keeps Cancelling Your 1:1" 1.0K views against 72 and 164 for budget and agenda strategy topics):
  - The hook names something a boss or coworker is doing TO the viewer right now, a small injustice almost every
    employee has felt: passed over, ignored, blamed, overloaded, cancelled on, talked over, credit taken, left out.
    Strategy topics (agendas, budgets, alliances) only when framed as that pain ("Your ideas keep dying in
    meetings"), with the strategy as the fix.
  - Use timing: the season and the calendar (holidays, year-end reviews, raises in January, the first week back,
    reorgs, bonus season).
  - Hits come in streaks. Take the median YouTube Views of the last 20 published videos in Notion; any video with at
    least 3 times that number is a hit. When the last hit is among the 5 most recent videos, make this one the same
    kind of idea (same kind of pain, same shape of hook) with a new situation. After 5 videos in a row under the
    median, change the kind of idea, not the posting time.
  - Topics so far are listed in Notion; do not repeat one.

Humanizer pass (Dec 24 2026, owner's request), after the draft and before saving, recording or building anything:
- Load the skill `anthropic-skills:humanizer` with the Skill tool and run the script, the YouTube title, the
  description and the TikTok/Instagram caption through it, including its final "what still sounds AI generated"
  check. If the skill cannot be loaded, do the same edit by hand with the points below and say so in the report.
- Read the script aloud in your head: it is spoken by one person to one person. Use contractions. Compare it with the
  last 5 files in `studio/scripts/` and do not reuse their sentence patterns.
- Look hardest for: "it's not X, it's Y" and "Not X. Say Y." contrasts, groups of three, slogan lines, every sentence
  having the same length, and the rule line always starting "Here's the rule nobody tells you" (say it another way in
  most videos).
- The rules in this section win over the skill: word count, structure, no dashes, the closing sentence, the links and
  the hashtags stay. Never add invented personal experiences, names, studies, quotes or numbers to sound human.
- Only the final text goes into the script file and Notion, never the skill's drafts or notes. Count the words again
  after the pass.

Save the script to `studio/scripts/dayN.txt`.

Create the Notion row (Videos data source) with: Title "Day N: <Name>", Day, Status "Script ready",
Tool "Remotion", Voice "Zubenelgenubi", Hook, YouTube title (under 60 chars, curiosity-driven, then " #officepolitics"),
Description (hook, the moves as a list, the comment question, then exactly:
"The full office politics playbook:\nhttps://officemafia.gumroad.com/l/officemafiaebook\n\nDaily office politics on Threads: @officemafia99\n\n#officepolitics #careeradvice #corporatelife #worktips #shorts"),
and page content with the voiceover text and a scene plan table. Follow the Day 38 page as the template.

## 4. Voice

Fast style:

```bash
cd ~/office-mafia-videos/studio
PACE=fast python3 tools/gemini_tts.py scripts/dayN.txt public/voice/dayN_raw.wav
python3 tools/asr_segments.py public/voice/dayN_raw.wav
```

- The voice usually reads the instruction line aloud first. That is fine: start cutting at the first script line.
- `tools/tighten.py` cuts the take into lines and rejoins them with short gaps: 0.1 to 0.14 s inside a thought, 0.2 to
  0.28 s before a new step. Mark caption breaks in each line with `|` (2 to 4 words, 20 characters at most).
  Very short blips right after a line (0.05 to 0.2 s) are its last consonant: include them in the line's end time.
- If the result is over 58.5 s, speed it up with ffmpeg `atempo` (1.1 at most) and divide every time in the json by the
  same number. Save it as `public/voice/dayN.wav` and the lines as `src/fast/dayN.json`
  ({duration, lines: [{text, start, end, keys}]}, keys = the 1 to 3 words drawn in amber).
- Transcribe the final wav and compare it with the script before building.
- Music: `python3 tools/fast_music.py <duration> music_dayNfast.wav`.

The rest of this section is for the old slow style only.

```bash
cd ~/office-mafia-videos/studio
python3 tools/gemini_tts.py scripts/dayN.txt public/voice/dayN_raw.wav
python3 tools/asr_segments.py public/voice/dayN_raw.wav
```

- Compare the transcript with the script. Segment-level ASR splits words oddly; if a line looks wrong,
  re-transcribe that time range as one chunk before concluding the voice is wrong. If the voice truly
  skipped, repeated or misread words, or read the director's notes aloud, regenerate once.
- Add pauses with `tools/pad_voice.py` only where the natural gap is under about 0.7 s: aim for about 0.8 to 1 s
  before each Move, the punch line and the closing question (Gemini often leaves these gaps already; Day 38 needed none). Keep the total voice under 42 s. The tool prints remapped times
  for every timestamp you pass; use those for scene and caption timing.

## 5. Build the video (Remotion, fast stick-figure style)

Since Jan 1 2027 every video uses the fast style. Template: `src/Fast56Long.tsx` (48 shots in 58 s).
Second example, with almost every shot drawn new for its topic: `src/Fast55.tsx` (48 shots in 55 s, door loop).
Copy it to `src/FastN.tsx`, register it in `src/Root.tsx`, and point it at `fast/dayN.json`.

- `src/fast/kit.tsx`: `Shot` (punch-in on every cut, turning rays, shake, slide), `Cuts`, `BigCaps`, `Sticker` (hook text,
  readable on frame 0 with the sound off). `src/fast/stick.tsx`: `Person` (adds the mood `mad`).
  `src/Fast56.tsx` and `src/Fast56Long.tsx` hold reusable shots and props: `Ding` (speech bubble), `Stamp`, `Big` (phone),
  `Msg` (typed message), `Row`, `Board`, `One` (one big character), `Two`, `X` (crossed out), `List`, `Crown`.
- Pace: a new shot every 1 to 1.5 s, never one longer than 2.2 s. Cut on the words: `at(line, fraction)`.
  Neighbouring shots never share a background colour. Alternate close-up, full body, phone or board.
- Draw at least half of the shots new for the topic (new props and situations). Do not reuse the same run of shots as the
  last three videos.
- Every shot shows what the line says, with something moving. A bubble or stamp adds a small joke or the key word.
- You = red shirt in every shot, so never put you on a red background. Boss = navy (#5b86c4 on dark), teammate = green,
  finance = purple.
- Layout: brand line y 96, step counter y 166 to 260 (`STEPS`), content y 330 to 1250, captions centred on y 1410. Keep
  text inside x 70 to 1010, and nothing important in the lowest 450 px (the apps cover it).
- Last shot uses the background colour of the first one and ends mid-thought, so the loop is smooth.
- The punch-in and push enlarge the frame: keep props between x 90 and 960, and keep the first two shots' content below
  y 480 because the hook sticker covers y 190 to 440. A speech bubble needs about 32 px per letter plus 60.
- Check: take one frame at about 70% of every shot, put them on contact sheets and look at each one. Fix text that
  overflows its box, bubbles over faces or over each other, and stamps hiding a list.
- Render about 3 minutes, then `normalize.sh`, then encode with `-crf 20 -maxrate 6M -bufsize 12M` (about 23 MB).
  Verify: 55 to 59.9 s, under 40 MB, about -14 LUFS.

The rest of this section describes the old slow style (Day 38 to 55). Use it only for the character drawing notes.

Since Day 38 every video uses the stick-figure style (owner's choice, Dec 2026; adapted from the
animation-styles skill, style 22): white round heads, ink limbs, coloured shirts, one hanging lamp in a dim warm
room, film grain. Characters move on twos (12 drawings a second); camera, captions and text stay smooth.
Days 13 to 37 used the flat-vector kit in `src/day13/`; do not use it for new videos.

- Template: copy `src/Day38.tsx` to `src/DayN.tsx` and the folder `src/day38/` to `src/dayN/`. Rename
  `DAY38_DURATION`, `SCENES38`, `CUTS38`, `Day38`, the voice and music file names, and register the video plus
  every scene (in a `DayN-Scenes` folder) in `src/Root.tsx`.
- Files in the folder:
  - `stick.tsx`: the style kit. `Person` (props: x, k scale, shirt colour, facing, front/back hand targets relative
    to the shoulder, walk phase, mood smile/flat/worried/sad/shock/smug, look, brow), `handAt`/`headAt` (screen
    positions for props held in hand), `Hand` (redraw a hand on top of a prop), `Desk`, `Laptop`, `Coins`,
    `Bubble`, `Scribble`, `Loop`, `Check`, `Txt`, colours `SK` (you = red, boss = navy, rival = green,
    finance/other = purple).
  - `shell.tsx`: `Shell` wraps one scene (room inside the camera, grain, OFFICE MAFIA mark, `NoteLabel`
    step label on a paper note, captions). Scene children are SVG elements in a 1080x1920 coordinate space.
  - `kit.tsx`: timing helpers (`useT`, `CL`, `OUT`, `INOUT`, `mix`), `Camera`, `Caps`.
  - one file per scene: Hook, Rule, Move1, Move2, Move3, Outro (Punch + End).
- Scene recipe (keep it; change the props and situations to fit the script):
  - Hook: the main visual is on screen from frame 0 with a character already moving; the twist appears on the
    second sentence (red loop, scribble, a worried face, an object dropping in).
  - Hook text (Dec 14 2026): pass `hook={{lines: [...], hl: 'WORD', until: <hook end s>}}` to the Hook scene's
    `Shell`. It shows the hook's tension in big type on a paper note from frame 0, so a viewer scrolling with the
    sound off knows in one second what is wrong and why it is about them. At most 2 lines of 22 characters or fewer
    (70 px), one highlighted word, usually YOU or the injustice ("Your boss picked YOU" / "to work the holidays").
    The note covers y 175 to about 400: keep the Hook scene's own content below y 430 (no NoteLabel in the Hook).
    Test: look at frame 0 with the sound off; if it does not say what is wrong, rewrite the hook text.
  - Rule and Moves: two or three characters acting the situation out, with the exact line said in a speech bubble
    or written on a sign, a laptop screen, a page or a door plate. Show the bad version scribbled out, then the
    good version with an amber highlight or stamp.
  - Punch: the dimmed room (`dim={0.42}`), serif `Reveal` lines (imported from `day37/Outro`), one simple
    prop pair below the text showing the contrast.
  - End: the question with you (k 0.38) under it, then the King logo block at `paddingTop: 290`, you waving.
- Layout rules learned on Day 38:
  - Floor line at y 1180, characters stand at y 1170 with k 0.62 (head top about y 586). Scene content between
    y 420 and 1180; captions at top 1300 (white, amber key words) on the dark floor.
  - `NoteLabel` occupies y 220 to about 392. Titles must fit one line at 54 px: 26 characters or fewer.
    Anything held above a head (signs) must have its top at y 430 or lower.
  - Keep everything between x 40 and 1040, and allow for the camera zoom (1.04 to 1.1 pushes edges out by
    20 to 50 px).
  - Shoulders sit at the torso corners; default hands hang outward. For a held prop, set the hand target with
    `front`/`back` and place the prop with `handAt(...)`, then redraw the hand with `Hand` on top.
  - Put `<Sfx>` elements outside `Shell` (inside the scene's fragment), never inside the SVG.
  - Speech bubbles: 36 to 42 px text, at most about 32 characters per line inside a 720 px bubble.
- Scene boundaries sit in the silences between sections. Captions: one entry per spoken sentence with
  `start` = speech start, `se` = speech end, `end` = just before the next caption.
- Music: `python3 make_audio.py <total_seconds> music_dayN.wav <punch_start> <punch_end>` (drums drop
  out during the punch line). Music volume 0.13, rising to 0.32 after the voice ends.
- Do not use WebGL transitions or `@remotion/effects`: they need `--gl=swangle` and render at about 3 s per frame.

Check before the full render:
```bash
node stills.mjs DayN out/sN <frame> <frame> ...   # 12 to 16 frames across all scenes
```
Make a contact sheet with PIL and look at it. Fix overlaps, clipped text, characters covering bubbles
or the reverse, then re-check the frames you changed.

Render and normalize:
```bash
npx remotion render src/index.ts DayN out/dayN_raw.mp4 --browser-executable=<chromium> --crf=18 --log=error
./normalize.sh out/dayN_raw.mp4 out/dayN_norm.mp4
# film grain makes the file about 75 MB at 11 Mbps: re-encode for upload (about 30 MB, looks the same)
ffmpeg -i out/dayN_norm.mp4 -c:v libx264 -preset medium -crf 22 -maxrate 5M -bufsize 10M -pix_fmt yuv420p \
  -c:a copy -movflags +faststart out/Office_Mafia_DayN_<Name_With_Underscores>.mp4
```
A full render takes about 12 minutes; run it in the background and poll.
Verify: duration 30 to 45 s (never over 60 s), file under 40 MB, loudness about -14 LUFS (`ffmpeg -i f -af ebur128=peak=true -f null -`),
and look at a 14-frame contact sheet of the final MP4.

## 6. Publish

1. Copy the MP4 to the repo root, commit ("Add Day N: <Name>"), push. Confirm
   `https://raw.githubusercontent.com/farizmursyidan/office-mafia-videos/main/<file>.mp4` returns 200.
   Keep the file name pattern `Office_Mafia_DayN_<Name>.mp4`, with exactly one file per day: the YouTube task finds it by that.
2. YouTube: do NOT schedule it in Metricool (changed Dec 24 2026, the free plan runs out after 20 posts a month). The separate
   task "Office Mafia YouTube upload" runs every day at 20:41 Asia/Jakarta and posts, through vidIQ, the Notion row
   whose Publish date is that day, whose Status is "Scheduled" and whose YouTube URL is empty. It uses the row's YouTube title and
   Description as they are, so both must be final. This replaces what the task prompt says about YouTube.
3. Metricool (blogId and timezone in the task prompt): two scheduled posts (TikTok, Instagram) at the chosen time, media =
   the raw GitHub URL.
   - TikTok: provider tiktok, a shorter caption (hook, one line, the question with a pointing-down emoji,
     "Full office politics playbook: link in bio", hashtags #officepolitics #careeradvice #corporatelife
     #worktok #career), tiktokData {privacyOption "PUBLIC_TO_EVERYONE", title, all toggles false}.
   - Instagram: provider instagram, the same caption style as TikTok but with hashtags
     #officepolitics #careeradvice #corporatelife #worklife #career,
     instagramData {type "REEL", showReelOnFeed true, isAiGenerated false}. Same time as the others.
   - If Metricool returns "Failed to normalize media", wait a minute and retry once.
   - Metricool's free plan publishes 20 posts per calendar month and resets on the 1st. Posts failed with
     "You have reached your Metricool account limit." from Nov 8 to Nov 30 and again from Dec 17 2026. A TikTok or Instagram
     failure never stops the YouTube post, so finish the Notion row either way. After scheduling, call `getScheduledPosts` for the previous
     two days: if any post shows that error, say so prominently in the report to the owner.
4. Update the Notion row: Status "Scheduled", Duration (s), Publish date (datetime, +07:00), YouTube URL left empty,
   Pinned comment unchecked (vidIQ cannot add a first comment), Learnings (one line on anything that went wrong or was learned).

## 7. Safety rules

- Never schedule a video that failed any check. If something cannot be fixed, set the Notion row's
  Status to "Script ready" or "Rendered", write the problem in Learnings, and stop.
- Never commit the API key or anything from /root/.secrets.
- Do not delete files from the repo or posts from Metricool.
