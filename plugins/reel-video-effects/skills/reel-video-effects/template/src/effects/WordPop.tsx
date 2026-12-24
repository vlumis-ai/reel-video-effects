// 11. Word Pop — caption words pop in one at a time with a springy overshoot.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type WordPopProps = FootageProps & {
  /** The caption line. Words appear in order. */
  text: string;
  /** Exact frame for each word (sync to voiceover). If omitted, words are spaced by framesPerWord. */
  wordFrames?: number[];
  framesPerWord?: number;
  startFrame?: number;
  /** Words (case-insensitive) drawn in the accent colour and slightly bigger. */
  highlight?: string[];
  /** Vertical centre of the caption, 0–1 of frame height. */
  y?: number;
  fontSize?: number;
  color?: string;
  accent?: string;
  /** Show only the last N words (rolling caption). 0 = keep all. */
  window?: number;
};

export const WordPop: React.FC<WordPopProps> = ({
  videoSrc, text, wordFrames, framesPerWord = 6, startFrame = 0, highlight = [], y = 0.62,
  fontSize = 92, color = brand.cream, accent = brand.gold, window = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const words = text.split(/\s+/).filter(Boolean);
  const hl = new Set(highlight.map((w) => w.toLowerCase()));
  const at = (i: number) => wordFrames?.[i] ?? startFrame + i * framesPerWord;
  const shown = words.map((w, i) => ({ w, i })).filter(({ i }) => frame >= at(i));
  const visible = window > 0 ? shown.slice(-window) : shown;
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <div
        dir={dirOf(text)}
        style={{
          position: "absolute", left: 80, right: 80, top: height * y, transform: "translateY(-50%)",
          display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline",
          columnGap: fontSize * 0.28, rowGap: 6,
        }}
      >
        {visible.map(({ w, i }) => {
          const s = spring({ frame: frame - at(i), fps, config: { damping: 11, stiffness: 220, mass: 0.6 } });
          const isHl = hl.has(w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""));
          return (
            <span
              key={i}
              style={{
                display: "inline-block", fontFamily, fontWeight: 900,
                fontSize: isHl ? fontSize * 1.18 : fontSize, lineHeight: 1.1,
                color: isHl ? accent : color,
                transform: `scale(${interpolate(s, [0, 1], [0.3, 1])}) translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
                opacity: Math.min(1, s * 2),
                textShadow: "0 0 3px rgba(0,0,0,.7), 0 6px 24px rgba(0,0,0,.55)",
                WebkitTextStroke: isHl ? `2px ${brand.ink}` : undefined, paintOrder: "stroke fill",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
