# vidgen

Turns an idea into a finished TikTok video hosted by **devCharles**: 1080 × 1920, up to two minutes, with a voice, captions, music and sound effects. Every picture and every sound is made by code.

The name, the avatar, the voice and the paper cut-out style are the same in every video. [SPEC.md](SPEC.md) has all the rules, and [ideas.md](ideas.md) has the series and titles.

## Make a video

**With Claude:** open this repository in Claude Code and send your idea, for example `/video why do cats purr`. You get the finished video, a cover, and a caption to paste.

**By hand:** you need [Node.js](https://nodejs.org) 22.18 or later.

```bash
npm install && npm run setup
```

```bash
node make.ts 001-one-percent
```

The result is in `out/001-one-percent`. Add `--look` to see a page of moments in a few seconds, before making the whole video.

## What is where

| | |
| --- | --- |
| `videos/` | One folder for each video: `script.json` says what is said, and `scenes.tsx` draws it. |
| `src/spec.ts` | The rules, as code. A video that breaks one is not made. |
| `src/identity.ts` | The name and the voice. |
| `src/host/` | The avatar: his skeleton, his face, and his 14 gestures. |
| `src/paper/` | The kit that scenes are built from: photos, notes, stamps, string, charts, and 3,000 cut-out pictures. |
| `sound/` | The voice with the exact time of every word, the music, and the sound effects. |

## Licences

- [Remotion](https://www.remotion.dev/license) is free for individuals and for companies of up to three people.
- The voice is [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), under Apache 2.0. It runs on your own computer: no account, and nothing to pay.
- The cut-out pictures are [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), under MIT.
- The fonts are under the SIL Open Font License.
- The music and effects are made here, so there is nothing to license.
