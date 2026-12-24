// 13. 3D Carousel — a ring of photo cards turning around the presenter (front cards pass in front).
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, fontFamily } from "../brand";
import { Cutout, Footage, FootageProps } from "../layers";

export type Carousel3DProps = FootageProps & {
  /** Images in public/ (e.g. "rooms/kitchen.jpg"); text-only entries draw a branded card. */
  items: { image?: string; label?: string }[];
  /** Ring centre, 0–1 of frame (around the chest works well). */
  centerX?: number;
  centerY?: number;
  /** Ring radius in px. */
  radius?: number;
  /** Seconds per full turn. */
  period?: number;
  cardWidth?: number;
  cardHeight?: number;
  /** Camera distance in px — smaller = stronger perspective. */
  perspective?: number;
};

export const Carousel3D: React.FC<Carousel3DProps> = ({
  videoSrc, cutoutDir, items, centerX = 0.5, centerY = 0.42, radius = 430, period = 7,
  cardWidth = 250, cardHeight = 330, perspective = 1400,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const intro = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  const base = (frame / (period * fps)) * Math.PI * 2;
  const cards = items.map((it, i) => {
    const a = base + (i / items.length) * Math.PI * 2;
    const x = Math.sin(a) * radius * intro;
    const z = Math.cos(a) * radius * intro; // >0 toward camera
    const k = perspective / (perspective - z);
    return { it, i, a, x, z, k };
  });
  const card = (c: (typeof cards)[number]) => (
    <div
      key={c.i}
      style={{
        position: "absolute",
        left: width * centerX + c.x * c.k - cardWidth / 2,
        top: height * centerY - cardHeight / 2,
        width: cardWidth, height: cardHeight, borderRadius: 26, overflow: "hidden",
        transform: `scale(${c.k}) rotateY(${(c.a * 180) / Math.PI}deg)`,
        transformStyle: "preserve-3d",
        boxShadow: "0 24px 50px rgba(0,0,0,.4)", border: `3px solid rgba(250,246,240,.85)`,
        background: brand.deepTeal, opacity: interpolate(c.z, [-radius, radius], [0.55, 1]) * intro,
        filter: c.z < 0 ? `blur(${interpolate(c.z, [-radius, 0], [3, 0])}px) brightness(.8)` : "none",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      {c.it.image ? (
        <Img src={staticFile(c.it.image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <span style={{ fontFamily, fontWeight: 800, fontSize: 36, color: brand.cream, textAlign: "center", padding: 16 }}>{c.it.label}</span>
      )}
    </div>
  );
  const sorted = [...cards].sort((p, q) => p.z - q.z);
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <AbsoluteFill style={{ perspective }}>{sorted.filter((c) => c.z < 0).map(card)}</AbsoluteFill>
      <Cutout cutoutDir={cutoutDir} />
      <AbsoluteFill style={{ perspective }}>{sorted.filter((c) => c.z >= 0).map(card)}</AbsoluteFill>
    </AbsoluteFill>
  );
};
