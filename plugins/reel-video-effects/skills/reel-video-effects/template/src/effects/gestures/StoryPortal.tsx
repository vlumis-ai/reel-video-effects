// G3. Story Portal — tap toward the lens: a ripple spreads from your fingertip and you land inside a
// story-style frame (progress bars, avatar, handle) playing the next clip.
// Filming: two shots. Far shot: point forward like tapping a screen, hold a beat, tap in the TOP half of
// the frame. Then film the next shot straight after, same light.
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, fontFamily } from "../../brand";
import { Footage, NextFootage } from "../../layers";

export type StoryPortalProps = {
  videoSrc?: string;
  /** Clip shown inside the story. */
  nextSrc?: string;
  /** Frame of the tap. */
  at?: number;
  /** Tap position, 0–1 of frame. */
  x?: number;
  y?: number;
  handle?: string;
  /** Avatar image in public/. */
  avatar?: string;
  /** Number of story segments in the progress bar; the 2nd one fills. */
  segments?: number;
  /** Seconds the story bar takes to fill. */
  storySeconds?: number;
};

export const StoryPortal: React.FC<StoryPortalProps> = ({
  videoSrc, nextSrc, at = 24, x = 0.5, y = 0.3, handle = "vlumis", avatar, segments = 4, storySeconds = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const cx = x * width, cy = y * height;
  const ripple = interpolate(frame, [at, at + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const into = spring({ frame: frame - at - 4, fps, config: { damping: 15 } });
  const after = frame >= at + 4;
  const bar = interpolate(frame, [at + 4, at + 4 + storySeconds * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {!after ? (
        <Footage videoSrc={videoSrc} />
      ) : (
        <>
        {into < 0.99 && (
          <AbsoluteFill style={{ filter: `blur(${into * 14}px) brightness(${1 - into * 0.5})` }}>
            <Footage videoSrc={videoSrc} muted />
          </AbsoluteFill>
        )}
        <AbsoluteFill style={{ transform: `scale(${interpolate(into, [0, 1], [0.15, 1])})`, transformOrigin: `${cx}px ${cy}px`, borderRadius: interpolate(into, [0, 1], [400, 0]), overflow: "hidden", opacity: Math.min(1, into * 2) }}>
          <NextFootage src={nextSrc} />
          {/* story chrome */}
          <AbsoluteFill style={{ background: "linear-gradient(rgba(0,0,0,.45), transparent 18%)" }} />
          <div style={{ position: "absolute", top: 70, left: 26, right: 26, display: "flex", gap: 8 }}>
            {Array.from({ length: segments }).map((_, i) => (
              <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: "rgba(255,255,255,.35)", overflow: "hidden" }}>
                <div style={{ height: "100%", background: "#fff", width: i === 0 ? "100%" : i === 1 ? `${bar * 100}%` : "0%" }} />
              </div>
            ))}
          </div>
          <div style={{ position: "absolute", top: 100, left: 30, right: 30, display: "flex", alignItems: "center", gap: 18, fontFamily, color: "#fff" }}>
            <div style={{ width: 74, height: 74, borderRadius: "50%", overflow: "hidden", border: "3px solid #fff", background: brand.gold }}>
              {avatar && <Img src={staticFile(avatar)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
            </div>
            <span style={{ fontSize: 36, fontWeight: 700 }}>{handle}</span>
            <span style={{ fontSize: 32, opacity: 0.7 }}>2h</span>
            <span style={{ marginLeft: "auto", fontSize: 56, fontWeight: 300 }}>×</span>
          </div>
        </AbsoluteFill>
        </>
      )}
      {ripple > 0 && ripple < 1 && (
        <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
          {[0, 0.25].map((d, i) => {
            const p = Math.max(0, ripple - d) / (1 - d);
            return <circle key={i} cx={cx} cy={cy} r={20 + p * 260} fill="none" stroke="#fff" strokeWidth={8 * (1 - p)} opacity={1 - p} />;
          })}
          <circle cx={cx} cy={cy} r={34 * (1 - ripple)} fill="rgba(255,255,255,.6)" />
        </svg>
      )}
    </AbsoluteFill>
  );
};
