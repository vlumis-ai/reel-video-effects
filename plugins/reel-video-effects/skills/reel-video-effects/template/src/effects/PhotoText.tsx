// 15. Photo Text — a giant word whose letters are filled with the footage (or a photo),
// optionally "opening up" at the end into the full shot.
import React from "react";
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, dirOf, fontFamily } from "../brand";
import { Footage, FootageProps } from "../layers";

export type PhotoTextProps = FootageProps & {
  text: string;
  /** Fill the letters with this image (public/) instead of the video. */
  image?: string;
  /** Colour around the letters. */
  bg?: string;
  fontSize?: number;
  /** Frame at which the word zooms through to reveal the full footage. Omit to stay as text. */
  openAt?: number;
  /** Small line under the word. */
  caption?: string;
};

export const PhotoText: React.FC<PhotoTextProps> = ({
  videoSrc, text, image, bg = brand.ink, fontSize = 300, openAt, caption,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inS = spring({ frame, fps, config: { damping: 16 } });
  const open = openAt === undefined ? 0 : interpolate(frame, [openAt, openAt + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = interpolate(inS, [0, 1], [0.7, 1]) * (1 + open * open * 28);
  const word: React.CSSProperties = {
    fontFamily, fontWeight: 900, fontSize, lineHeight: 0.9, letterSpacing: -fontSize * 0.05,
    whiteSpace: "nowrap", textAlign: "center", transform: `scale(${scale})`,
  };
  const capEl = caption && (
    <div style={{ position: "absolute", top: "50%", marginTop: fontSize * 0.62, width: "100%", textAlign: "center", fontFamily, fontWeight: 600, fontSize: 46, color: brand.gold, opacity: inS * (1 - open) }}>
      {caption}
    </div>
  );
  if (image) {
    // Image fill: clip a background image to the letters.
    return (
      <AbsoluteFill style={{ background: bg, alignItems: "center", justifyContent: "center" }}>
        <div
          dir={dirOf(text)}
          style={{
            ...word, backgroundImage: `url(${staticFile(image)})`, backgroundSize: "cover", backgroundPosition: "center",
            WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", opacity: inS,
          }}
        >
          {text}
        </div>
        {capEl}
      </AbsoluteFill>
    );
  }
  // Video fill: a solid layer with WHITE letters, multiplied over the footage —
  // white × footage = footage (inside the letters), bg × footage ≈ bg (outside).
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <AbsoluteFill style={{ background: bg, mixBlendMode: "multiply", alignItems: "center", justifyContent: "center", opacity: 1 - open * open }}>
        <div dir={dirOf(text)} style={{ ...word, color: "#FFFFFF" }}>{text}</div>
      </AbsoluteFill>
      {capEl}
    </AbsoluteFill>
  );
};
