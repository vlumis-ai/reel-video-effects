---
name: "reel-video-effects"
description: Add pro motion effects to Instagram reels and vertical videos with Remotion — gesture effects (finger portal, Spotify-style scroll, story portal, logo spin, clap cut, knockout captions, disappear), text behind the presenter, orbiting thumbnails, 3D carousel, word pop captions, stacked words, photo-filled text, B&W photo cards, map card, zoom blur, anchored word, freeze frame, glass panels, spotlight, count-up, checklist, tier list, Apple toggles. Use when asked to add effects, animate, or edit a reel or talking-head clip.
---

# Reel video effects (24 effects, Remotion)

Ready-made, brand-styled effects for 9:16 reels (1080×1920, 30 fps). The code lives in
`template/` — a complete Remotion project. Default styling is the Vlumis palette
(`template/src/brand.ts`); Persian text automatically renders right-to-left.

## The 24 effects

Effects 1–17 are overlays and transitions; 18–24 are **gesture effects** (own section below).

| # | Ask for it as… | Component | Needs the cut-out? |
|---|---|---|---|
| 1 | "big text rising behind me" | `TextBehind` | yes |
| 2 | "video thumbnails orbiting my body" (or head) | `OrbitThumbnails` | yes |
| 3 | "one word stays still while the pages change" | `AnchoredWord` | no (full-screen) |
| 4 | "freeze frame at 0:03 with a label" | `FreezeFrame` | no |
| 5 | "glass panels" / "frosted cards" | `GlassPanels` | no |
| 6 | "spotlight on X" | `Spotlight` | no |
| 7 | "number counting up to 10,000" | `CountUp` | no |
| 8 | "checklist that ticks itself" | `AutoChecklist` | no |
| 9 | "tier list" | `TierList` | no |
| 10 | "Apple / iPhone toggles" | `AppleToggles` | no |
| 11 | "word pop captions" / "words popping in" | `WordPop` | no |
| 12 | "B&W photo cards" / "old photos around me" | `BWCards` | optional (`behind: true`) |
| 13 | "3D carousel of the rooms" | `Carousel3D` | yes |
| 14 | "stacked words" ("for the / PEOPLE / who") | `StackedWords` | no |
| 15 | "photo text" / "word filled with the video" | `PhotoText` | no |
| 16 | "zoom blur transition" / "punch-in" | `ZoomBlur` | no (needs a 2nd clip to cut) |
| 17 | "map card" / "show the location" | `MapCard` | no |

Effects 11–17 were added for real-estate / property-tour reels but work for any talking head:
- **WordPop** — pass `wordFrames` (one frame per word) from the transcript for exact sync; `window: 3` makes a rolling caption.
- **BWCards** — up to 6 default slots around the head; pass `colour: true` to keep colour.
- **OrbitThumbnails** — `around: "body"` (default) circles the torso with big portrait cards that pass behind the shoulders; `around: "head"` is the small ring at head height. Set `headX`/`headY` to the torso (or head) centre; `cardWidth`, `radiusX`, `radiusY` override the preset.
- **Carousel3D** — like Orbit but a flat ring at chest height; put room photos in `public/`.
- **PhotoText** — fills the letters with the footage (or `image`); `openAt` zooms through the word to the full shot.
- **ZoomBlur** — `at` is the cut frame; `nextSrc` is the clip after the cut. Renders several copies of the clip, so keep it to the ~16 frames around the cut.
- **MapCard** — pass a map screenshot as `mapImage` for a real map; otherwise a stylised one is drawn.

Every component's props are documented in its file under `template/src/effects/` —
read the file before using an effect.

## Gesture effects (18–24)

Each one fires on a gesture you make on camera. Code lives in `template/src/effects/gestures/`.
They need **when** the gesture happens (`at`, in frames) and often **where** (`x`/`y`, 0–1 of frame).

**Finding the numbers:** `python scripts/find_hand.py public/clip.mp4` prints the index-fingertip
position per frame and the clap frame (the sharpest audio spike). Needs
`pip install mediapipe opencv-python-headless numpy`; on first run it downloads a small hand model
next to the script. If that fails, grab stills around the gesture and read the position off them:
`ffmpeg -ss 1.5 -i public/clip.mp4 -frames:v 1 check.png`.

