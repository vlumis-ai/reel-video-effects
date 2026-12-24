// G7. Disappear — snap your fingers (or wave) and you dissolve into sparks, leaving the empty room.
// Needs: the cut-out of you (scripts/cutout.py) AND a "clean plate": 1–2 s of the same shot with you
// out of frame. Filming: tripod, don't move the camera; finish the clip by stepping out and leaving the
// room empty for 2 seconds. Grab the plate with: ffmpeg -sseof -1 -i clip.mp4 -frames:v 1 public/plate.jpg
import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../../brand";
import { Cutout, Footage, FootageProps } from "../../layers";

export type DisappearProps = FootageProps & {
  /** Still of the empty room (public/). Without it, the background is the placeholder. */
  plate?: string;
  /** Frame the dissolve starts (the snap). */
  at?: number;
  /** Frames to fully vanish. */
  duration?: number;
  /** Where the sparks gather (roughly your body centre), 0–1 of frame. */
  x?: number;
  y?: number;
  sparkColor?: string;
};

export const Disappear: React.FC<DisappearProps> = ({
  videoSrc, cutoutDir, plate, at = 25, duration = 20, x = 0.5, y = 0.55, sparkColor = brand.gold,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = interpolate(frame, [at, at + duration], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (frame < at) return <Footage videoSrc={videoSrc} />;
  const sparks = Array.from({ length: 70 }, (_, i) => {
    const sx = x * width + (random(`x${i}`) - 0.5) * 620;
    const sy = y * height + (random(`y${i}`) - 0.5) * 1100;
    const delay = random(`d${i}`) * 0.5;
    const p = Math.max(0, Math.min(1, (t - delay) / 0.5));
    return { sx: sx + (random(`v${i}`) - 0.3) * 180 * p, sy: sy - 420 * p * (0.6 + random(`u${i}`)), p, r: 3 + random(`r${i}`) * 7 };
  });
  return (
    <AbsoluteFill>
      {plate ? (
        <AbsoluteFill><Img src={staticFile(plate)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></AbsoluteFill>
      ) : (
        <Footage />
      )}
      {/* you, dissolving: fade + blur + a bottom-to-top wipe */}
      <AbsoluteFill
        style={{
          opacity: 1 - t, filter: `blur(${t * 10}px) brightness(${1 + t * 0.8})`,
          transform: `scale(${1 + t * 0.04})`,
          WebkitMaskImage: `linear-gradient(to top, transparent ${t * 100}%, #000 ${t * 100 + 25}%)`,
          maskImage: `linear-gradient(to top, transparent ${t * 100}%, #000 ${t * 100 + 25}%)`,
        }}
      >
        <Cutout cutoutDir={cutoutDir} />
      </AbsoluteFill>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {sparks.map((s, i) =>
          s.p > 0 && s.p < 1 ? <circle key={i} cx={s.sx} cy={s.sy} r={s.r * (1 - s.p * 0.6)} fill={i % 3 ? sparkColor : brand.cream} opacity={1 - s.p} /> : null
        )}
      </svg>
    </AbsoluteFill>
  );
};
