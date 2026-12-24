// 9. Tier list: S/A/B/C rows, items fly into their tier one by one.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type TierListProps = FootageProps & {
  tiers?: { name: string; color: string }[];
  /** `tier` = index into tiers; `at` = frame it lands. */
  items: { label: string; image?: string; tier: number; at: number }[];
  /** Footage shows through at the bottom; list sits in the top part. */
  y?: number;
};

const defaultTiers = [
  { name: "S", color: brand.gold },
  { name: "A", color: brand.teal },
  { name: "B", color: brand.sand },
  { name: "C", color: brand.rust },
];

export const TierList: React.FC<TierListProps> = ({ videoSrc, tiers = defaultTiers, items, y = 0.06 }) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const rowH = 170;
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <div style={{ position: "absolute", top: height * y, left: 40, right: 40, borderRadius: 26, overflow: "hidden", background: brand.ink, fontFamily }}>
        {tiers.map((t, ti) => (
          <div key={ti} style={{ display: "flex", height: rowH, borderBottom: `3px solid ${brand.darkBrown}` }}>
            <div style={{ width: 150, background: t.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84, fontWeight: 900, color: brand.ink }}>{t.name}</div>
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 14, padding: "0 16px" }}>
              {items.filter((it) => it.tier === ti).map((it, k) => {
                const s = spring({ frame: frame - it.at, fps, config: { damping: 13 } });
                if (frame < it.at) return null;
                return (
                  <div key={k} style={{
                    width: 140, height: 140, borderRadius: 18, background: brand.cream, overflow: "hidden",
                    display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
                    fontSize: 28, fontWeight: 800, color: brand.ink,
                    transform: `translateY(${interpolate(s, [0, 1], [700, 0])}px) scale(${interpolate(s, [0, 1], [1.6, 1])}) rotate(${(1 - s) * 20}deg)`,
                  }}>
                    {it.image ? <Img src={staticFile(it.image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : it.label}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
