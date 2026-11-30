"""Makes the home hero's picture and depth map from one 360° scene.

Reads the tiles of scene 0-1 (the small cottages) and writes
  public/hero/view.webp    the view, 16 pixels a degree, azimuth -125..25, elevation -45..28
  public/hero/depth.png    distance from the drone, 0 near to 254 far, 255 sky

The depth is an estimate from height in the frame, with the two cottages held
flat. It only drives the parallax; nothing is measured from it.

Needs Python 3.10+ with opencv-python and numpy.   usage: python -I scripts/hero-view.py
"""
import os
import cv2
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TILES = os.path.join(ROOT, 'public', 'tours', 'svr', 'tiles', '0-1')
OUT = os.path.join(ROOT, 'public', 'hero')
AZ, EL, PPD, LEVEL = (-125, 25), (-45, 28), 16, 4

FACES = {
    'f': ((0, 0, 1), (1, 0, 0), (0, 1, 0)), 'r': ((1, 0, 0), (0, 0, -1), (0, 1, 0)), 'b': ((0, 0, -1), (-1, 0, 0), (0, 1, 0)),
    'l': ((-1, 0, 0), (0, 0, 1), (0, 1, 0)), 'u': ((0, 1, 0), (1, 0, 0), (0, 0, -1)), 'd': ((0, -1, 0), (1, 0, 0), (0, 0, 1)),
}
n = 2 ** (LEVEL - 1)
face = {k: np.vstack([np.hstack([cv2.imread(f'{TILES}/{LEVEL}/{k}/{y}/{x}.jpg') for x in range(n)]) for y in range(n)]) for k in FACES}
size = face['f'].shape[0]

W, H = (AZ[1] - AZ[0]) * PPD, (EL[1] - EL[0]) * PPD
az, el = np.meshgrid(np.radians(AZ[0] + (np.arange(W) + .5) / PPD), np.radians(EL[1] - (np.arange(H) + .5) / PPD))
d = np.stack([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)], -1)
view, best = np.zeros((H, W, 3), np.uint8), np.full((H, W), -9.0)
for k, (c, r, u) in FACES.items():
    depth = d @ np.array(c)
    safe = np.maximum(depth, 1e-6)
    mx, my = ((d @ np.array(r)) / safe + 1) / 2 * size - .5, (-(d @ np.array(u)) / safe + 1) / 2 * size - .5
    part = cv2.remap(face[k], mx.astype(np.float32), my.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    view[depth > best] = part[depth > best]
    best = np.maximum(best, depth)

# Sky: pale or blue, above the horizon, joined to the top edge.
B, G, R = (view[..., i].astype(int) for i in range(3))
sky = ((B > 120) & (B >= G - 4) & (B >= R - 6)).astype(np.uint8)
sky[int((EL[1] + 4) * PPD):] = 0
sky = cv2.morphologyEx(sky, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
_, labels = cv2.connectedComponents(sky)
top = np.unique(labels[0][labels[0] > 0])
sky = np.isin(labels, top)
# Whatever is cut off from the ground by sky (clouds) is sky too.
_, labels = cv2.connectedComponents((~sky).astype(np.uint8))
sky = labels != labels[-1, W // 2]

# Distance by elevation, in metres; the valley on the left lies further off.
e = np.degrees(el)
dist = np.interp(e, [-45, -32, -22, -12, -4, 2, 10, 20], [16, 24, 36, 52, 78, 120, 210, 320])
left = np.clip((-88 - np.degrees(az)) / 14, 0, 1) * np.clip((e + 16) / 6, 0, 1)
dist = cv2.GaussianBlur((dist * (1 + 3 * left)).astype(np.float32), (0, 0), 9)
cottages = PPD / 12 * np.array([[908, 515], [948, 500], [1010, 560], [1045, 492], [1118, 528], [1150, 605], [1178, 620], [1178, 690], [970, 695], [918, 640]])
cottages = cottages.astype(np.int32)
mask = np.zeros((H, W), np.uint8)
cv2.fillPoly(mask, [cottages], 1)
# The edge is soft, so a moving eye stretches it and never opens a gap.
soft = cv2.GaussianBlur(cv2.dilate(mask, np.ones((25, 25), np.uint8)).astype(np.float32), (0, 0), 16)
dist = dist * (1 - soft) + 35 * soft
code = np.clip(np.log(dist / 14) / np.log(1000 / 14) * 254, 0, 254).astype(np.uint8)
code[sky] = 255

os.makedirs(OUT, exist_ok=True)
cv2.imwrite(os.path.join(OUT, 'view.webp'), view, [cv2.IMWRITE_WEBP_QUALITY, 70])
cv2.imwrite(os.path.join(OUT, 'depth.png'), cv2.resize(code, (W // 4, H // 4), interpolation=cv2.INTER_NEAREST), [cv2.IMWRITE_PNG_COMPRESSION, 9])
print(view.shape, [(f, os.path.getsize(os.path.join(OUT, f)) // 1024) for f in os.listdir(OUT)])
