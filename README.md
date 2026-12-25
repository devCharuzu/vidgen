# vidgen

Makes TikTok videos hosted by **devCharles**: 1080 × 1920, up to two minutes, with every picture, word and sound made by code.

The name, the avatar and the voice stay the same in every video. They are set in [`src/identity.ts`](src/identity.ts).

**Where this is now:** choosing the look and the voice. The avatar and the idea-to-video part come after that.

## Set up

You need [Node.js](https://nodejs.org) 22.18 or later.

```bash
npm install && npm run setup
```

`setup` gets the voice, which runs on your own computer: no account, and nothing to pay.

## Try the voices

```bash
npm run voices
```

Six samples are saved in `out/voices`. Voices 1 to 3 speak English. Voices 4 to 6 speak Taglish.

## Try the styles

The same six-second scene in five styles: `Flat`, `Comic`, `Paper`, `Pixel` and `Clay`.

```bash
npm run samples && npx remotion render src/samples/index.tsx Clay out/styles/clay.mp4
```

## What is where

| Folder | What is in it |
| --- | --- |
| `src/identity.ts` | Who hosts the videos: the name and the voices. |
| `src/samples` | The five style samples. The host in them is a stand-in. |
| `sound` | The voice with its word and mouth timings, the music, and the sound effects. |
| `host` | Sculpts 3D characters. Needs Python, and only when the character changes. |

## Licences

- [Remotion](https://www.remotion.dev/license) is free for individuals and for companies of up to three people.
- The voice is [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), under Apache 2.0.
- The fonts are under the SIL Open Font License.
- The music and effects are made here, so there is nothing to license.
