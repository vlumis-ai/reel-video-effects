// 17. Map Card — a dark glass map card slides in, a pin drops and the location label types on.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type MapCardProps = FootageProps & {
  /** Big line, e.g. the city or neighbourhood. */
  place: string;
  /** Small line above it, e.g. "Location" or the region. */
  region?: string;
  /** Optional detail chips under the place, e.g. ["4 bd", "Lake view"]. */
  chips?: string[];
  /** Map screenshot in public/. Omit to draw a stylised map. */
  mapImage?: string;
  startFrame?: number;
  /** Card centre, 0–1 of frame. */
  x?: number;
  y?: number;
  cardWidth?: number;
};

const StylisedMap: React.FC<{ draw: number }> = ({ draw }) => (
  <svg viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="300" fill="#16352F" />
    <path d="M0 210 C80 190 120 250 210 230 C290 212 330 250 400 236 L400 300 L0 300 Z" fill="#1F4F5C" />
    <path d="M250 0 C240 60 300 90 280 160 C270 200 320 210 340 300" stroke="#1F4F5C" strokeWidth="26" fill="none" />
    {[
      "M0 60 L400 90", "M0 140 L400 120", "M70 0 L110 300", "M170 0 L150 300", "M330 0 L360 300",
      "M0 30 C100 60 200 20 400 50", "M20 300 L260 0",
    ].map((d, i) => (
      <path key={i} d={d} stroke="rgba(250,246,240,.28)" strokeWidth={i < 5 ? 3 : 6} fill="none"
        strokeDasharray="600" strokeDashoffset={600 * (1 - draw)} />
    ))}
    <path d="M40 250 C120 200 160 170 200 150" stroke={brand.gold} strokeWidth="6" fill="none" strokeLinecap="round"
      strokeDasharray="260" strokeDashoffset={260 * (1 - draw)} />
  </svg>
);

export const MapCard: React.FC<MapCardProps> = ({
  videoSrc, place, region = "Location", chips = [], mapImage, startFrame = 0, x = 0.5, y = 0.27, cardWidth = 560,
}) => {
  const frame = useCurrentFrame() - startFrame;
  const { fps, width, height } = useVideoConfig();
  const inS = spring({ frame, fps, config: { damping: 15 } });
  const draw = interpolate(frame, [6, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pin = spring({ frame: frame - 16, fps, config: { damping: 9, stiffness: 180 } });
  const typed = Math.round(interpolate(frame, [18, 18 + place.length * 1.5], [0, place.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const mapH = cardWidth * 0.62;
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <div
        style={{
          position: "absolute", left: width * x - cardWidth / 2, top: height * y - (mapH + 170) / 2, width: cardWidth,
          borderRadius: 34, overflow: "hidden", background: "rgba(20,32,30,.72)",
          backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
          border: "2px solid rgba(250,246,240,.25)", boxShadow: "0 30px 70px rgba(0,0,0,.45)",
          opacity: inS, transform: `translateX(${interpolate(inS, [0, 1], [cardWidth, 0])}px) rotate(${interpolate(inS, [0, 1], [6, 0])}deg)`,
        }}
      >
        <div style={{ position: "relative", height: mapH }}>
          {mapImage ? <Img src={staticFile(mapImage)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <StylisedMap draw={draw} />}
          {/* pin */}
          <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(-50%, -100%) translateY(${interpolate(pin, [0, 1], [-140, 0])}px) scale(${pin})` }}>
            <svg width="70" height="90" viewBox="0 0 70 90">
              <path d="M35 88 C35 88 4 52 4 33 A31 31 0 1 1 66 33 C66 52 35 88 35 88 Z" fill={brand.gold} stroke={brand.cream} strokeWidth="4" />
              <circle cx="35" cy="33" r="11" fill={brand.cream} />
            </svg>
          </div>
          <div style={{ position: "absolute", left: "50%", top: "50%", width: 90, height: 30, transform: "translate(-50%,-30%)", borderRadius: "50%", background: "rgba(0,0,0,.35)", opacity: pin * 0.8 }} />
        </div>
        <div dir={dirOf(place)} style={{ padding: "22px 32px 28px", fontFamily, color: brand.cream }}>
          <div style={{ fontSize: 26, letterSpacing: 3, textTransform: "uppercase", opacity: 0.7 }}>{region}</div>
          <div style={{ fontSize: 52, fontWeight: 800, marginTop: 4, minHeight: 60 }}>
            {place.slice(0, typed)}
            <span style={{ opacity: typed < place.length && frame % 10 < 5 ? 1 : 0, color: brand.gold }}>|</span>
          </div>
          {chips.length > 0 && (
            <div style={{ display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
              {chips.map((c, i) => {
                const cs = spring({ frame: frame - 30 - i * 4, fps, config: { damping: 14 } });
                return (
                  <span key={i} style={{ fontSize: 28, fontWeight: 600, padding: "8px 18px", borderRadius: 999, background: "rgba(184,133,58,.25)", border: `2px solid ${brand.gold}`, opacity: cs, transform: `scale(${cs})` }}>
                    {c}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
