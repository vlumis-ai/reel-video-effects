// A showreel of all 24 effects, 2 seconds each, on placeholder footage.
import React from "react";
import { Series } from "remotion";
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

const S = 60;
export const DEMO_FRAMES = S * 24;

export const Demo: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={S}><TextBehind text="AI" /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><OrbitThumbnails items={[{ label: "Claude" }, { label: "Reels" }, { label: "Agents" }, { label: "Vlumis" }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><AnchoredWord anchor="AI" pageSeconds={0.6} pages={[{ before: "Learn", after: "today" }, { before: "Build", after: "agents", bg: "#1E1408", color: "#FAF6F0" }, { before: "Grow", after: "faster", bg: "#4A8B7E", color: "#FAF6F0" }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><FreezeFrame freezeAt={15} label="Freeze!" /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><GlassPanels stagger={8} panels={[{ title: "Glass", body: "panels" }, { title: "ابزار هوش مصنوعی", body: "فارسی هم کار می‌کند" }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><Spotlight stops={[{ x: 0.5, y: 0.25, r: 240, at: 0, caption: "Spotlight" }, { x: 0.5, y: 0.6, r: 200, at: 35 }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><CountUp to={3400} label="comments" durationSeconds={1.2} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><AutoChecklist title="Checklist" items={[{ text: "Hook", at: 12 }, { text: "Captions", at: 26 }, { text: "CTA", at: 40 }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><TierList items={[{ label: "Claude", tier: 0, at: 5 }, { label: "GPT", tier: 1, at: 18 }, { label: "Other", tier: 3, at: 30 }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><AppleToggles title="Settings" toggles={[{ label: "Autopilot", at: 10 }, { label: "Captions", at: 25 }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><WordPop text="Word by word pop" framesPerWord={8} highlight={["pop"]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><BWCards stagger={6} cards={[{ label: "Then" }, { label: "Now" }, { label: "Next" }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><Carousel3D period={4} items={[{ label: "Kitchen" }, { label: "Pool" }, { label: "Dock" }, { label: "Deck" }, { label: "View" }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><StackedWords lines={[{ text: "for the", size: "sm" }, { text: "people", size: "lg" }, { text: "who", size: "sm" }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><PhotoText text="VLUMIS" fontSize={230} openAt={42} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><ZoomBlur at={30} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><MapCard place="Port Moody" region="British Columbia" chips={["Vlumis HQ"]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><FingerPortal at={15} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><MusicScroll at={12} scrollFrames={22} songs={[{ title: "Morning Focus", artist: "Lo-fi Desk" }, { title: "Deep Work", artist: "Studio Calm" }, { title: "Night Drive", artist: "Synth Coast" }, { title: "Our Song", artist: "Vlumis" }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><StoryPortal at={15} storySeconds={1.5} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><LogoSpin at={5} stagger={5} logos={[{ label: "AI" }, { label: "UX" }, { label: "LMS", color: "#B8853A" }, { label: "OD", color: "#4A8B7E" }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><ClapCut at={25} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><KnockoutCaptions phrases={[{ small: "say", big: "goodbye", at: 3 }, { small: "to", big: "editing", at: 32 }]} /></Series.Sequence>
    <Series.Sequence durationInFrames={S}><Disappear at={15} /></Series.Sequence>
  </Series>
);
