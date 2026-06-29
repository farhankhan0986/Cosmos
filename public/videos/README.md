# Black hole video (optional upgrade)

The hero ships with a hand-built **procedural black hole** (pure CSS) so the
page looks finished with zero assets. To upgrade the centerpiece to a real
looping clip, drop a file here:

```
public/videos/black-hole.webm   ← preferred (smaller, ships first)
public/videos/black-hole.mp4    ← fallback for Safari/older browsers
```

The stage (`components/hero/black-hole-stage.tsx`) auto-detects the file: it
fades the video in over the procedural fallback once it can play, and falls
back automatically if the file is missing or fails to load.

## Sourcing a clip

Use a clip you have the rights to (e.g. a CC0 / licensed cosmic render). For
the intended "melts into the void" look, pick footage of a black hole on a
**pure black background**  the stage uses `mix-blend: screen` plus a radial
feather mask so the black surround dissolves into the page.

Recommended encode (keeps it light on mid-range laptops):

```bash
# ~1080p, no audio, web-optimized
ffmpeg -i source.mov -an -vf "scale=1920:-2" -c:v libvpx-vp9 -b:v 2M -crf 33 black-hole.webm
ffmpeg -i source.mov -an -vf "scale=1920:-2" -c:v libx264 -profile:v high -pix_fmt yuv420p -movflags +faststart -crf 23 black-hole.mp4
```
