// 10. Apple-style (iOS) toggles flipping on one by one.
import React from "react";
import { AbsoluteFill, interpolateColors, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type AppleTogglesProps = FootageProps & {
  title?: string;
  /** `at` = frame the switch flips; `on` = end state (false lets you show one switching off). */
  toggles: { label: string; at: number; on?: boolean }[];
  y?: number;
};

const Switch: React.FC<{ p: number }> = ({ p }) => (
  <div style={{ width: 150, height: 90, borderRadius: 45, padding: 7, boxSizing: "border-box",
    background: interpolateColors(p, [0, 1], ["#D1D1D6", brand.teal]) }}>
    <div style={{ width: 76, height: 76, borderRadius: 38, background: "white", boxShadow: "0 4px 10px rgba(0,0,0,.25)",
      transform: `translateX(${p * 60}px)` }} />
  </div>
);

export const AppleToggles: React.FC<AppleTogglesProps> = ({ videoSrc, title, toggles, y = 0.16 }) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <div style={{ position: "absolute", top: height * y, left: 70, right: 70, borderRadius: 44, background: "rgba(250,246,240,0.96)", padding: "20px 44px", fontFamily, boxShadow: "0 30px 80px rgba(0,0,0,.3)" }}>
        {title && <div dir={dirOf(title)} style={{ fontSize: 44, fontWeight: 700, color: "#8E8E93", padding: "20px 0 6px" }}>{title}</div>}
        {toggles.map((t, i) => {
          const s = spring({ frame: frame - t.at, fps, config: { damping: 14, stiffness: 180 } });
          const p = t.on === false ? 1 - s : s;
          return (
            <div key={i} dir={dirOf(t.label)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "28px 0", borderTop: i ? "2px solid #E5E5EA" : "none" }}>
              <span style={{ fontSize: 50, fontWeight: 600, color: brand.ink }}>{t.label}</span>
              <Switch p={p} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
