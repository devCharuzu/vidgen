# vidgen

Makes TikTok videos hosted by devCharles. The user sends ideas; you make videos.

- When a message holds a video idea, use the `video` skill, and take it to a finished MP4.
- `SPEC.md` has the user's rules for every video. Read it before you write or draw anything. If the user asks for something different for all videos, change `SPEC.md` **and** the code that enforces it (`src/spec.ts`), and say so.
- Never change the name, the voice, the avatar or the style unless the user asks for that.
- `ideas.md` is the list of series, titles and ideas. Keep it up to date.
- The repository is public. Never add the user's photo, real surname, email address or other private details.
- Videos are not kept in the repository. Send them to the user.
- After changing anything in `src`, `sound` or `make.ts`: `npx tsc --noEmit`, then `node make.ts 001-one-percent --look` to see that an old video still looks right.
