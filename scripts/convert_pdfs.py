"""PDF -> 의미 단위로 자른 AVIF/WebP 이미지 + 크기 정보(JSON).

사용법:  python scripts/convert_pdfs.py <pdf_file 폴더 경로>
필요 패키지: pymupdf, pillow (>=11.2, AVIF 지원)

- 페이지에서 '내용이 없는 가로 여백 줄'을 찾아 그 가운데서만 자른다 (글자/이미지가 잘리지 않음).
- 각 조각을 2880px, 1440px 두 너비로 AVIF(q65) + WebP(q85)로 저장한다.
- 크롭하지 않고 원본 비율 그대로 저장, 조각들을 세로로 이어 붙이면 원본과 같다.
"""
import fitz, hashlib, json, os, sys
import numpy as np
from PIL import Image

SRC = sys.argv[1]
ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "public")
DATA = os.path.join(ROOT, "src", "data", "pages.json")

JOBS = [  # (그룹, 이름, PDF)
    ("home", "home", "portfolio0/home.pdf"),
    ("home", "about", "portfolio0/about.pdf"),
    ("home", "profile", "portfolio0/profile.pdf"),
    ("home", "index", "portfolio0/Index.pdf"),
    ("projects", "medi-for-u", "portfolio1.pdf"),
    ("projects", "korean-consumer", "portfolio2.pdf"),
    ("projects", "design-dept", "portfolio3.pdf"),
    ("projects", "graphic-designs", "portfolio4.pdf"),
]
WIDTHS = [2880, 1440]
MIN_H, MAX_H = 900, 3600   # 조각 높이 범위 (PDF 단위, 1920 폭 기준 px와 같음)
GAP_MIN = 40               # 이 높이 이상 비어 있는 줄을 '구분 여백'으로 본다


def find_cuts(page):
    r = page.rect
    a = 0.25  # 분석용 저해상도
    pix = page.get_pixmap(matrix=fitz.Matrix(a, a), alpha=False, colorspace=fitz.csGRAY)
    g = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width).astype(np.int16)
    # 여백 줄 = 한 줄 전체가 거의 단색이거나, 바로 위 줄과 거의 같은 줄(세로 패턴만 이어지는 구간)
    vdiff = np.r_[255, np.abs(g[1:] - g[:-1]).max(1)]
    flat = ((g.max(1) - g.min(1)) <= 6) | (vdiff <= 3)
    rowstd = vdiff.astype(float)
    # 여백 구간 찾기
    gaps, start = [], None
    for y, f in enumerate(list(flat) + [False]):
        if f and start is None: start = y
        if not f and start is not None:
            if (y - start) / a >= GAP_MIN: gaps.append(((start + y) / 2 / a, (y - start) / a))
            start = None
    cands = [c for c, _ in gaps if MIN_H * 0.3 < c < r.height - MIN_H * 0.3]
    cuts, top = [], 0.0
    while r.height - top > MAX_H:
        ok = [c for c in cands if MIN_H <= c - top <= MAX_H]
        if ok:
            c = max(ok)  # 최대한 긴 조각을 만들되 MAX를 넘지 않게
        else:  # 여백이 없으면 가장 단조로운 줄에서 자른다
            lo, hi = int((top + MIN_H) * a), int((top + MAX_H) * a)
            c = (hi - int(np.argmin(rowstd[lo:hi][::-1]))) / a  # 가장 변화가 적은 줄 (뒤쪽 우선)
        cuts.append(round(c)); top = round(c)
    return [0] + cuts + [r.height]


manifest = {}
for group, name, rel in JOBS:
    doc = fitz.open(os.path.join(SRC, rel)); page = doc[0]; r = page.rect
    bounds = find_cuts(page)
    outdir = os.path.join(OUT, group, name)
    os.makedirs(outdir, exist_ok=True)
    slices = []
    for i, (y0, y1) in enumerate(zip(bounds, bounds[1:])):
        z = WIDTHS[0] / r.width
        pix = page.get_pixmap(matrix=fitz.Matrix(z, z), clip=fitz.Rect(0, y0, r.width, y1), alpha=False)
        big = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        for w in WIDTHS:
            im = big if w == big.width else big.resize((w, round(big.height * w / big.width)), Image.LANCZOS)
            base = os.path.join(outdir, f"{i:02d}-{w}")
            im.save(base + ".avif", "AVIF", quality=65, speed=4)
            im.save(base + ".webp", "WEBP", quality=85, method=6)
        # v: 이미지 내용이 바뀌면 같이 바뀌는 번호. 주소 끝에 붙여서 브라우저가 옛날 그림을 쓰지 않게 한다
        v = hashlib.md5(open(os.path.join(outdir, f"{i:02d}-{WIDTHS[0]}.webp"), "rb").read()).hexdigest()[:8]
        slices.append({"src": f"/{group}/{name}/{i:02d}", "w": WIDTHS[0], "h": big.height,
                       "y": round(y0 / r.height, 5), "v": v})
    manifest[name] = {"width": r.width, "height": r.height, "slices": slices}
    hs = [round(b - a) for a, b in zip(bounds, bounds[1:])]
    print(name, len(slices), "slices, heights:", hs, flush=True)

os.makedirs(os.path.dirname(DATA), exist_ok=True)
json.dump(manifest, open(DATA, "w"), indent=1, ensure_ascii=False)
