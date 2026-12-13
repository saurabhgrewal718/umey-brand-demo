#!/usr/bin/env python3
"""Make the fabric loops for "Made with intention" from the fabric stills.

Each still becomes a silent, seamless 6-second loop: a slow wave rolls across the folds and the light moves with it.
It also writes the loop's first frame as the still that shows before the loop plays and for reduced motion.

Needs ffmpeg. Run from the repo root:  python3 scripts/make-fabric-loops.py
These are placeholders: replace them with real fabric footage when it is shot (audit/UMEY_IMAGE_BRIEFS.md, brief B6).
"""
import os
import subprocess

ASSETS = os.path.join(os.path.dirname(__file__), "..", "src", "assets", "live")

# name, horizontal crop position (0 = left, 0.5 = centre, 1 = right). Bamboo crops right so the whole mark stays in frame.
FABRICS = [("cotton-air", 0.5), ("microfiber", 0.5), ("vita-390", 0.5), ("ecovero", 0.5), ("bamboo-terry", 1.0)]

SIZE = 720     # square output, px
SECONDS = 6    # one full wave per loop, so the last frame meets the first
FPS = 24
SHIFT = 16     # how far the folds move, px (16 at 720px: a visible wave; the first version used 8)
SHEEN = 0.09   # how much the light brightens and dims (9%)
CRF = 32       # x264 quality; 32 keeps the weave and stays around 300–500 KB


def render(name: str, cx: float) -> None:
    src = os.path.join(ASSETS, f"fabric-{name}.jpg")
    loop = os.path.join(ASSETS, f"fabric-{name}-loop.mp4")
    still = os.path.join(ASSETS, f"fabric-{name}-still.jpg")
    m = 36                      # margin, cropped off after the shift so edges never show
    w = SIZE + 2 * m
    across = f"2*PI*((X+Y)/{int(SIZE * 0.75)} - T/{SECONDS})"   # wave rolling across the folds (they rise left to right)
    along = f"2*PI*((X-Y)/{int(SIZE * 1.3)} + T/{SECONDS})"     # slower drift along them
    xmap = f"128+{SHIFT}*sin({across})+{SHIFT * 0.5}*sin({along})"
    ymap = f"128+{SHIFT}*sin({across}+0.6)-{SHIFT * 0.4}*sin({along})"
    light = f"clip(lum(X,Y)*(1+{SHEEN}*sin({across}-0.9)),16,235)"
    graph = (
        f"[0]crop='min(iw,ih)':'min(iw,ih)':'(iw-min(iw,ih))*{cx}':'(ih-min(iw,ih))/2',"
        f"scale={w}:{w}:flags=lanczos,setsar=1,format=yuv444p[s];"
        f"[s][1][2]displace=edge=smear,geq=lum='{light}':cb='cb(X,Y)':cr='cr(X,Y)',"
        f"crop={SIZE}:{SIZE}:{m}:{m},format=yuv420p[v]"
    )
    subprocess.run([
        "ffmpeg", "-loglevel", "error", "-y",
        "-loop", "1", "-framerate", str(FPS), "-t", str(SECONDS), "-i", src,
        "-f", "lavfi", "-t", str(SECONDS), "-i", f"nullsrc=s={w}x{w}:r={FPS},format=gray,geq=lum='{xmap}'",
        "-f", "lavfi", "-t", str(SECONDS), "-i", f"nullsrc=s={w}x{w}:r={FPS},format=gray,geq=lum='{ymap}'",
        "-filter_complex", graph, "-map", "[v]", "-frames:v", str(FPS * SECONDS),
        "-c:v", "libx264", "-preset", "slow", "-crf", str(CRF), "-profile:v", "high",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", loop,
    ], check=True)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", loop, "-frames:v", "1", "-q:v", "3", still], check=True)
    print(f"{name}: {os.path.getsize(loop) // 1024} KB loop, {os.path.getsize(still) // 1024} KB still")


if __name__ == "__main__":
    for fabric, crop_x in FABRICS:
        render(fabric, crop_x)
