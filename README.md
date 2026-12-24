# Reel Video Effects — a Claude skill

**24 pro motion effects for Instagram reels.** Record a talking-head clip, tell Claude which effect you want, and get back a finished 1080×1920 MP4.

| # | Ask Claude for… | Effect |
|---|---|---|
| 1 | "big text rising behind me" | Text behind the presenter |
| 2 | "video thumbnails orbiting my body" (or head) | Orbiting thumbnails |
| 3 | "one word stays still while the pages change" | Anchored word |
| 4 | "freeze frame at 0:03 with a label" | Freeze frame |
| 5 | "glass panels" | Frosted glass cards |
| 6 | "spotlight on X" | Moving spotlight |
| 7 | "number counting up to 10,000" | Count-up |
| 8 | "checklist that ticks itself" | Auto checklist |
| 9 | "tier list" | Tier list |
| 10 | "Apple / iPhone toggles" | iOS-style toggles |
| 11 | "word pop captions" | Words popping in |
| 12 | "B&W photo cards" | Photo cards around you |
| 13 | "3D carousel of the rooms" | 3D carousel |
| 14 | "stacked words" | Stacked words |
| 15 | "photo text" | Word filled with the video |
| 16 | "zoom blur transition" | Zoom blur |
| 17 | "map card" | Location card |
| 18 | "finger portal" | Draw a circle to open the next shot |
| 19 | "music scroll" | Flick through a song list |
| 20 | "story portal" | Tap into a story |
| 21 | "logo spin" | Logos spinning on your finger |
| 22 | "clap cut" | Cut on a clap |
| 23 | "knockout captions" | Big knockout captions |
| 24 | "disappear" | Vanish from the shot |

Effects 18–24 fire on a gesture you make on camera. [SKILL.md](plugins/reel-video-effects/skills/reel-video-effects/SKILL.md) explains how to film each one.

Persian (Farsi) text automatically renders right-to-left with the Vazirmatn font.

## Install

### Claude Code
```
/plugin marketplace add vlumis-ai/reel-video-effects
/plugin install reel-video-effects@reel-video-effects
```
Then ask: `/reel-video-effects add big text rising behind me` and give it your video file.

### Claude app (web / desktop)
1. Download **reel-video-effects.zip** from the [Releases](../../releases) page.
2. Add it as a skill in Claude's settings (look for the Skills section).
3. Start a chat, attach your clip, and ask for an effect.

> The skill renders video, so it needs an environment where Claude can run code (Claude Code, or the Claude app with code execution turned on).

## Requirements
- Node.js 18+ and FFmpeg
- Python 3 with `rembg[cpu]` and `pillow` — only for effects that cut you out of the background (1, 2, 13, 24, and optionally 12 and 23)
- Python 3 with `mediapipe`, `opencv-python-headless` and `numpy` — optional, for finding gesture positions automatically
- Remotion is installed automatically from the template (`npm install`)

## Make it yours
All colours live in one file: `plugins/reel-video-effects/skills/reel-video-effects/template/src/brand.ts`. Change them to match your brand.

## License
- This skill: no license chosen yet.
- **Remotion** (the video engine this skill uses) is free for individuals and companies of up to 3 people; larger companies need a [Remotion company license](https://www.remotion.dev/license).

---

<div dir="rtl">

## فارسی

**۲۴ افکت حرفه‌ای برای ریلز اینستاگرام با Claude.** یه ویدیو از خودت بگیر، به Claude بگو چه افکتی می‌خوای، و ویدیوی آماده‌ی ۱۰۸۰×۱۹۲۰ تحویل بگیر.

**نصب در Claude Code:**

</div>

```
/plugin marketplace add vlumis-ai/reel-video-effects
/plugin install reel-video-effects@reel-video-effects
```

<div dir="rtl">

**نصب در اپ Claude (وب یا دسکتاپ):**
۱. فایل **reel-video-effects.zip** رو از بخش Releases دانلود کن.
۲. توی تنظیمات Claude، در بخش Skills اضافه‌اش کن.
۳. ویدیوت رو بفرست و بنویس مثلاً: «/reel-video-effects یه متن بزرگ پشت سرم بیاد بالا».

**پیش‌نیازها:** Node.js، FFmpeg، و برای افکت‌هایی که تو رو از پس‌زمینه جدا می‌کنن (۱، ۲، ۱۳، ۲۴ و گاهی ۱۲ و ۲۳) پایتون با `rembg`.

**رنگ‌ها:** همه‌ی رنگ‌ها توی فایل `brand.ts` هستن؛ با رنگ‌های برند خودت عوضشون کن.

متن فارسی خودکار راست‌به‌چپ و با فونت وزیرمتن نمایش داده می‌شه.

</div>
