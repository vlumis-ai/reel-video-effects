// 3. One word stays locked in place while the "page" around it keeps changing.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, fontFamily } from "../brand";

export type AnchoredWordProps = {
  /** The word that never moves. */
  anchor: string;
  /** Each page: text before and after the anchor, plus its own background colour. */
  pages: { before: string; after: string; bg?: string; color?: string }[];
  /** Seconds each page stays. */
  pageSeconds?: number;
  fontSize?: number;
  anchorColor?: string;
};

export const AnchoredWord: React.FC<AnchoredWordProps> = ({
  anchor, pages, pageSeconds = 0.8, fontSize = 96, anchorColor = brand.gold,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const per = Math.max(1, Math.round(pageSeconds * fps));
  const idx = Math.floor(frame / per) % pages.length;
  const local = frame % per;
  const page = pages[idx];
  const fade = interpolate(local, [0, 4], [0, 1], { extrapolateRight: "clamp" });
  const slide = interpolate(local, [0, 6], [30, 0], { extrapolateRight: "clamp" });
  const side: React.CSSProperties = {
    position: "absolute", top: "50%", transform: `translateY(-50%) translateY(${slide}px)`,
    fontFamily, fontWeight: 700, fontSize, color: page.color ?? brand.ink, opacity: fade,
    width: "48%", lineHeight: 1.1,
  };
  return (
    <AbsoluteFill style={{ background: page.bg ?? brand.cream }}>
      <div style={{ ...side, right: "50%", textAlign: "right", paddingRight: fontSize * 1.6 }}>{page.before}</div>
      {/* The anchor: fixed position, never animated. */}
      <div
        style={{
          position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
          fontFamily, fontWeight: 900, fontSize: fontSize * 1.15, color: anchorColor, whiteSpace: "nowrap",
        }}
      >
        {anchor}
      </div>
      <div style={{ ...side, left: "50%", textAlign: "left", paddingLeft: fontSize * 1.6 }}>{page.after}</div>
    </AbsoluteFill>
  );
};
