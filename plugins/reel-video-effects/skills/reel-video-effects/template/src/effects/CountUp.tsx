// 7. A number that counts up (with a bounce at the end).
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type CountUpProps = FootageProps & {
  to: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  label?: string;
  durationSeconds?: number;
  decimals?: number;
  /** Vertical position 0–1. */
  y?: number;
  /** Panel behind the number (useful over busy footage). */
  panel?: boolean;
};

export const CountUp: React.FC<CountUpProps> = ({
  videoSrc, to, from = 0, prefix = "", suffix = "", label, durationSeconds = 1.6, decimals = 0, y = 0.3, panel = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const end = Math.round(durationSeconds * fps);
  const v = interpolate(frame, [0, end], [from, to], { extrapolateRight: "clamp", easing: Easing.out(Easing.exp) });
  const bump = spring({ frame: frame - end, fps, config: { damping: 8, stiffness: 200 } });
  const scale = frame >= end ? 1 + 0.12 * Math.sin(bump * Math.PI) : 1;
  const text = v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <div style={{ position: "absolute", top: height * y, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            textAlign: "center", fontFamily, padding: panel ? "30px 60px" : 0, borderRadius: 40,
            background: panel ? "rgba(30,20,8,0.72)" : "transparent",
          }}
        >
          <div style={{ fontSize: 210, fontWeight: 900, color: brand.gold, fontVariantNumeric: "tabular-nums", transform: `scale(${scale})`, lineHeight: 1 }}>
            {prefix}{text}{suffix}
          </div>
          {label && <div dir={dirOf(label)} style={{ fontSize: 52, fontWeight: 600, color: brand.cream, marginTop: 14 }}>{label}</div>}
        </div>
      </div>
    </AbsoluteFill>
  );
};
