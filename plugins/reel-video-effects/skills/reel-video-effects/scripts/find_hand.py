#!/usr/bin/env python3
"""Find the gesture moments in a clip: fingertip positions, and the loudest clap.

Gives you the numbers the gesture effects need (x / y as 0-1 of the frame, and `at` frames).

Usage:
  pip install mediapipe opencv-python-headless numpy   # add --break-system-packages if pip asks
  python find_hand.py public/clip.mp4 [--fps 30] [--every 2]

Prints one line per sampled frame where a hand is visible:
  frame  45  t=1.50s  index_tip x=0.612 y=0.384  (hand up: yes)
then a CLAP line with the frame of the sharpest audio spike (for ClapCut).

Pick the frame where the gesture happens and pass it as `at`, and the tip as `x` / `y`.
If mediapipe won't install, read the numbers off a still instead:
  ffmpeg -ss 1.5 -i public/clip.mp4 -frames:v 1 check.png   (then look where the fingertip is)
"""
import argparse
import subprocess
import sys

import numpy as np


def clap_frame(path: str, fps: int):
    """Frame index of the sharpest loudness jump (works well for claps and snaps)."""
    try:
        raw = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
            capture_output=True, check=True,
        ).stdout
    except Exception:
        return None
    a = np.frombuffer(raw, dtype=np.int16).astype(np.float32)
    if a.size == 0:
        return None
    hop = 16000 // fps
    n = a.size // hop
    env = np.sqrt((a[: n * hop].reshape(n, hop) ** 2).mean(axis=1))
    jump = np.diff(env, prepend=env[0])
    return int(np.argmax(jump))


MODEL_URL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"


def hand_lines(path: str, fps: int, every: int):
    """Yield one line per sampled frame with a visible hand (index fingertip position)."""
    import os
    import urllib.request

    import cv2
    import mediapipe as mp

    def fmt(i, tip, knuckle):
        up = "yes" if tip.y < knuckle.y - 0.03 else "no"
        return f"frame {i:4d}  t={i / fps:5.2f}s  index_tip x={tip.x:.3f} y={tip.y:.3f}  (finger up: {up})"

    if hasattr(mp, "solutions"):  # older mediapipe (<0.10.30)
        hands = mp.solutions.hands.Hands(static_image_mode=False, max_num_hands=1, min_detection_confidence=0.5)
        detect = lambda rgb, _i: (res.multi_hand_landmarks[0].landmark if (res := hands.process(rgb)).multi_hand_landmarks else None)
    else:  # current Tasks API; downloads the small model once next to this script
        model = os.path.join(os.path.dirname(os.path.abspath(__file__)), "hand_landmarker.task")
        if not os.path.exists(model):
            urllib.request.urlretrieve(MODEL_URL, model)
        from mediapipe.tasks.python import vision
        from mediapipe.tasks.python.core.base_options import BaseOptions
        lm = vision.HandLandmarker.create_from_options(vision.HandLandmarkerOptions(
            base_options=BaseOptions(model_asset_path=model), running_mode=vision.RunningMode.VIDEO, num_hands=1))

        def detect(rgb, i):
            r = lm.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb), int(i * 1000 / fps))
            return r.hand_landmarks[0] if r.hand_landmarks else None

    cap = cv2.VideoCapture(path)
    i = 0
    while True:
        ok, img = cap.read()
        if not ok:
            break
        if i % every == 0:
            pts = detect(cv2.cvtColor(img, cv2.COLOR_BGR2RGB), i)
            if pts:
                yield fmt(i, pts[8], pts[5])
        i += 1
    cap.release()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--every", type=int, default=2, help="sample every Nth frame")
    args = ap.parse_args()

    try:
        for line in hand_lines(args.video, args.fps, args.every):
            print(line)
    except Exception as e:  # model download blocked, no mediapipe, etc. -> still report the clap
        print(f"Hand tracking unavailable ({e}). See the usage note at the top of this file.", file=sys.stderr)

    c = clap_frame(args.video, args.fps)
    if c is not None:
        print(f"CLAP (sharpest audio spike): frame {c}  t={c / args.fps:.2f}s")


if __name__ == "__main__":
    main()
