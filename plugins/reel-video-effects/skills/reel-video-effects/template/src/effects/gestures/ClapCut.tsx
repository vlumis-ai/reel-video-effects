// G5. Clap Cut — clap and the shot cuts on the beat: flash, shockwave ring from your hands, camera shake.
// Filming: clap once, hands in front of your chest; film the next shot (new outfit/place) right after
// and start it on a clap too. Find the clap frame by the audio spike (see SKILL.md).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../brand";
import { Footage, NextFootage } from "../../layers";

export type ClapCutProps = {
  videoSrc?: string;
  nextSrc?: string;
  /** Frame of the clap (the cut). */
  at?: number;
  /** Hands position, 0–1 of frame. */
  x?: number;
  y?: number;
  /** Shake strength in px. */
  shake?: number;
};

export const ClapCut: React.FC<ClapCutProps> = ({ videoSrc, nextSrc, at = 30, x = 0.5, y = 0.55, shake = 26 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const d = frame - at;
  const after = d >= 0;
  const flash = interpolate(d, [-1, 0, 5], [0, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const decay = interpolate(d, [0, 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sx = Math.sin(d * 2.7) * shake * decay;
  const sy = Math.cos(d * 3.3) * shake * 0.6 * decay;
  const zoom = 1 + 0.08 * decay;
  const wave = interpolate(d, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${zoom})` }}>
        {after ? <NextFootage src={nextSrc} /> : <Footage videoSrc={videoSrc} />}
      </AbsoluteFill>
      {after && wave < 1 && (
        <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
          <circle cx={x * width} cy={y * height} r={40 + wave * 900} fill="none" stroke={brand.cream} strokeWidth={30 * (1 - wave)} opacity={1 - wave} />
          <circle cx={x * width} cy={y * height} r={20 + wave * 600} fill="none" stroke={brand.gold} strokeWidth={14 * (1 - wave)} opacity={1 - wave} />
        </svg>
      )}
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};
