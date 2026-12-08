#!/usr/bin/env python3
"""Playbeat Live brand assets from the uploaded neon logo.

Input : upload/Glossy Neon Playbeat Live Logo.png (2195x716, RGBA, black bg)
Output: public/brand/logo-mark.png       256x256  RGBA transparent glyph
        public/brand/logo-mark-512.png   512x512  RGBA transparent glyph
        public/brand/logo-full.png       1200x630 RGB  black OG banner
        public/icons/pwa-192.png         192x192  RGB  black + glyph
        public/icons/pwa-512.png         512x512  RGB  black + glyph
        public/icons/pwa-maskable-192.png 192x192 RGB  black + glyph (safe zone)
        public/icons/pwa-maskable-512.png 512x512 RGB  black + glyph (safe zone)
        public/icons/apple-touch-icon.png 180x180 RGB  black + glyph
"""
from PIL import Image

SRC = "/home/z/my-project/upload/Glossy Neon Playbeat Live Logo.png"
BRAND = "/home/z/my-project/playbeat-tv/public/brand"
ICONS = "/home/z/my-project/playbeat-tv/public/icons"


def load():
    return Image.open(SRC).convert("RGB")


def glyph_bbox(img, thresh=40, gap=25):
    """Bounding box of the left-most content block (the play glyph).

    Column profile of bright pixels; the glyph ends at the first run of
    `gap` consecutive (near-)empty columns — the visual gap between the
    glyph and the "playbeat" wordmark.
    """
    px = img.load()
    w, h = img.size
    cols = []
    for x in range(w):
        n = 0
        for y in range(h):
            r, g, b = px[x, y]
            if max(r, g, b) > thresh:
                n += 1
        cols.append(n)
    # first bright column
    start = next(i for i, n in enumerate(cols) if n > 0)
    # first >=gap low-activity run after start (spray dots keep a few pixels)
    end = w
    run = 0
    for x in range(start, w):
        if cols[x] <= 3:
            run += 1
            if run >= gap:
                end = x - run + 1
                break
        else:
            run = 0
    rows = []
    px2 = img.load()
    miny, maxy = h, -1
    for y in range(h):
        for x in range(start, end):
            r, g, b = px2[x, y]
            if max(r, g, b) > thresh:
                miny = min(miny, y)
                maxy = max(maxy, y)
                break
    return (start, miny, end, maxy + 1)


def bbox_of(img, thresh=40, x_limit=None):
    """Bounding box of pixels whose max channel exceeds thresh."""
    px = img.load()
    w, h = img.size
    minx, miny, maxx, maxy = w, h, -1, -1
    xw = x_limit if x_limit else w
    for y in range(h):
        for x in range(xw):
            r, g, b = px[x, y]
            if max(r, g, b) > thresh:
                if x < minx:
                    minx = x
                if x > maxx:
                    maxx = x
                if y < miny:
                    miny = y
                if y > maxy:
                    maxy = y
    return (minx, miny, maxx + 1, maxy + 1)


def key_black_to_alpha(img, lo=10, hi=58):
    """Glow-on-black extraction: near-black -> transparent, soft ramp between."""
    rgba = img.convert("RGBA")
    px = rgba.load()
    w, h = rgba.size
    for y in range(h):
        for x in range(w):
            r, g, b, _ = px[x, y]
            l = max(r, g, b)
            if l <= lo:
                a = 0
            elif l < hi:
                a = int((l - lo) / (hi - lo) * 255)
            else:
                a = 255
            px[x, y] = (r, g, b, a)
    return rgba


def square_pad(img, fill=None, margin=0.08):
    """Pad to square, content centered, optional relative margin."""
    w, h = img.size
    m = int(max(w, h) * margin)
    side = max(w, h) + 2 * m
    mode = "RGBA" if fill is None else "RGB"
    canvas = Image.new(mode, (side, side), fill or (0, 0, 0, 0))
    canvas.paste(img, ((side - w) // 2, (side - h) // 2))
    return canvas


def main():
    src = load()
    w, h = src.size

    # glyph = left-most content block, split from the wordmark by a dark gap
    gx0, gy0, gx1, gy1 = glyph_bbox(src)
    glyph = src.crop((max(0, gx0 - 6), max(0, gy0 - 6), min(w, gx1 + 6), min(h, gy1 + 6)))
    print("glyph bbox:", (gx0, gy0, gx1, gy1), "->", glyph.size)

    # transparent marks (header + favicon)
    mark_rgba = key_black_to_alpha(glyph)
    square_pad(mark_rgba).resize((256, 256), Image.LANCZOS).save(f"{BRAND}/logo-mark.png")
    square_pad(mark_rgba).resize((512, 512), Image.LANCZOS).save(f"{BRAND}/logo-mark-512.png")

    # opaque black-square icons: pwa + apple-touch
    black = square_pad(glyph, fill=(0, 0, 0), margin=0.10)
    black.resize((192, 192), Image.LANCZOS).save(f"{ICONS}/pwa-192.png")
    black.resize((512, 512), Image.LANCZOS).save(f"{ICONS}/pwa-512.png")
    black.resize((180, 180), Image.LANCZOS).save(f"{ICONS}/apple-touch-icon.png")

    # maskable: content inside the 80% safe zone
    safe = square_pad(glyph, fill=(0, 0, 0), margin=0.22)
    safe.resize((192, 192), Image.LANCZOS).save(f"{ICONS}/pwa-maskable-192.png")
    safe.resize((512, 512), Image.LANCZOS).save(f"{ICONS}/pwa-maskable-512.png")

    # OG banner 1200x630: full banner content centered on black
    cx0, cy0, cx1, cy1 = bbox_of(src, 40)
    content = src.crop((cx0, cy0, cx1, cy1))
    cw, ch = content.size
    scale = min(1040 / cw, 520 / ch)
    content = content.resize((int(cw * scale), int(ch * scale)), Image.LANCZOS)
    og = Image.new("RGB", (1200, 630), (0, 0, 0))
    og.paste(content, ((1200 - content.size[0]) // 2, (630 - content.size[1]) // 2))
    og.save(f"{BRAND}/logo-full.png")

    print("content bbox:", (cx0, cy0, cx1, cy1), "-> og", og.size)
    print("done")


if __name__ == "__main__":
    main()
