// 2. Video thumbnails orbiting around the presenter's body (default) or head, passing behind and in front.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, fontFamily } from "../brand";
import { Cutout, Footage, FootageProps } from "../layers";

export type OrbitThumbnailsProps = FootageProps & {
  /** Images in public/ (e.g. "thumbs/1.jpg"). Text labels are drawn when an entry has no image. */
  items: { image?: string; label?: string }[];
  /** "body": big portrait cards circling the torso (default). "head": small cards around the head. */
  around?: "body" | "head";
  /** Orbit centre as 0–1 of width/height (torso or head). Read it off a still of the clip. */
  headX?: number;
  headY?: number;
  radiusX?: number;
  radiusY?: number;
  /** Seconds per full turn. */
  period?: number;
  /** Tilt of the orbit in degrees. */
  tilt?: number;
  /** Card width in px. */
  cardWidth?: number;
  /** Portrait 9:16 cards (reel covers) instead of landscape 16:9. */
  portrait?: boolean;
};

const PRESETS = {
  body: { headY: 0.53, radiusX: 560, radiusY: 260, cardWidth: 260, portrait: true, tilt: -6 },
  head: { headY: 0.22, radiusX: 420, radiusY: 110, cardWidth: 260, portrait: false, tilt: -8 },
};

export const OrbitThumbnails: React.FC<OrbitThumbnailsProps> = ({
  videoSrc, cutoutDir, items, around = "body", headX = 0.5, period = 6, ...rest
}) => {
  const p = PRESETS[around];
  const headY = rest.headY ?? p.headY, radiusX = rest.radiusX ?? p.radiusX, radiusY = rest.radiusY ?? p.radiusY;
  const tilt = rest.tilt ?? p.tilt, portrait = rest.portrait ?? p.portrait;
  const cw = rest.cardWidth ?? p.cardWidth, ch = Math.round(portrait ? (cw * 16) / 9 : (cw * 9) / 16);
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const intro = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const base = (frame / (period * fps)) * Math.PI * 2;
  const cards = items.map((it, i) => {
    const a = base + (i / items.length) * Math.PI * 2;
    const depth = Math.sin(a); // >0 front, <0 behind
    const x = width * headX + Math.cos(a) * radiusX * intro;
    const yy = height * headY + depth * radiusY * intro;
    const s = interpolate(depth, [-1, 1], [0.65, 1.1]);
    return { it, i, depth, x, yy, s };
  });
  const card = (c: (typeof cards)[number]) => (
    <div
      key={c.i}
      style={{
        position: "absolute", left: c.x - cw / 2, top: c.yy - ch / 2, width: cw, height: ch,
        transform: `rotate(${tilt}deg) scale(${c.s})`, borderRadius: Math.min(cw, ch) * 0.15, overflow: "hidden",
        boxShadow: "0 18px 40px rgba(0,0,0,.45)", border: `3px solid ${brand.cream}`,
        background: brand.deepTeal, opacity: interpolate(c.depth, [-1, 1], [0.7, 1]),
        filter: c.depth < 0 ? "blur(1.5px)" : "none",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      {c.it.image ? (
        <Img src={staticFile(c.it.image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <span style={{ fontFamily, fontWeight: 800, fontSize: 34, color: brand.cream }}>{c.it.label}</span>
      )}
    </div>
  );
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <AbsoluteFill style={{ transform: `rotate(${tilt}deg)` }}>{cards.filter((c) => c.depth < 0).map(card)}</AbsoluteFill>
      <Cutout cutoutDir={cutoutDir} />
      <AbsoluteFill style={{ transform: `rotate(${tilt}deg)` }}>{cards.filter((c) => c.depth >= 0).map(card)}</AbsoluteFill>
    </AbsoluteFill>
  );
};
