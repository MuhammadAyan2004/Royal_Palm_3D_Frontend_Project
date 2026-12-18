#!/usr/bin/env python3
"""Verify manually downloaded video clips before FFmpeg master assembly.

Usage:
  python3 scripts/verify_media.py assets/clips
  python3 scripts/verify_media.py assets/clips --contact-sheets

Requires ffprobe; contact sheets additionally require ffmpeg. No API access.
"""

import argparse
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path


def probe(path: Path):
    cmd = [
        "ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0",
        "-show_entries",
        "stream=codec_name,width,height,r_frame_rate,avg_frame_rate,nb_read_frames,duration:format=duration,format_name",
        "-of", "json", str(path),
    ]
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode:
        raise RuntimeError(result.stderr.strip() or "ffprobe failed")
    data = json.loads(result.stdout)
    streams = data.get("streams", [])
    if not streams:
        raise RuntimeError("no video stream found")
    stream = streams[0]
    fmt = data.get("format", {})
    duration = float(stream.get("duration") or fmt.get("duration") or 0)
    return {
        "codec": stream.get("codec_name", "unknown"),
        "width": int(stream.get("width") or 0),
        "height": int(stream.get("height") or 0),
        "fps": stream.get("avg_frame_rate") or stream.get("r_frame_rate") or "unknown",
        "frames": stream.get("nb_read_frames", "unknown"),
        "duration": duration,
        "format": fmt.get("format_name", "unknown"),
    }


def make_contact_sheet(path: Path, out_dir: Path):
    # Select representative points by timestamp; tile makes a compact QC strip.
    info = probe(path)
    if info["duration"] <= 0:
        raise RuntimeError("cannot create contact sheet: invalid duration")
    filters = (
        "fps=1/" + str(max(info["duration"] / 5.0, 0.1))
        + ",scale=480:-1:force_original_aspect_ratio=decrease," 
        "pad=480:270:(ow-iw)/2:(oh-ih)/2,tile=5x1"
    )
    out = out_dir / f"{path.stem}-contact.png"
    cmd = ["ffmpeg", "-y", "-v", "error", "-i", str(path), "-vf", filters,
           "-frames:v", "1", str(out)]
    subprocess.run(cmd, check=True)
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("clips_dir", help="Directory containing downloaded MP4 clips")
    parser.add_argument("--contact-sheets", action="store_true", help="Create 5-frame QC contact sheets")
    args = parser.parse_args()

    if not shutil.which("ffprobe"):
        sys.exit("ERROR: ffprobe not found. Install FFmpeg and ensure ffprobe is on PATH.")
    if args.contact_sheets and not shutil.which("ffmpeg"):
        sys.exit("ERROR: ffmpeg not found. Install FFmpeg and ensure ffmpeg is on PATH.")

    clips_dir = Path(args.clips_dir)
    if not clips_dir.is_dir():
        sys.exit(f"ERROR: clips directory does not exist: {clips_dir}")
    clips = sorted(p for p in clips_dir.iterdir() if p.is_file() and p.suffix.lower() in {".mp4", ".mov", ".m4v"})
    if not clips:
        sys.exit(f"ERROR: no MP4/MOV/M4V clips found in {clips_dir}")

    qc_dir = clips_dir / "qc"
    if args.contact_sheets:
        qc_dir.mkdir(exist_ok=True)

    failed = 0
    print(f"Found {len(clips)} video file(s) in {clips_dir}\n")
    for clip in clips:
        try:
            info = probe(clip)
            issues = []
            if info["duration"] <= 0:
                issues.append("duration is zero/unknown")
            if info["width"] < 640 or info["height"] < 360:
                issues.append("resolution is below 640x360; confirm this is not a preview download")
            if info["duration"] < 2:
                issues.append("clip is unusually short; confirm intended duration")
            print(f"{clip.name}: {info['width']}x{info['height']} | {info['fps']} fps | {info['duration']:.2f}s | {info['codec']} | frames={info['frames']}")
            for issue in issues:
                print(f"  WARNING: {issue}")
            if args.contact_sheets:
                sheet = make_contact_sheet(clip, qc_dir)
                print(f"  contact sheet: {sheet}")
        except (RuntimeError, ValueError, json.JSONDecodeError, subprocess.CalledProcessError) as exc:
            failed += 1
            print(f"ERROR: {clip.name}: {exc}")

    print(f"\nVerification scan complete: {len(clips) - failed}/{len(clips)} file(s) readable.")
    print("Automated probing cannot assess visual consistency; watch every clip and review contact sheets before assembly.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
