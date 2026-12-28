import math, numpy as np, cairocffi as cairo
from PIL import Image
import rig, poses, draw2
from poses import joints, ik
ANG = ['torso','neck','nua','nfa','fua','ffa','nth','nsh','fth','fsh','nft','fft','nhd','fhd']
def lerp_ang(a, b, t):
    d = (b - a + 180) % 360 - 180; return a + d*t
def tween(A, B, t):
    (pa, ha), (pb, hb) = A, B
    p = dict(pa)
    for k in ANG:
        if pa.get(k) is not None and pb.get(k) is not None: p[k] = lerp_ang(pa[k], pb[k], t)
    h = np.array(ha)*(1-t) + np.array(hb)*t
    JA, JB = joints(pa, ha), joints(pb, hb)
    fixed = [j for j in ('nank', 'fank', 'nwri', 'fwri') if np.linalg.norm(JA[j]-JB[j]) < 0.1]
    if fixed and 0 < t < 1:
        J = joints(p, h); h = h + (JA[fixed[0]] - J[fixed[0]])
        for j in fixed[1:]:
            s = j[0]; J = joints(p, h)
            if j.endswith('ank'): root, k1, k2, l1, l2 = J[s+'H'], s+'th', s+'sh', rig.L['th'], rig.L['sh']
            else: root, k1, k2, l1, l2 = J[s+'S'], s+'ua', s+'fa', rig.L['ua'], rig.L['fa']
            best = None
            for bend in (1, -1):
                a1, a2 = ik(root, JA[j], l1, l2, bend)
                err = abs((a1 - p[k1] + 180) % 360 - 180)
                if best is None or err < best[0]: best = (err, a1, a2)
            p[k1], p[k2] = best[1], best[2]
    return p, h
def ease(t): return 0.5 - 0.5*math.cos(math.pi*t)
PX = 56; OFF = (900, 1150); SIZE = (1800, 1450)
def frame(p, h, props, muscles, arrow=None):
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, *SIZE); cr = cairo.Context(surf)
    cr.translate(*OFF); cr.scale(PX, PX)
    J = joints(p, h)
    draw2.Fig(p, J, muscles=muscles).draw(cr, props)
    if arrow is not None: draw_arrow(cr, arrow)
    return surf
def draw_arrow(cr, pts):
    pts = [np.array(q) for q in pts]
    if len(pts) < 2: return
    tot = sum(np.linalg.norm(pts[i+1]-pts[i]) for i in range(len(pts)-1))
    if tot < 0.6: return
    cr.set_source_rgba(*draw2.ACC, 0.95); cr.set_line_width(0.12); cr.set_line_cap(cairo.LINE_CAP_ROUND)
    cr.set_dash([0.05, 0.26])
    cr.move_to(*pts[0])
    for q in pts[1:-1]: cr.line_to(*q)
    end = pts[-1]; v = end - pts[-2]; v = v/(np.linalg.norm(v)+1e-9)
    tip = end; base = tip - v*0.45
    cr.line_to(*base); cr.stroke(); cr.set_dash([])
    n = np.array([-v[1], v[0]])
    cr.move_to(*tip); cr.line_to(*(base + n*0.28)); cr.line_to(*(base - n*0.28)); cr.close_path(); cr.fill()
def to_img(surf):
    return Image.frombuffer('RGBA', (surf.get_width(), surf.get_height()), bytes(surf.get_data()), 'raw', 'BGRa', 0, 1)
def ground_line(im, bbox, gy):
    from PIL import ImageDraw
    return im
def build(frames, props, kw, muscles, track, n=12, size=400):
    A, Bf = frames[0], frames[1]
    pr = lambda i: (props[i] if isinstance(props, list) else props)
    same = all(abs(((A[0].get(k) or 0)-(Bf[0].get(k) or 0)+180) % 360 - 180) < 0.5 for k in ANG) and np.allclose(A[1], Bf[1])
    ts = [] if same else [ease(i/(n+1)) for i in range(1, n+1)]
    mids = [tween(A, Bf, t) for t in ts]
    path = None
    if track and not same:
        path = [joints(*A)[track]] + [joints(*m)[track] for m in mids] + [joints(*Bf)[track]]
    seq = [(A, pr(0), None)] + [(m, pr(0) if t < 0.5 else pr(1), None) for m, t in zip(mids, ts)] + [(Bf, pr(1), None)]
    ground = kw.get('ground', True)
    surfs = [frame(f[0], f[1], pp, muscles) for f, pp, _ in seq]
    stepB = frame(Bf[0], Bf[1], pr(1), muscles, arrow=path)
    ims = [to_img(s) for s in surfs] + [to_img(stepB)]
    bb = [im.getbbox() for im in ims]
    x0 = min(b[0] for b in bb); y0 = min(b[1] for b in bb); x1 = max(b[2] for b in bb); y1 = max(b[3] for b in bb)
    if ground:
        gy = OFF[1] + 0.05*PX
        y1 = max(y1, gy + 6)
    pad = 16; crop = (x0-pad, y0-pad, x1+pad, y1+pad)
    out = []
    for im in ims:
        c = Image.new('RGBA', im.size, (0,0,0,0))
        if ground:
            from PIL import ImageDraw
            d = ImageDraw.Draw(c); gy = OFF[1] + int(0.05*PX)
            d.rounded_rectangle((x0-4, gy-3, x1+4, gy+3), 3, fill=(33, 77, 84, 45))
        c.alpha_composite(im); c = c.crop(crop); c.thumbnail((size, size), Image.LANCZOS); out.append(c)
    anim = out[:-1]; step0, step1 = out[0], out[-1]
    return anim, step0, step1, len(ts)
def save_anim(anim, nt, path, hold=650, dt=55, oneway=False):
    if nt == 0:
        anim[0].save(path, 'WEBP', quality=88, method=6); return
    if oneway:  # negativas: baja lento y vuelve arriba de golpe
        seq = anim; dur = [hold] + [dt*2.6]*nt + [hold*1.4]
    else:
        seq = anim + anim[-2:0:-1]
        dur = [hold] + [dt]*nt + [hold] + [dt]*(nt)
    seq[0].save(path, 'WEBP', save_all=True, append_images=seq[1:], duration=dur, loop=0, quality=82, method=6, minimize_size=True)
