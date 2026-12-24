// 1. Giant text rising up BEHIND the presenter.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Cutout, Footage, FootageProps } from "../layers";

export type TextBehindProps = FootageProps & {
  text: string;
  color?: string;
  /** Vertical centre of the word, 0–1 of frame height (0.3 ≈ around the head). */
  y?: number;
  fontSize?: number;
  startFrame?: number;
};

export const TextBehind: React.FC<TextBehindProps> = ({
  videoSrc, cutoutDir, text, color = brand.gold, y = 0.3, fontSize = 330, startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const p = spring({ frame: frame - startFrame, fps, config: { damping: 18, mass: 0.9 } });
  const rise = interpolate(p, [0, 1], [height * 0.45, 0]);
  const scaleY = interpolate(p, [0, 1], [0.6, 1]);
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <AbsoluteFill style={{ alignItems: "center", top: height * y - fontSize / 2, height: fontSize * 1.2 }}>
        <div
          dir={dirOf(text)}
          style={{
            fontFamily, fontWeight: 900, fontSize, lineHeight: 1, color,
            letterSpacing: -8, whiteSpace: "nowrap",
            transform: `translateY(${rise}px) scaleY(${scaleY})`,
            opacity: Math.min(1, p * 1.5),
            textShadow: "0 20px 60px rgba(0,0,0,.35)",
          }}
        >
          {text}
        </div>
      </AbsoluteFill>
      <Cutout cutoutDir={cutoutDir} />
    </AbsoluteFill>
  );
};
