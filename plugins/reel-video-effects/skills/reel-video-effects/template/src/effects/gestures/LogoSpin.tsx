// G4. Logo Spin — raise one finger and app logos pop out around you one after another, each spinning in place.
// Filming: raise one finger to about head height and hold it still for ~2 seconds, looking at the lens.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, fontFamily } from "../../brand";
import { Footage, FootageProps } from "../../layers";

export type LogoSpinProps = FootageProps & {
  /** Logos (images in public/ — use ones you have the right to show) or short text labels. */
  logos: { image?: string; label?: string; color?: string }[];
  /** Frame the first logo pops. */
  at?: number;
  /** Frames between logos. */
  stagger?: number;
  /** Fingertip / burst origin, 0–1 of frame. */
  x?: number;
  y?: number;
  /** Arc radius around the origin in px. */
  radius?: number;
  /** Arc span in degrees, centred above the origin. */
  arc?: number;
  size?: number;
};

export const LogoSpin: React.FC<LogoSpinProps> = ({
  videoSrc, logos, at = 10, stagger = 7, x = 0.5, y = 0.42, radius = 360, arc = 200, size = 150,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const ox = x * width, oy = y * height;
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      {logos.map((l, i) => {
        const start = at + i * stagger;
        const s = spring({ frame: frame - start, fps, config: { damping: 11, mass: 0.7 } });
        if (frame < start) return null;
        const n = Math.max(1, logos.length - 1);
        const ang = ((-90 - arc / 2 + (arc * i) / n) * Math.PI) / 180;
        const tx = ox + Math.cos(ang) * radius * s;
        const ty = oy + Math.sin(ang) * radius * s;
        // two fast turns on the Y axis, settling face-forward
        const turn = spring({ frame: frame - start, fps, config: { damping: 20, mass: 1.2 }, durationInFrames: 30 });
        const spin = (1 - turn) * 720;
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: tx - size / 2, top: ty - size / 2, width: size, height: size,
              transform: `scale(${s}) rotateY(${spin}deg)`, borderRadius: size * 0.24, overflow: "hidden",
              background: l.color ?? brand.cream, boxShadow: "0 18px 40px rgba(0,0,0,.4)",
              display: "flex", alignItems: "center", justifyContent: "center", backfaceVisibility: "visible",
            }}
          >
            {l.image ? (
              <Img src={staticFile(l.image)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            ) : (
              <span style={{ fontFamily, fontWeight: 900, fontSize: size * 0.3, color: brand.ink }}>{l.label}</span>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
