// 14. Stacked Words — a short phrase stacked tight in mixed sizes ("for the / PEOPLE / who").
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type StackedWordsProps = FootageProps & {
  /** Each line with its size. "lg" lines are the key words. */
  lines: { text: string; size?: "sm" | "md" | "lg"; color?: string; at?: number }[];
  /** Frames between lines when a line has no `at`. */
  stagger?: number;
  /** Block centre, 0–1 of frame. */
  x?: number;
  y?: number;
  /** Base size in px; sm = 0.42×, md = 0.65×, lg = 1×. */
  fontSize?: number;
  align?: "left" | "center" | "right";
};

const SCALE = { sm: 0.42, md: 0.65, lg: 1 } as const;

export const StackedWords: React.FC<StackedWordsProps> = ({
  videoSrc, lines, stagger = 5, x = 0.5, y = 0.45, fontSize = 190, align = "center",
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <div
        style={{
          position: "absolute", left: width * x, top: height * y,
          transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column",
          alignItems: align === "left" ? "flex-start" : align === "right" ? "flex-end" : "center",
        }}
      >
        {lines.map((l, i) => {
          const size = fontSize * SCALE[l.size ?? "md"];
          const s = spring({ frame: frame - (l.at ?? i * stagger), fps, config: { damping: 14, mass: 0.6 } });
          const big = (l.size ?? "md") === "lg";
          return (
            <div
              key={i}
              dir={dirOf(l.text)}
              style={{
                fontFamily, fontWeight: big ? 900 : 600, fontSize: size, lineHeight: big ? 1.02 : 1.1,
                letterSpacing: big ? -size * 0.04 : 0, whiteSpace: "nowrap",
                color: l.color ?? (big ? brand.cream : "rgba(250,246,240,.9)"),
                textShadow: "0 8px 30px rgba(0,0,0,.45)",
                opacity: Math.min(1, s * 1.8),
                transform: `translateY(${interpolate(s, [0, 1], [size * 0.5, 0])}px) scale(${interpolate(s, [0, 1], [big ? 1.25 : 0.9, 1])})`,
              }}
            >
              {l.text}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
