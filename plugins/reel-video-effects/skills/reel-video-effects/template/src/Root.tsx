import React from "react";
import { Composition } from "remotion";
import { REEL } from "./brand";
import { Demo, DEMO_FRAMES } from "./Demo";
import { TextBehind } from "./effects/TextBehind";
import { OrbitThumbnails } from "./effects/OrbitThumbnails";
import { AnchoredWord } from "./effects/AnchoredWord";
import { FreezeFrame } from "./effects/FreezeFrame";
import { GlassPanels } from "./effects/GlassPanels";
import { Spotlight } from "./effects/Spotlight";
import { CountUp } from "./effects/CountUp";
import { AutoChecklist } from "./effects/AutoChecklist";
import { TierList } from "./effects/TierList";
import { AppleToggles } from "./effects/AppleToggles";
import { WordPop } from "./effects/WordPop";
import { BWCards } from "./effects/BWCards";
import { Carousel3D } from "./effects/Carousel3D";
import { StackedWords } from "./effects/StackedWords";
import { PhotoText } from "./effects/PhotoText";
import { ZoomBlur } from "./effects/ZoomBlur";
import { MapCard } from "./effects/MapCard";
import { FingerPortal } from "./effects/gestures/FingerPortal";
import { MusicScroll } from "./effects/gestures/MusicScroll";
import { StoryPortal } from "./effects/gestures/StoryPortal";
import { LogoSpin } from "./effects/gestures/LogoSpin";
import { ClapCut } from "./effects/gestures/ClapCut";
import { KnockoutCaptions } from "./effects/gestures/KnockoutCaptions";
import { Disappear } from "./effects/gestures/Disappear";

const base = { ...REEL, durationInFrames: 90 };

// Each effect is its own composition so it can be rendered alone:
//   npx remotion render src/index.ts <Id> out/<id>.mp4 --props='{"videoSrc":"clip.mp4", ...}'
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Demo" component={Demo} {...REEL} durationInFrames={DEMO_FRAMES} />
    <Composition id="TextBehind" component={TextBehind} {...base} defaultProps={{ text: "AI" }} />
    <Composition id="OrbitThumbnails" component={OrbitThumbnails} {...base} durationInFrames={180}
      defaultProps={{ items: [{ label: "Claude" }, { label: "Remotion" }, { label: "Vlumis" }, { label: "Agents" }, { label: "Reels" }] }} />
    <Composition id="AnchoredWord" component={AnchoredWord} {...base}
      defaultProps={{ anchor: "AI", pages: [{ before: "Learn", after: "today" }, { before: "Build with", after: "agents", bg: "#1E1408", color: "#FAF6F0" }, { before: "Grow with", after: "Vlumis", bg: "#4A8B7E", color: "#FAF6F0" }] }} />
    <Composition id="FreezeFrame" component={FreezeFrame} {...base} defaultProps={{ freezeAt: 30, label: "This moment ↓" }} />
    <Composition id="GlassPanels" component={GlassPanels} {...base}
      defaultProps={{ panels: [{ title: "Step 1", body: "Record your clip" }, { title: "Step 2", body: "Ask Claude for an effect" }, { title: "Step 3", body: "Render & post" }] }} />
    <Composition id="Spotlight" component={Spotlight} {...base}
      defaultProps={{ stops: [{ x: 0.5, y: 0.3, r: 260, at: 0, caption: "Look here" }, { x: 0.3, y: 0.65, r: 200, at: 45, caption: "…then here" }] }} />
    <Composition id="CountUp" component={CountUp} {...base} defaultProps={{ to: 10000, suffix: "+", label: "followers" }} />
    <Composition id="AutoChecklist" component={AutoChecklist} {...base}
      defaultProps={{ title: "Reel checklist", items: [{ text: "Hook in 2s", at: 15 }, { text: "Captions on", at: 35 }, { text: "One clear CTA", at: 55 }] }} />
    <Composition id="TierList" component={TierList} {...base}
      defaultProps={{ items: [{ label: "Claude", tier: 0, at: 10 }, { label: "GPT", tier: 1, at: 30 }, { label: "Gemini", tier: 1, at: 45 }, { label: "Other", tier: 3, at: 60 }] }} />
    <Composition id="AppleToggles" component={AppleToggles} {...base}
      defaultProps={{ title: "Settings", toggles: [{ label: "Autopilot", at: 15 }, { label: "Captions", at: 35 }, { label: "Brand colours", at: 55 }] }} />
    <Composition id="WordPop" component={WordPop} {...base}
      defaultProps={{ text: "This view sells the whole house", framesPerWord: 7, highlight: ["view"] }} />
    <Composition id="BWCards" component={BWCards} {...base}
      defaultProps={{ cards: [{ label: "1962" }, { label: "Kitchen" }, { label: "Dock" }, { label: "Porch" }] }} />
    <Composition id="Carousel3D" component={Carousel3D} {...base} durationInFrames={210}
      defaultProps={{ items: [{ label: "Kitchen" }, { label: "Pool" }, { label: "Dock" }, { label: "Primary" }, { label: "Deck" }, { label: "View" }] }} />
    <Composition id="StackedWords" component={StackedWords} {...base}
      defaultProps={{ lines: [{ text: "for the", size: "sm" }, { text: "people", size: "lg" }, { text: "who", size: "sm" }] }} />
    <Composition id="PhotoText" component={PhotoText} {...base} defaultProps={{ text: "LAKE", caption: "Lake Norman, NC", openAt: 60 }} />
    <Composition id="ZoomBlur" component={ZoomBlur} {...base} defaultProps={{ at: 45 }} />
    <Composition id="MapCard" component={MapCard} {...base}
      defaultProps={{ place: "Lake Norman", region: "North Carolina, USA", chips: ["Waterfront", "4 bd"] }} />
    <Composition id="FingerPortal" component={FingerPortal} {...base} defaultProps={{ at: 25 }} />
    <Composition id="MusicScroll" component={MusicScroll} {...base}
      defaultProps={{ at: 20, songs: [{ title: "Morning Focus", artist: "Lo-fi Desk" }, { title: "Deep Work", artist: "Studio Calm" }, { title: "Launch Day", artist: "Vlumis" }, { title: "Night Drive", artist: "Synth Coast" }, { title: "Ship It", artist: "The Builders" }, { title: "Our Song", artist: "Vlumis" }] }} />
    <Composition id="StoryPortal" component={StoryPortal} {...base} defaultProps={{ at: 25, handle: "vlumis" }} />
    <Composition id="LogoSpin" component={LogoSpin} {...base}
      defaultProps={{ at: 10, logos: [{ label: "AI" }, { label: "UX" }, { label: "LMS", color: "#B8853A" }, { label: "HR" }, { label: "OD", color: "#4A8B7E" }] }} />
    <Composition id="ClapCut" component={ClapCut} {...base} defaultProps={{ at: 40 }} />
    <Composition id="KnockoutCaptions" component={KnockoutCaptions} {...base}
      defaultProps={{ phrases: [{ small: "say", big: "goodbye", at: 5 }, { small: "to", big: "editing", at: 45 }] }} />
    <Composition id="Disappear" component={Disappear} {...base} defaultProps={{ at: 25 }} />
  </>
);
