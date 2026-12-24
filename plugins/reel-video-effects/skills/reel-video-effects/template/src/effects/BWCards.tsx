// 12. B&W Cards — black-and-white photo prints drop in around the presenter, tilted.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, fontFamily } from "../brand";
import { Cutout, Footage, FootageProps } from "../layers";

export type BWCardsProps = FootageProps & {
  /** Images in public/. Entries without an image draw a placeholder with the label. */
  cards: { image?: string; label?: string; at?: number }[];
  /** Frames between cards when an entry has no `at`. */
  stagger?: number;
  /** Put the cards behind the presenter (needs cutoutDir). */
  behind?: boolean;
  /** Keep the photos in colour instead of black-and-white. */
  colour?: boolean;
  cardWidth?: number;
};

// Default slots: either side of the head/shoulders, alternating tilt.
const SLOTS = [
  { x: 0.2, y: 0.3, r: -9 },
  { x: 0.8, y: 0.27, r: 8 },
  { x: 0.18, y: 0.5, r: 6 },
  { x: 0.82, y: 0.48, r: -7 },
  { x: 0.5, y: 0.14, r: -3 },
  { x: 0.24, y: 0.68, r: -5 },
];

export const BWCards: React.FC<BWCardsProps> = ({
  videoSrc, cutoutDir, cards, stagger = 8, behind = false, colour = false, cardWidth = 300,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layer = (
    <AbsoluteFill>
      {cards.map((c, i) => {
        const slot = SLOTS[i % SLOTS.length];
        const start = c.at ?? i * stagger;
        const s = spring({ frame: frame - start, fps, config: { damping: 13, mass: 0.7 } });
        const h = cardWidth * 1.15;
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: width * slot.x - cardWidth / 2, top: height * slot.y - h / 2,
              width: cardWidth, padding: 14, paddingBottom: 46, background: "#F7F5F0", borderRadius: 6,
              boxShadow: "0 26px 50px rgba(0,0,0,.4)", opacity: Math.min(1, s * 1.6),
              transform: `translateY(${interpolate(s, [0, 1], [-120, 0])}px) rotate(${interpolate(s, [0, 1], [slot.r * 3, slot.r])}deg) scale(${interpolate(s, [0, 1], [1.4, 1])})`,
            }}
          >
            <div style={{ width: "100%", height: h - 60, overflow: "hidden", background: "#3a3a3a", filter: colour ? "none" : "grayscale(1) contrast(1.15)" }}>
              {c.image ? (
                <Img src={staticFile(c.image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{ width: "100%", height: "100%", background: `linear-gradient(160deg, ${brand.sand}, ${brand.darkBrown})` }} />
              )}
            </div>
            {c.label && (
              <div style={{ position: "absolute", bottom: 8, left: 0, right: 0, textAlign: "center", fontFamily, fontSize: 26, fontWeight: 600, color: brand.ink }}>
                {c.label}
              </div>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      {behind ? (
        <>
          {layer}
          <Cutout cutoutDir={cutoutDir} />
        </>
      ) : (
        layer
      )}
    </AbsoluteFill>
  );
};
