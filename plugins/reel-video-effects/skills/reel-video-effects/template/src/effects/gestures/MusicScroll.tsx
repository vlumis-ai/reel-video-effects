// G2. Music Scroll (the "Spotify scroll") — flick a finger up and a music-app song list scrolls up over you.
// Generic dark music-app styling (no third-party logos). Filming: hold one finger up, flick it upward like
// scrolling a phone, keep your hand in the lower half of the frame.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { brand, dirOf, fontFamily } from "../../brand";
import { Footage, FootageProps } from "../../layers";

export type MusicScrollProps = FootageProps & {
  /** Songs, top to bottom. `cover` is an image in public/; otherwise a coloured square is drawn. */
  songs: { title: string; artist?: string; cover?: string }[];
  /** Frame of the flick. The list fades in a little before it. */
  at?: number;
  /** Frames the scroll takes to settle (momentum ease-out). */
  scrollFrames?: number;
  /** Row index to land on and highlight. Default: the last row. */
  landOn?: number;
  /** List centre x, 0–1 of frame. */
  x?: number;
  listWidth?: number;
};

const ROW = 112;
const SWATCH = [brand.teal, brand.gold, brand.rust, brand.deepTeal, brand.sand];

export const MusicScroll: React.FC<MusicScrollProps> = ({
  videoSrc, songs, at = 20, scrollFrames = 26, landOn, x = 0.5, listWidth = 620,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const target = landOn ?? songs.length - 1;
  const fadeIn = interpolate(frame, [at - 10, at], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scroll = interpolate(frame, [at, at + scrollFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const offset = scroll * target * ROW;
  const listTop = height * 0.5 - ROW / 2;
  const settle = spring({ frame: frame - at - scrollFrames, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill>
      <Footage videoSrc={videoSrc} />
      <div
        style={{
          position: "absolute", left: width * x - listWidth / 2, width: listWidth, top: 0, height,
          opacity: fadeIn,
          WebkitMaskImage: "linear-gradient(transparent 22%, #000 38%, #000 70%, transparent 86%)",
          maskImage: "linear-gradient(transparent 22%, #000 38%, #000 70%, transparent 86%)",
        }}
      >
        {songs.map((s, i) => {
          const y = listTop + i * ROW - offset;
          const active = i === target && scroll > 0.95;
          return (
            <div
              key={i}
              dir={dirOf(s.title)}
              style={{
                position: "absolute", top: y, left: 0, right: 0, height: ROW - 14, display: "flex", alignItems: "center", gap: 22,
                padding: "0 18px", borderRadius: 18, fontFamily,
                background: active ? `rgba(184,133,58,${0.35 * settle})` : "rgba(20,14,8,.35)",
                transform: active ? `scale(${1 + 0.06 * settle})` : undefined,
                backdropFilter: "blur(6px)",
              }}
            >
              <div style={{ width: 80, height: 80, borderRadius: 8, overflow: "hidden", flexShrink: 0, background: SWATCH[i % SWATCH.length] }}>
                {s.cover && <Img src={staticFile(s.cover)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: active ? brand.gold : brand.cream, fontSize: 38, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.title}</div>
                {s.artist && <div style={{ color: "rgba(250,246,240,.7)", fontSize: 28, marginTop: 2 }}>{s.artist}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
