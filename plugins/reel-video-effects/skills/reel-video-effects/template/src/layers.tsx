import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { brand } from "./brand";

export type FootageProps = {
  /** File in public/, e.g. "talking-head.mp4". Omit to show a placeholder. */
  videoSrc?: string;
  /** Folder in public/ holding the cut-out PNG frames (from scripts/cutout.py), e.g. "cutout". */
  cutoutDir?: string;
};

/** The original clip, filling the 9:16 frame. Placeholder gradient if no clip yet. */
export const Footage: React.FC<{ videoSrc?: string; muted?: boolean }> = ({
  videoSrc,
  muted,
}) => {
  if (!videoSrc) {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 35%, ${brand.deepTeal}, ${brand.ink} 75%)`,
        }}
      />
    );
  }
  return (
    <AbsoluteFill>
      <OffthreadVideo
        src={staticFile(videoSrc)}
        muted={muted}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};

/** The shot AFTER a transition. Placeholder uses a different tint so cuts are visible in previews. */
export const NextFootage: React.FC<{ src?: string; muted?: boolean }> = ({ src, muted }) =>
  src ? (
    <Footage videoSrc={src} muted={muted} />
  ) : (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${brand.gold}, ${brand.rust} 45%, ${brand.darkBrown} 85%)` }} />
  );

/**
 * The presenter cut out of the background (RGBA PNG per frame).
 * Stack this ABOVE anything that should appear behind the person.
 * With no cutout folder it draws a simple silhouette so layouts can be previewed.
 */
export const Cutout: React.FC<{ cutoutDir?: string }> = ({ cutoutDir }) => {
  const frame = useCurrentFrame();
  if (!cutoutDir) {
    return (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end" }}>
        <svg width="760" height="1300" viewBox="0 0 760 1300">
          <circle cx="380" cy="330" r="170" fill={brand.darkBrown} />
          <path d="M60 1300 C60 820 200 560 380 560 C560 560 700 820 700 1300 Z" fill={brand.darkBrown} />
        </svg>
      </AbsoluteFill>
    );
  }
  const n = String(frame + 1).padStart(5, "0");
  return (
    <AbsoluteFill>
      <Img
        src={staticFile(`${cutoutDir}/${n}.png`)}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};
