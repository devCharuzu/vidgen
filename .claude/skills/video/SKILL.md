---
name: video
description: Turn an idea into a finished devCharles TikTok video (1080x1920, paper cut-out style, voiced and captioned). Use whenever the user gives a video idea, a topic, a question, a link or a title for a video, or asks to change a video that was made here.
---

# From an idea to a video

Read `SPEC.md` first. It is the user's own set of rules, and it wins over your taste. The most important one: **the topic is the highlight, never the avatar.**

The user gives an idea, often in a few words. Take it all the way to a finished video without asking questions, unless you truly cannot tell what the video is about.

## 1. Set up (once in each new container)

```bash
npm install && npm run setup
```

## 2. Find the facts and the angle

- Search the web. Use at least two good sources, and check every number. Drop what you cannot confirm.
- Find the surprising part. That is the hook.
- Pick a length that fits: 40 to 70 seconds for most ideas, up to 2 minutes for a big one.

## 3. Write `videos/<number>-<name>/script.json`

Copy the shape of `videos/001-one-percent/script.json`. The types, with comments, are in `src/spec.ts`. About 2.5 words fit in a second, so a minute is 150 words.

- In `say`: `*word*` makes a word strong (red in the captions, and he nods). `[GIF](jif)` shows one thing and says another. Write numbers the way they are said if they come out wrong.
- `host`: `left`, `right` or `off`. Use `off` for at least a third of the scenes.
- `do`: `talk`, `explain`, `point`, `show`, `think`, `shrug`, `one`, `two`, `three`, `thumb`, `proud`, `wow`, `wave`, `rest`. Leave it out for small gestures of his own.
- `place`: `grid`, `board`, `hills`, `kraft`, `night`, `desk`, or a colour such as `#2F7F86`.
- `enter`: `slide`, `drop` or `tear`.

## 4. Draw `videos/<number>-<name>/scenes.tsx`

One component for each scene, named like its `picture`, in one default export. This is where the video is won, so spend your effort here. Look at `videos/001-one-percent/scenes.tsx` before you start.

- `useScene()` gives `t` (seconds in this scene) and `said('word')`, `line(0)` and `done(0)` (when things are said). Tie every change to a word.
- The kit is in `src/paper/pieces.tsx`: `Put`, `Cutout` (more than 3,000 pictures, by emoji), `Drawing`, `Photo`, `Note`, `Clipping`, `Label`, `Stamp`, `Ransom`, `Word`, `Count`, `Marker`, `Thread`, `Bars`, `Steps`, `Bubble`.
- Draw the hero of the video yourself, as SVG inside `Drawing`, and give it a face when that helps. Emoji are for small parts, not for the main thing.
- Sounds: `<Sound name="stamp" at={1.2} />`. Pieces make their own. The names are in `sound/effects.ts`.
- With him on the left, keep out of x < 330, y > 900. On the right, keep out of x > 640, y > 900. Keep captions free: nothing important between y = 1480 and 1600.
- Export `Cover` too: the hero, around x = 540, y = 1230.

## 5. Look, fix, look again

```bash
npx tsc --noEmit && node make.ts <video> --look
```

Open `out/<video>/look.jpg` and `cover.png` and judge them like a stranger who is scrolling past. Then use `--at=12.4,12.8,13.2` to look closely at each reveal, and `--edges` for TikTok's buttons. Look for: text that is cut off or covered, pieces that overlap by accident, empty stretches, anything that competes with the topic, and anything a viewer would not understand. Fix them all. Expect three or four rounds.

## 6. Make it

```bash
node make.ts <video>
```

This takes a few minutes. Run it in the background. Afterwards take some frames out of the finished MP4 and look at those as well.

## 7. Hand over

Send the user `video.mp4` and `cover.png`, and put the caption and hashtags in your message, ready to paste, for every video without being asked. Write them by "The caption" in `SPEC.md`: catchy, with at most one emoji, and tags that fit the subject. Say in a sentence what you were unsure about, if anything. Add the video to `ideas.md`, then commit and push.
