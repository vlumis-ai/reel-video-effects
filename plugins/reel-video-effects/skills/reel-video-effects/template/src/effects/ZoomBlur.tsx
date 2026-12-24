// 16. Zoom Blur — a fast punch-in with a radial zoom blur, used as a cut between two shots.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Footage } from "../layers";

export type ZoomBlurProps = {
  /** First shot (public/). */
  videoSrc?: string;
  /** Second shot shown after the peak. Omit to punch in and back out on the same shot. */
  nextSrc?: string;
  /** Frame of the blur peak (the cut point). */
  at?: number;
  /** Frames from start of the zoom to the peak (and from peak to settle). */
  ramp?: number;
  /** Extra scale at the peak (0.35 = 135%). */
  strength?: number;
  /** Zoom centre, 0–1 of frame. */
  originX?: number;
  originY?: number;
  /** Ghost copies used for the blur; 5–7 looks smooth. More = slower render. */
  samples?: number;
};

export const ZoomBlur: React.FC<ZoomBlurProps> = ({
  videoSrc, nextSrc, at = 30, ramp = 8, strength = 0.35, originX = 0.5, originY = 0.4, samples = 6,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [at - ramp, at, at + ramp], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = t * t * (3 - 2 * t);
  const after = frame >= at && nextSrc;
  const src = after ? nextSrc : videoSrc;
  const scale = 1 + strength * ease;
  const origin = `${originX * 100}% ${originY * 100}%`;
  const ghosts = ease > 0.02 ? samples : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: origin }}>
        <Footage videoSrc={src} muted={!!after} />
      </AbsoluteFill>
      {Array.from({ length: ghosts }).map((_, k) => (
        <AbsoluteFill
          key={k}
          style={{
            transform: `scale(${scale * (1 + ((k + 1) / samples) * 0.22 * ease)})`,
            transformOrigin: origin, opacity: (0.55 / (k + 1.5)) * ease,
          }}
        >
          <Footage videoSrc={src} muted />
        </AbsoluteFill>
      ))}
      <AbsoluteFill style={{ background: "#fff", opacity: ease * 0.18 }} />
    </AbsoluteFill>
  );
};
