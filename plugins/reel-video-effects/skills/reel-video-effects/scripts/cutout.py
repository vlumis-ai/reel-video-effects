#!/usr/bin/env python3
"""Cut the presenter out of a talking-head clip -> one RGBA PNG per frame.

Needed for effects that put things BEHIND the person (TextBehind, OrbitThumbnails).

Usage:
  pip install "rembg[cpu]" pillow   # add --break-system-packages if pip asks
  python cutout.py public/clip.mp4 public/cutout --fps 30 [--start 2.5 --duration 4]

Output frames are named 00001.png, 00002.png, ... which the <Cutout> layer reads.
Only cut out the seconds the effect needs: it takes ~0.3-1 s per frame on a CPU.
Use the same --start/--duration as the Remotion clip, and trim the video to match
(ffmpeg -ss START -t DUR -i in.mp4 -c:v libx264 -preset veryfast clip.mp4).
"""
import argparse
import pathlib
import subprocess
import sys
import tempfile


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("out_dir")
    ap.add_argument("--fps", type=float, default=30)
    ap.add_argument("--start", type=float, default=0)
    ap.add_argument("--duration", type=float, default=None)
    ap.add_argument("--model", default="u2net_human_seg",
                    help="rembg model: u2net_human_seg (people), birefnet-portrait (sharper hair, slower)")
    a = ap.parse_args()

    try:
        from rembg import new_session, remove
        from PIL import Image
    except ImportError:
        sys.exit('Install first: pip install "rembg[cpu]" pillow')

    out = pathlib.Path(a.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        cmd = ["ffmpeg", "-loglevel", "error", "-y", "-ss", str(a.start)]
        if a.duration:
            cmd += ["-t", str(a.duration)]
        cmd += ["-i", a.video, "-vf", f"fps={a.fps}", f"{tmp}/%05d.png"]
        subprocess.run(cmd, check=True)
        frames = sorted(pathlib.Path(tmp).glob("*.png"))
        session = new_session(a.model)
        for i, f in enumerate(frames, 1):
            img = Image.open(f).convert("RGB")
            cut = remove(img, session=session, post_process_mask=True)
            cut.save(out / f.name)
            if i % 10 == 0 or i == len(frames):
                print(f"{i}/{len(frames)} frames", flush=True)
    print(f"Done -> {out}")


if __name__ == "__main__":
    main()
