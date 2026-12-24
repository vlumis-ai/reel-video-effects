// 8. A checklist that ticks itself, one item at a time (sync `at` to the voiceover).
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type AutoChecklistProps = FootageProps & {
  title?: string;
  /** `at` = frame when the item gets ticked. Items appear 12 frames before. */
  items: { text: string; at: number }[];
  y?: number;
};

const Check: React.FC<{ p: number }> = ({ p }) => (
  <svg width="70" height="70" viewBox="0 0 70 70">
    <rect x="3" y="3" width="64" height="64" rx="18" fill={p > 0 ? brand.teal : "transparent"} stroke={p > 0 ? brand.teal : brand.sand} strokeWidth="5" />
    <path d="M18 36 L30 48 L53 22" fill="none" stroke={brand.cream} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray="60" strokeDashoffset={60 * (1 - p)} />
  </svg>
);

export const AutoChecklist: React.FC<AutoChecklistProps> = ({ videoSrc, title, items, y = 0.14 }) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <div style={{ position: "absolute", top: height * y, left: 80, right: 80, padding: 50, borderRadius: 40, background: "rgba(250,246,240,0.94)", fontFamily, boxShadow: "0 30px 80px rgba(0,0,0,.3)" }}>
        {title && <div dir={dirOf(title)} style={{ fontSize: 62, fontWeight: 900, color: brand.ink, marginBottom: 26 }}>{title}</div>}
        {items.map((it, i) => {
          const appear = spring({ frame: frame - (it.at - 12), fps, config: { damping: 15 } });
          const tick = interpolate(frame, [it.at, it.at + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={i} dir={dirOf(it.text)} style={{ display: "flex", alignItems: "center", gap: 26, margin: "20px 0", opacity: appear, transform: `translateY(${(1 - appear) * 30}px)` }}>
              <Check p={tick} />
              <span style={{ fontSize: 48, fontWeight: 600, color: tick > 0.5 ? brand.deepTeal : brand.ink, textDecoration: tick >= 1 ? "line-through" : "none", textDecorationThickness: 4 }}>
                {it.text}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
