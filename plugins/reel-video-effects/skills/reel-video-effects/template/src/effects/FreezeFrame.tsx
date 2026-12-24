// 4. Freeze frame: flash, hold the moment, punch in, grade it, label it.
import React from "react";
import { AbsoluteFill, Freeze, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type FreezeFrameProps = FootageProps & {
  /** Frame (of this clip) where the picture freezes. */
  freezeAt: number;
  /** Label that pops in on the freeze, e.g. "That's me, 2 years ago". */
  label?: string;
  zoom?: number;
};

export const FreezeFrame: React.FC<FreezeFrameProps> = ({ videoSrc, freezeAt, label, zoom = 1.12 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frozen = frame >= freezeAt;
  const t = frame - freezeAt;
  const punch = frozen ? spring({ frame: t, fps, config: { damping: 14 } }) : 0;
  const flash = frozen ? interpolate(t, [0, 2, 8], [0, 0.9, 0], { extrapolateRight: "clamp" }) : 0;
  const pop = frozen ? spring({ frame: t - 4, fps, config: { damping: 11 } }) : 0;
  return (
    <AbsoluteFill style={{ background: brand.ink }}>
      <AbsoluteFill
        style={{
          transform: `scale(${1 + (zoom - 1) * punch}) rotate(${-1.5 * punch}deg)`,
          filter: frozen ? `saturate(${1 - 0.6 * punch}) contrast(1.1)` : "none",
        }}
      >
        {frozen ? (
          <Freeze frame={freezeAt}>
            <Footage videoSrc={videoSrc} muted />
          </Freeze>
        ) : (
          <Footage videoSrc={videoSrc} />
        )}
      </AbsoluteFill>
      {/* Film-frame border on the freeze */}
      <AbsoluteFill style={{ border: `${28 * punch}px solid ${brand.cream}`, boxSizing: "border-box" }} />
      <AbsoluteFill style={{ background: "white", opacity: flash }} />
      {label && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 380 }}>
          <div
            dir={dirOf(label)}
            style={{
              fontFamily, fontWeight: 800, fontSize: 64, color: brand.ink, background: brand.gold,
              padding: "18px 34px", borderRadius: 18, transform: `scale(${pop}) rotate(-3deg)`,
            }}
          >
            {label}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
