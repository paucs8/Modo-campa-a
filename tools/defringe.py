import sys, numpy as np, cv2
from PIL import Image
# Quita el halo blanco de los bordes: el color del borde se toma del interior y el alfa se recalcula
# a partir de cuánto blanco tiene mezclado cada píxel.
src, dst = sys.argv[1:3]
im = np.array(Image.open(src).convert('RGBA')).astype(np.float32)
rgb, a = im[..., :3], im[..., 3]
# huecos de fondo que se quedaron dentro (entre ala y cuello, entre papeles…): blanco casi puro -> transparente
white = ((rgb.min(2) >= 246) & (a > 0)).astype(np.uint8)
n, lab0, st, _ = cv2.connectedComponentsWithStats(white)
holes = np.isin(lab0, [i for i in range(1, n) if st[i, 4] >= 10])
a = np.where(cv2.dilate(holes.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0, np.where(holes, 0, a * 0.6), a)
print(src, 'huecos', int(holes.sum()))
solid = (a >= 250).astype(np.uint8)
core = cv2.erode(solid, np.ones((3, 3), np.uint8), iterations=2)
if core.sum() < 50: core = solid
# color del píxel sólido más cercano
_, lab = cv2.distanceTransformWithLabels((1 - core).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
ys, xs = np.where(core == 0)
coreidx = np.zeros(lab.max() + 1, np.int64)
cy, cx = np.where(core == 1)
lab_core = lab[cy, cx]
coreidx[lab_core] = cy * a.shape[1] + cx
near = coreidx[lab].reshape(-1)
flat = rgb.reshape(-1, 3)
fcol = flat[near].reshape(rgb.shape)
dist = cv2.distanceTransform((1 - core).astype(np.uint8), cv2.DIST_L2, 3)
edge = (core == 0) & (a > 0) & (dist <= 4)
# alfa según mezcla con blanco: p = af + (1-a)255  ->  a = (255-p)/(255-f)
den = np.maximum(255 - fcol, 1)
est = (255 - rgb) / den
w = (255 - fcol) > 25
aest = np.where(w.any(2), np.where(w, est, 0).sum(2) / np.maximum(w.sum(2), 1), a / 255)
aest = np.clip(aest, 0, 1) * 255
na = np.where(edge, np.minimum(a, aest), a)
nrgb = np.where(edge[..., None], fcol, rgb)
# un pelín más fino el borde exterior
outer = (na > 0) & (cv2.erode((na > 128).astype(np.uint8), np.ones((3, 3), np.uint8)) == 0)
na = np.where(outer, na * 0.8, na)
out = np.dstack([nrgb, na]).clip(0, 255).astype(np.uint8)
Image.fromarray(out, 'RGBA').save(dst)
