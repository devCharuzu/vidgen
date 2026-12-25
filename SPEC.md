# The video spec

What every video of this channel has in common. The rules marked ⚙ are checked by `node make.ts` before it draws anything, so a video that breaks one is not made. They live in [`src/spec.ts`](src/spec.ts).

## Always the same

| | |
| --- | --- |
| **Name** | devCharles |
| **Voice** | "Story": a man, expressive, with ups and downs, made for telling a story. It is set in [`src/identity.ts`](src/identity.ts). ⚙ |
| **Avatar** | devCharles as a paper puppet, always the whole body: backwards cream cap, square wire glasses, dark hair that flicks out at the sides, royal blue T-shirt, dark trousers, white sneakers. No mustache and no necklace. ⚙ |
| **Style** | Cut paper: torn edges, letters from magazines, photos, pins, red string, stamps. |
| **Music** | The channel's own tune, quiet under the voice. ⚙ |
| **Language** | English |

## The avatar is never the highlight

The topic is the star. devCharles is the commentator who stands beside it.

- He is always small: 520 of 1920 pixels, a little over a quarter of the picture. ⚙
- He always stands in a bottom corner, never in the middle. ⚙
- He is on screen for at most 70% of a video. The rest belongs to the topic alone. ⚙
- Pictures stay out of his corner, and he never covers them.
- He never does the most interesting thing on screen. When something important appears, he points at it, or he is not there.
- He moves calmly: one gesture for a sentence, then he holds still. No bouncing, waving about or dancing.

There is no setting for his size or place, on purpose.

## Format

- 1080 × 1920, 30 frames a second, MP4. ⚙
- 15 seconds to 2 minutes, depending on the subject. ⚙ Most ideas need 40 to 70 seconds. Do not stretch one.
- Nothing important where TikTok puts its own buttons and text: the top 150 pixels, the bottom 320, and the right 140 from the middle down. `--edges` shows these.

## The story

1. **Hook.** The first line has at most nine words ⚙, and the first two seconds already show something strange, funny or surprising. Never begin with a greeting.
2. **Promise.** Say what question will be answered.
3. **Clues.** Two to four, each with a picture of its own. One idea for each scene, and a new picture at least every 13 seconds. ⚙
4. **Payoff.** The answer, or what to do with it.
5. **Question.** End with one that people want to answer in the comments.

Write how people talk: short sentences, common words, and one strong word in each line. Read it aloud.

## Pictures

- Show what is being said **at the moment it is said**. Pictures ask for the time of a word, so they stay in step with the voice.
- Look for an image, not an illustration of the words: a phone that opens its coat, a battery watered like a plant. If the sound were off, the idea should still come across.
- Something new happens every two or three seconds.
- Give each scene another paper world and another way of building the picture. Do not repeat a layout within a video.
- Use the colours in `paper`, in [`src/paper/pieces.tsx`](src/paper/pieces.tsx).

## True

- Look up every fact, and list where it comes from in `sources`. ⚙
- If the sources do not agree, or only say "about" or "usually", the video says so too.
- No medical, legal or money advice. No real people as the butt of a joke. No logos or characters that belong to someone else.

## With each video

- `video.mp4`, and `cover.png` with the same look in every series.
- `post.txt`: a caption, hashtags and the sources, ready to paste.

### The caption

- **Catchy first.** The first few words are a hook of their own: a twist, a small story or a dare. Never a summary of the video, and never "In this video".
- It keeps the secret: it makes people want the answer, and does not give it away. It is as true as the video.
- It ends with an easy question for the comments. ⚙ In a series it also says the part, such as "Part 2 of 5".
- At most 150 letters ⚙, and at most one emoji ⚙. None is fine.
- Three to five hashtags ⚙ that fit the subject of this video: one or two about the exact topic, one or two for the people who like it, and one broad one. No tags that have nothing to do with it, such as #fyp.
