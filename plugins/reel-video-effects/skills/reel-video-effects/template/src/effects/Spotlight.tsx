// 6. Spotlight: the frame goes dark except a soft circle that travels to each point of interest.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type SpotlightProps = FootageProps & {
  /** Stops the light moves through: x/y as 0–1 of the frame, radius in px, frame it arrives. */
  stops: { x: number; y: number; r?: number; at: number; caption?: string }[];
  darkness?: number;
};

export const Spotlight: React.FC<SpotlightProps> = ({ videoSrc, stops, darkness = 0.82 }) => {
  const frame = useCurrentFrame();
  const at = stops.map((s) => s.at);
  const opts = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const, easing: Easing.inOut(Easing.cubic) };
  const one = stops.length === 1;
  const x = one ? stops[0].x : interpolate(frame, at, stops.map((s) => s.x), opts);
  const y = one ? stops[0].y : interpolate(frame, at, stops.map((s) => s.y), opts);
  const r = one ? stops[0].r ?? 260 : interpolate(frame, at, stops.map((s) => s.r ?? 260), opts);
  const fadeIn = interpolate(frame, [0, 10], [0, darkness], { extrapolateRight: "clamp" });
  const current = [...stops].reverse().find((s) => frame >= s.at);
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle ${r}px at ${x * 100}% ${y * 100}%, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 70%, rgba(20,12,4,${fadeIn}) 100%)`,
        }}
      />
      {current?.caption && (
        <div
          dir={dirOf(current.caption)}
          style={{
            position: "absolute", left: 0, right: 0, top: `calc(${y * 100}% + ${r + 30}px)`, textAlign: "center",
            fontFamily, fontWeight: 800, fontSize: 56, color: brand.sand,
            opacity: interpolate(frame - current.at, [0, 8], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          {current.caption}
        </div>
      )}
    </AbsoluteFill>
  );
};
