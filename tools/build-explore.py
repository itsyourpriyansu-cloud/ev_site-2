"""Prepare the exploded-charger images for the homepage tour (#inside).

Reads the delivered 2400x1200 files in assets/img/explore/neo-360/ and writes:
  parts/<part>.webp   each layer cropped to its pixels (full-canvas layers would cost ~150 MB to decode)
  parts.json          where each crop sits on the 2400x1200 canvas: [x, y, w, h]
  assembled-cut.webp / xray-cut.webp the charger cut out of its backdrop (desktop intro; xray is the stacked still)
  chapter-<n>.webp    each chapter's parts side by side (stacked/phone layout)

Run: python tools/build-explore.py
"""
import json
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter

D = Path(__file__).resolve().parent.parent / 'assets/img/explore/neo-360'
W, H = 2400, 1200
PAD = 4
# keep in step with data-parts on the chapter cards in index.html
CHAPTERS = [
    ['guns', 'dc-output', 'power-modules'],
    ['interface'],
    ['interface', 'control'],
    ['control'],
    ['dc-output', 'ac-input', 'inner-sheet'],
    ['front-door', 'side-panel', 'rear-door', 'frame', 'base', 'cooling'],
]


def main():
    (D / 'parts').mkdir(exist_ok=True)
    boxes = {}
    for f in sorted((D / 'layers').glob('*.webp')):
        im = Image.open(f).convert('RGBA')
        assert im.size == (W, H), f
        bb = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
        x0, y0 = max(bb[0] - PAD, 0), max(bb[1] - PAD, 0)
        x1, y1 = min(bb[2] + PAD, W), min(bb[3] + PAD, H)
        im.crop((x0, y0, x1, y1)).save(D / 'parts' / f.name, 'WEBP', quality=88, method=6)
        boxes[f.stem] = [x0, y0, x1 - x0, y1 - y0]
    (D / 'parts.json').write_text(json.dumps({'w': W, 'h': H, 'parts': boxes}, indent=1))

    a = Image.open(D / 'assembled.webp').convert('RGB'); x = Image.open(D / 'xray.webp').convert('RGB')
    bg = Image.new('RGB', a.size, (14, 28, 24))
    # intro (desktop) and still (stacked): both cut out of their backdrop (the backdrop can't be blended away inside the
    # pinned section), cropped to one shared box so they stay aligned with each other and the parts
    cut = None
    for src in (a, x):
        b = ImageChops.difference(src, bg).convert('L').point(lambda v: 255 if v > 24 else 0).getbbox()
        cut = b if cut is None else (min(cut[0], b[0]), min(cut[1], b[1]), max(cut[2], b[2]), max(cut[3], b[3]))
    cut = (cut[0] - 8, cut[1] - 8, cut[2] + 8, cut[3] + 8)
    for src, name in ((a, 'assembled-cut'), (x, 'xray-cut')):
        im = src.crop(cut)
        m = ImageChops.difference(im, Image.new('RGB', im.size, (14, 28, 24))).convert('L').point(lambda v: 255 if v > 18 else 0)
        m = m.convert('RGB')  # backdrop = what a fill from the corner reaches, so dark metal inside stays solid
        ImageDraw.floodfill(m, (0, 0), (128, 128, 128), thresh=0)
        alpha = m.convert('L').point(lambda v: 0 if v == 128 else 255).filter(ImageFilter.GaussianBlur(1.2))
        im.putalpha(alpha)
        im.save(D / f'{name}.webp', 'WEBP', quality=88, method=6)
    print('whole', [cut[0], cut[1], cut[2] - cut[0], cut[3] - cut[1]])

    # phone cards: only that chapter's parts, side by side at one shared scale (a crop of exploded.webp
    # catches neighbours and leaves wide gaps between far-apart parts)
    CW, CH, GAP = 1200, 900, 56
    for n, parts in enumerate(CHAPTERS, 1):
        ims = [Image.open(D / 'parts' / f'{p}.webp').convert('RGBA') for p in parts]
        row_w = sum(i.width for i in ims) + GAP * (len(ims) - 1)
        s = min(2.2, (CH - 140) / max(i.height for i in ims), (CW - 100 - GAP * (len(ims) - 1)) / (row_w - GAP * (len(ims) - 1)))
        ims = [i.resize((round(i.width * s), round(i.height * s)), Image.LANCZOS) for i in ims]
        canvas = Image.new('RGBA', (CW, CH), (14, 28, 24, 255))
        x = (CW - (sum(i.width for i in ims) + GAP * (len(ims) - 1))) // 2
        for i in ims:
            canvas.alpha_composite(i, (x, (CH - i.height) // 2)); x += i.width + GAP
        canvas.convert('RGB').save(D / f'chapter-{n}.webp', 'WEBP', quality=86, method=6)

    # self-check
    assert len(boxes) == 13, boxes.keys()
    assert all(p in boxes for ch in CHAPTERS for p in ch)
    assert all(0 <= x and 0 <= y and x + w <= W and y + h <= H for x, y, w, h in boxes.values())
    assert Image.open(D / 'assembled-cut.webp').getpixel((0, 0))[3] == 0
    assert all((D / f'chapter-{n}.webp').exists() for n in range(1, len(CHAPTERS) + 1))
    print(json.dumps(boxes))


if __name__ == '__main__':
    main()
