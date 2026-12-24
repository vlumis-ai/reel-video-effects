// G6. Knockout Captions — a small script word sits over a big chrome/gold 3D word ("say / GOODBYE").
// Each phrase punches in on its frame. Optionally the big word goes BEHIND you (needs the cut-out).
// Filming: talk normally; leave space around your chest for the big word. Give the transcript timings.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../../brand";
import { Cutout, Footage, FootageProps } from "../../layers";

export type KnockoutCaptionsProps = FootageProps & {
  /** Phrases in order. `small` is the script word, `big` the chrome word. Each shows until the next `at`. */
  phrases: { small?: string; big: string; at: number }[];
  /** Vertical centre of the big word, 0–1 of frame. */
  y?: number;
  fontSize?: number;
  /** "chrome" (silver), "gold" or "brand" (Vlumis gold→rust). */
  finish?: "chrome" | "gold" | "brand";
  /** Put the big word behind the presenter (needs cutoutDir). */
  behind?: boolean;
  scriptFont?: string;
};

const FINISH = {
  chrome: "linear-gradient(180deg,#ffffff 0%,#d6dbe2 30%,#6b7380 48%,#f2f4f7 54%,#9aa3ad 75%,#ffffff 100%)",
  gold: "linear-gradient(180deg,#fff6d8 0%,#f0c868 30%,#8a5a14 48%,#ffe7a3 55%,#b8853a 78%,#fff3c4 100%)",
  brand: `linear-gradient(180deg,${brand.cream} 0%,${brand.sand} 30%,${brand.rust} 50%,${brand.sand} 58%,${brand.gold} 80%,${brand.cream} 100%)`,
};

export const KnockoutCaptions: React.FC<KnockoutCaptionsProps> = ({
  videoSrc, cutoutDir, phrases, y = 0.55, fontSize = 170, finish = "gold", behind = false,
  scriptFont = "'Snell Roundhand', 'Brush Script MT', 'Segoe Script', cursive",
}) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const idx = phrases.reduce((acc, p, i) => (frame >= p.at ? i : acc), -1);
  const p = idx >= 0 ? phrases[idx] : null;
  const s = p ? spring({ frame: frame - p.at, fps, config: { damping: 12, mass: 0.6 } }) : 0;
  const shimmer = p ? ((frame - p.at) * 3) % 200 : 0;
  // stacked dark offsets give the extruded "3D" edge
  const extrude = Array.from({ length: 8 }, (_, k) => `0 ${k + 1}px 0 rgba(40,28,10,${0.55 - k * 0.04})`).join(",");
  const big = p && (
    <AbsoluteFill style={{ alignItems: "center", top: height * y - fontSize / 2, height: fontSize * 1.3 }}>
      <div
        dir={dirOf(p.big)}
        style={{
          fontFamily, fontWeight: 900, fontSize, lineHeight: 1, letterSpacing: -fontSize * 0.03, whiteSpace: "nowrap",
          transform: `scale(${interpolate(s, [0, 1], [1.6, 1])})`, opacity: Math.min(1, s * 2),
          filter: "drop-shadow(0 18px 30px rgba(0,0,0,.45))",
          position: "relative",
        }}
      >
        <span style={{ position: "absolute", inset: 0, color: "transparent", textShadow: extrude }}>{p.big}</span>
        <span style={{ position: "relative", backgroundImage: FINISH[finish], backgroundSize: "100% 200%", backgroundPosition: `0 ${shimmer}%`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
          {p.big}
        </span>
      </div>
    </AbsoluteFill>
  );
  const small = p?.small && (
    <div style={{ position: "absolute", width: "100%", textAlign: "center", top: height * y - fontSize * 0.95, fontFamily: scriptFont, fontStyle: "italic", fontSize: fontSize * 0.5, color: "#fff", textShadow: "0 4px 18px rgba(0,0,0,.5)", opacity: Math.min(1, s * 2), transform: `translateX(${-fontSize * 0.8}px) translateY(${interpolate(s, [0, 1], [-30, 0])}px) rotate(-6deg)` }}>
      {p.small}
    </div>
  );
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      {behind ? (
        <>
          {big}
          <Cutout cutoutDir={cutoutDir} />
        </>
      ) : (
        big
      )}
      {small}
    </AbsoluteFill>
  );
};
