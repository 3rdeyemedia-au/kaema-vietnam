# Draws the PONTOS wordmark, cuts it into letters, and letters the container in the film.
# Run from the project folder:  python tools/build-logo.py <work folder>
# Needs ffmpeg, and ../assets/videos/kaema-truck-film.mp4 (the film with a blank container).
import sys, os, json, subprocess, shutil, glob
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
WORK = sys.argv[1]
MASTER, TRACK = "../assets/videos/kaema-truck-film.mp4", "../assets/film/container-side-track.json"
WORD, HELD = "PONTOS", 3                       # the T stays on the cable and rides the container down
NAMES = ["p", "o1", "n", "t", "o2", "s"]
IN = {"n": (43, -240), "o2": (45, 240), "o1": (47, -280), "s": (49, 280), "p": (51, -300)}   # film: first frame, slide distance

# ---- wordmark ----
def font(size):
    f = ImageFont.truetype("tools/BricolageGrotesque.ttf", size)
    axes = [a["name"] for a in f.get_variation_axes()]
    f.set_variation_by_axes([96 if b"ptical" in n else 100 if b"idth" in n else 800 for n in axes])
    return f
F, GAP, PAD = font(560), 16, 20
boxes = [F.getbbox(c) for c in WORD]
top, bottom = min(b[1] for b in boxes), max(b[3] for b in boxes)
CW = sum(b[2] - b[0] for b in boxes) + GAP * 5 + PAD * 2; CH = bottom - top + PAD * 2
pieces, whole, x, mid = {}, Image.new("L", (CW, CH)), PAD, {}
for c, n, b in zip(WORD, NAMES, boxes):
    im = Image.new("L", (CW, CH)); ImageDraw.Draw(im).text((x - b[0], PAD - top), c, 255, font=F)
    pieces[n] = np.array(im); whole.paste(255, (0, 0), im); mid[n] = (x + (b[2] - b[0]) / 2) / CW
    x += b[2] - b[0] + GAP
def white(a): return Image.fromarray(np.dstack([np.full_like(a, 255)] * 3 + [a]))
shutil.rmtree("public/img/logo", ignore_errors=True); os.makedirs("public/img/logo")
for n, a in pieces.items(): white(a).save(f"public/img/logo/{n}.png", optimize=True)
white(np.array(whole)).save("public/img/logo.png", optimize=True)
icon = Image.new("RGB", (192, 192), "#0b1020"); f = font(170); b = f.getbbox("P")
ImageDraw.Draw(icon).text((96 - (b[0] + b[2]) / 2, 96 - (b[1] + b[3]) / 2), "P", "white", font=f); icon.save("public/img/icon.png", optimize=True)
print("logo canvas", CW, CH, "held letter centre %.4f" % mid[NAMES[HELD]])

# ---- lettering, frame by frame ----
q = np.array(json.load(open(TRACK))["quads"], float)
W, H = 4320, 1200; k = W * .60 / CW; ox, oy = (W - CW * k) / 2, (H - CH * k) / 2
def card(f):
    c = np.zeros((H, W), np.float32)
    for n, a in pieces.items():
        t, dx = 1., 0
        if n in IN: st, dx = IN[n]; t = float(np.clip((f - st) / 13, 0, 1))
        if t <= 0: continue
        M = np.float32([[k, 0, ox + 1.5 * dx * (1 - t) ** 3], [0, k, oy]])
        c += cv2.warpAffine(a.astype(np.float32), M, (W, H)) * min(1, t * 1.6)
    return np.clip(c, 0, 255).astype(np.uint8)
over = f"{WORK}/over"; shutil.rmtree(over, ignore_errors=True); os.makedirs(over)
SS, full = 3, card(999)
for i in range(361):
    m = np.zeros((1080, 1920), np.uint8)
    if i < len(q):
        d = q[i]; width = min(d[1, 0] - d[0, 0], d[2, 0] - d[3, 0])
        if width > 14:
            c = full if i > 67 else card(i)
            for _ in range(int(np.clip(np.floor(np.log2(W / (width * SS))), 0, 4))): c = cv2.pyrDown(c)
            h, w = c.shape
            M = cv2.getPerspectiveTransform(np.float32([[0, 0], [w, 0], [w, h], [0, h]]), np.float32(d * SS))
            m = cv2.resize(cv2.warpPerspective(c, M, (1920 * SS, 1080 * SS)), (1920, 1080), interpolation=cv2.INTER_AREA)
    cv2.imwrite(f"{over}/{i:03d}.png", np.dstack([np.full_like(m, 255)] * 3 + [m]), [cv2.IMWRITE_PNG_COMPRESSION, 1])
M = cv2.getPerspectiveTransform(np.float32([[0, 0], [W, 0], [W, H], [0, H]]), np.float32(q[0]))
r = cv2.perspectiveTransform(np.float32([[[ox, oy], [ox + CW * k, oy], [ox, oy + CH * k]]]), M)[0]
print(".hang left %.1f top %.1f width %.1f height %.1f" % (*r[0], r[1][0] - r[0][0], r[2][1] - r[0][1]))

# ---- film for desktop, stills for phones, share picture ----
def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)
src = ["-i", MASTER, "-framerate", "24", "-i", f"{over}/%03d.png"]
lay = "[0:v][1:v]overlay=format=auto:shortest=1"
ff(*src, "-filter_complex", lay + ",format=yuv420p", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "23.5", "-g", "4", "-keyint_min", "4",
   "-sc_threshold", "0", "-bf", "0", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart", "public/film.mp4")
st = f"{WORK}/stills"; shutil.rmtree(st, ignore_errors=True); os.makedirs(st)
ff(*src, "-filter_complex", lay + ",select='not(mod(n,2))',scale=1280:720:flags=lanczos", "-fps_mode", "passthrough", "-start_number", "0", f"{st}/%03d.png")
for p in sorted(glob.glob(f"{st}/*.png")): Image.open(p).convert("RGB").save(f"public/frames/{os.path.basename(p)[:-4]}.webp", quality=72, method=6)
og = Image.open(f"{st}/050.png").convert("RGB").resize((1200, 675), Image.LANCZOS).crop((0, 25, 1200, 655)); og.save("public/img/og.jpg", quality=86)
print("film", os.path.getsize("public/film.mp4"), "stills", len(os.listdir(st)))