| # | Ask for it as… | Component | Film it like this | Needs |
|---|---|---|---|---|
| 18 | "finger portal" | `FingerPortal` | Finger up toward the lens, draw a small circle. Film the next shot straight after, same light. | `nextSrc`, fingertip `x`/`y` |
| 19 | "Spotify scroll" / "music scroll" | `MusicScroll` | One finger up in the lower half of frame, flick it upward like scrolling a phone. | song list (title/artist/cover) |
| 20 | "story portal" | `StoryPortal` | Point forward like tapping a screen, hold a beat, tap in the TOP half. Then the next shot. | `nextSrc`, tap `x`/`y`, handle/avatar |
| 21 | "logo spin" | `LogoSpin` | Raise one finger to head height, hold still ~2 s, look at the lens. | logo images (only ones you may use) |
| 22 | "clap cut" | `ClapCut` | Clap once in front of your chest; start the next shot on a clap too. | `nextSrc`; `at` = clap frame |
| 23 | "knockout captions" ("say / GOODBYE") | `KnockoutCaptions` | Talk normally, leave room at chest height. `behind: true` puts the big word behind you. | phrase timings; cut-out if `behind` |
| 24 | "disappear" | `Disappear` | Tripod, don't move the camera. Snap/wave, then step out and leave the room empty for 2 s. | cut-out + clean plate image |

Notes:
- **Two-shot effects (18, 20, 22):** trim both clips to 1080×1920 / 30 fps (step 2) and put both in `public/`.
- **MusicScroll** uses generic music-app styling on purpose — no third-party logos or brand marks.
- **Disappear** plate: `ffmpeg -sseof -1 -i clip.mp4 -frames:v 1 public/plate.jpg` (last second = empty room).
- **KnockoutCaptions** `finish`: `"gold"` (default), `"chrome"` or `"brand"`.

## Workflow

1. **Set up once per video project.** Copy `template/` to a working folder
   (e.g. `YYYY-MM-DD-reel-name/`), then `npm install`.
   If Remotion can't download its browser, point it at an installed Chrome with
   `--browser-executable=<path>` (try `which google-chrome chromium`, or Playwright's
   `chrome-headless-shell`).
2. **Bring in the footage.** Put the clip in `public/`. Trim to just the part the effect
   covers, re-encoding so frames line up:
   `ffmpeg -ss START -t DUR -i in.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30" -c:v libx264 -preset veryfast -crf 18 -c:a aac public/clip.mp4`
3. **Cut-out (effects 1, 2, 13, 24, and 12/23 with `behind`).** `python scripts/cutout.py public/clip.mp4 public/cutout --fps 30`
   (needs `pip install "rembg[cpu]" pillow`). Pass `cutoutDir: "cutout"` as a prop.
   For effect 2, grab a still (`ffmpeg -ss 1 -i public/clip.mp4 -frames:v 1 head.png`),
   look at it, and set `headX`/`headY` to the torso centre (0–1), or the head centre with `around: "head"`.
4. **Timing.** Props use frames at 30 fps (frame = seconds × 30). Sync checklist ticks,
   toggles, tier drops and spotlight stops to the words in the voiceover — ask for the
   timestamps or read them off a transcript.
5. **Preview cheaply first.** Render a few stills before the full video:
   `npx remotion still src/index.ts <Id> out/check.png --frame=45 --props='<json>'`
   Look at them, fix, then render once:
   `npx remotion render src/index.ts <Id> out/<name>.mp4 --props='<json>'`
6. **Combining effects.** For a full reel, build a new composition with `<Series>` (see
   `src/Demo.tsx`) or layer effects with `<Sequence from=…>` over one continuous clip.
   Only the first layer should play audio; pass `muted` on others.
7. **Deliver** the MP4 (H.264, 1080×1920). `npm run demo` renders a showreel of all 24.

## Style rules

- Keep text inside the safe area: ~250 px clear at top and ~380 px at bottom (Instagram UI).
- One accent colour per effect; gold (`brand.gold`) for the key word or number.
- Snappy springs (damping 12–18); nothing slower than ~0.5 s to land.
- Persian lines: use the Vazirmatn font (`npm i @remotion/google-fonts`, then
  `import { loadFont } from "@remotion/google-fonts/Vazirmatn"; loadFont();` in Root.tsx).
- To restyle for a client, change only `brand.ts`.
