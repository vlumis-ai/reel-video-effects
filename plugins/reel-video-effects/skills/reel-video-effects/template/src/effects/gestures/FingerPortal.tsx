// G1. Finger Portal — a glowing ring opens at your fingertip and grows until the next shot fills the frame.
// Filming: hold one finger up toward the lens, then "draw" a small circle. Film the next shot right after.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { brand } from "../../brand";
import { Footage, NextFootage } from "../../layers";

export type FingerPortalProps = {
  videoSrc?: string;
  /** Shot revealed inside the portal. */
  nextSrc?: string;
  /** Frame the portal starts opening (the gesture). */
  at?: number;
  /** Frames for the portal to fill the screen. */
  duration?: number;
  /** Fingertip position, 0–1 of frame (scripts/find_hand.py can read it off the clip). */
  x?: number;
  y?: number;
  ringColor?: string;
};

export const FingerPortal: React.FC<FingerPortalProps> = ({
  videoSrc, nextSrc, at = 20, duration = 22, x = 0.62, y = 0.38, ringColor = brand.gold,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const maxR = Math.hypot(Math.max(x, 1 - x) * width, Math.max(y, 1 - y) * height) + 40;
  const t = interpolate(frame, [at, at + duration], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.7, 0, 0.3, 1) });
  // small "wobble" pause at the start: portal sparks to ~60px, then expands
  const spark = interpolate(frame, [at - 6, at], [0, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const r = frame < at ? spark : 60 + t * (maxR - 60);
  const cx = x * width, cy = y * height;
  const ringA = frame < at - 6 ? 0 : 1 - t;
  const done = t >= 1;
  return (
    <AbsoluteFill>
      {!done && <Footage videoSrc={videoSrc} />}
      <AbsoluteFill style={{ clipPath: done ? undefined : `circle(${r}px at ${cx}px ${cy}px)`, transform: `scale(${interpolate(t, [0, 1], [1.25, 1])})`, transformOrigin: `${cx}px ${cy}px` }}>
        <NextFootage src={nextSrc} muted={!done} />
      </AbsoluteFill>
      {ringA > 0 && (
        <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <filter id="fp-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
          </defs>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={ringColor} strokeWidth={18} opacity={ringA * 0.8} filter="url(#fp-glow)" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={brand.cream} strokeWidth={5} opacity={ringA} />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2 + frame * 0.15;
            return <circle key={i} cx={cx + Math.cos(a) * (r + 14)} cy={cy + Math.sin(a) * (r + 14)} r={5} fill={ringColor} opacity={ringA} />;
          })}
        </svg>
      )}
    </AbsoluteFill>
  );
};
