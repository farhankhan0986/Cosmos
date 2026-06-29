# Black hole photo (optional alternative to the video)

The hero centerpiece is a looping **video** by default. If you'd rather show a
**still photo**, drop an image here:

```
public/images/black-hole.jpg   ← referenced by the stage
```

(Any web format works  `.jpg`, `.png`, `.webp`. If you use a different name or
extension, update the `src` in the `<img>` block.)

Then open `components/hero/black-hole-stage.tsx` and, in the centerpiece media
section:

1. Comment out the `<video>` block.
2. Uncomment the `<img>` block (remove the comment markers around it).

The photo gets the exact same treatment as the video  `mix-blend: screen` plus
a radial feather mask  so for the intended "melts into the void" look, pick an
image of a black hole on a **pure black background**. While the image loads (or
if it's missing), the hand-built procedural black hole shows automatically.
