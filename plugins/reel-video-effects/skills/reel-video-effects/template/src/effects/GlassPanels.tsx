// 5. Frosted-glass panels sliding in over the footage.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type GlassPanelsProps = FootageProps & {
  panels: { title: string; body?: string }[];
  /** Frames between each panel's entrance. */
  stagger?: number;
  /** Top of the stack, 0–1 of frame height. */
  top?: number;
};

export const GlassPanels: React.FC<GlassPanelsProps> = ({ videoSrc, panels, stagger = 12, top = 0.12 }) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <div style={{ position: "absolute", top: height * top, left: 70, right: 70, display: "flex", flexDirection: "column", gap: 34 }}>
        {panels.map((p, i) => {
          const s = spring({ frame: frame - i * stagger, fps, config: { damping: 16 } });
          const fromLeft = i % 2 === 0;
          return (
            <div
              key={i}
              dir={dirOf(p.title)}
              style={{
                transform: `translateX(${interpolate(s, [0, 1], [fromLeft ? -700 : 700, 0])}px)`,
                opacity: s, padding: "36px 44px", borderRadius: 36,
                background: "rgba(250,246,240,0.16)",
                backdropFilter: "blur(28px) saturate(160%)", WebkitBackdropFilter: "blur(28px) saturate(160%)",
                border: "2px solid rgba(250,246,240,0.45)",
                boxShadow: "0 24px 60px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.5)",
                fontFamily, color: brand.cream,
              }}
            >
              <div style={{ fontSize: 58, fontWeight: 800 }}>{p.title}</div>
              {p.body && <div style={{ fontSize: 38, marginTop: 10, opacity: 0.9 }}>{p.body}</div>}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
