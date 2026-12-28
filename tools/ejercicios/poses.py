import math, io, copy, numpy as np, cairocffi as cairo
from PIL import Image
import rig
from rig import capsule, d2v, PROP, PROP2
STAND = dict(torso=-90, neck=-88, nua=93, nfa=91, fua=87, ffa=89, nth=91, nsh=90, fth=88, fsh=90, nft=0, fft=0, nhd=None, fhd=None)
BODY = ['torso','neck','nua','nfa','fua','ffa','nth','nsh','fth','fsh','nft','fft','nhd','fhd']
def P(base=None, **kw):
    p = copy.deepcopy(base or STAND)
    for k, v in kw.items():
        if k == 'a': p['nua'], p['nfa'] = v; p['fua'], p['ffa'] = v[0]+4, v[1]+4
        elif k == 'an': p['nua'], p['nfa'] = v
        elif k == 'af': p['fua'], p['ffa'] = v
        elif k == 'l': p['nth'], p['nsh'] = v; p['fth'], p['fsh'] = v[0]-3, v[1]-2
        elif k == 'ln': p['nth'], p['nsh'] = v
        elif k == 'lf': p['fth'], p['fsh'] = v
        elif k == 'ft': p['nft'] = p['fft'] = v
        elif k == 'hd': p['nhd'] = p['fhd'] = v
        else: p[k] = v
    for s in 'nf':
        if p.get(s+'ft') is None: p[s+'ft'] = p[s+'sh'] - 90
        if p.get(s+'hd') is None: p[s+'hd'] = p[s+'fa']
    return p
def rot(p, d, keys=BODY):
    q = dict(p)
    for k in keys:
        if q.get(k) is not None: q[k] = q[k] + d
    return q
def joints(p, hip=(0,0)): return rig.skeleton(p, hip)
def at(p, joint, pos):
    J = joints(p); return np.array(pos, float) - J[joint]
def ground(p, x=0):
    J = joints(p); pts = np.array(list(J.values())); return np.array([x - J['hip'][0]*0, -(pts[:,1].max() + 0.14)])
def fit(p, aj, apos, cj, cy, keys=BODY, lo=-80, hi=80):
    # rota el grupo de ángulos alrededor del ancla hasta que la articulación cj toque cy
    def f(d):
        q = rot(p, d, keys); h = at(q, aj, apos); return joints(q, h)[cj][1] - cy
    a, b = lo, hi; fa = f(a)
    for _ in range(60):
        m = (a+b)/2; fm = f(m)
        if (fm > 0) == (fa > 0): a, fa = m, fm
        else: b = m
    q = rot(p, (a+b)/2, keys); return q, at(q, aj, apos)
# ---------- accesorios ----------
def disc(cr, c, r, col=PROP2, hub=True):
    cr.set_source_rgb(*col); cr.arc(c[0], c[1], r, 0, 2*math.pi); cr.fill()
    if hub: cr.set_source_rgb(*PROP); cr.arc(c[0], c[1], r*0.28, 0, 2*math.pi); cr.fill()
def rect(cr, x0, y0, x1, y1, col=PROP, r=0.12):
    cr.set_source_rgb(*col); cr.new_path()
    cr.arc(x0+r, y0+r, r, math.pi, 1.5*math.pi); cr.arc(x1-r, y0+r, r, 1.5*math.pi, 2*math.pi)
    cr.arc(x1-r, y1-r, r, 0, 0.5*math.pi); cr.arc(x0+r, y1-r, r, 0.5*math.pi, math.pi); cr.close_path(); cr.fill()
def line(cr, a, b, w=0.16, col=PROP):
    capsule(cr, a, b, w/2, w/2, col)
def grip(J, s='n'): return (J[s+'wri'] + J[s+'hnd'])/2
def barbell(r=0.95):
    return lambda cr, J: disc(cr, (grip(J,'n')+grip(J,'f'))/2, r)
def barbell_at(joint, off=(0,0), r=0.95):
    return lambda cr, J: disc(cr, J[joint] + np.array(off), r)
def dumbbell(s='n', r=0.34):
    return lambda cr, J: disc(cr, grip(J, s), r)
def bench(x0, x1, top, legs=True, th=0.36):
    def f(cr, J):
        if legs:
            line(cr, (x0+0.4, top), (x0+0.4, 0), 0.2, PROP2); line(cr, (x1-0.4, top), (x1-0.4, 0), 0.2, PROP2)
        rect(cr, x0, top-th, x1, top, PROP)
    return f
def box(x0, x1, top):
    return lambda cr, J: rect(cr, x0, top, x1, 0, PROP, 0.1)
def pullbar(x, y, post=-2.6):
    def f(cr, J):
        line(cr, (x+post, y-0.4), (x+post, 0.0), 0.22, PROP); line(cr, (x+post, y), (x, y), 0.16, PROP)
        disc(cr, (x, y), 0.17, PROP2, hub=False)
    return f
def parallels(x0, x1, y):
    def f(cr, J):
        line(cr, (x0+0.35, y), (x0+0.35, 0), 0.2, PROP2); line(cr, (x1-0.35, y), (x1-0.35, 0), 0.2, PROP2)
        line(cr, (x0, y), (x1, y), 0.22, PROP)
    return f
def wall(x, h=8):
    return lambda cr, J: rect(cr, x, -h, x+0.35, 0, PROP, 0.05)
# ---------- render ----------
PX = 50
def _surf(frames, props, front, offset, size=(1600,1300)):
    out = []
    for i, (p, h) in enumerate(frames):
        props_all = props; props = props_all[i] if isinstance(props_all, list) else props_all
        surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, *size); cr = cairo.Context(surf)
        cr.translate(*offset); cr.scale(PX, PX)
        J = joints(p, h)
        for f in props.get('back', []): f(cr, J)
        if p.get('front', front):
            body = rig.body
            body(cr, J, p); rig.limbs(cr, J, 'f', rig.DARK); rig.limbs(cr, J, 'n', rig.DARK)
            for f in props.get('mid', []): f(cr, J)
        else:
            rig.limbs(cr, J, 'f', rig.LIGHT)
            for f in props.get('mid', []): f(cr, J)
            rig.body(cr, J, p); rig.limbs(cr, J, 'n', rig.DARK, gap=0.07)
        for f in props.get('front', []): f(cr, J)
        out.append((surf, cr)); props = props_all
    return out
def render(frames, props={}, front=False, ground=True, size=420):
    off = (800, 1000)
    tmp = _surf(frames, props, front, off)
    ims = [Image.frombuffer('RGBA', (s.get_width(), s.get_height()), bytes(s.get_data()), 'raw', 'BGRa', 0, 1) for s, _ in tmp]
    bb = [im.getbbox() for im in ims]; x0 = min(b[0] for b in bb); x1 = max(b[2] for b in bb)
    if ground:
        for s, cr in tmp:
            cr.set_source_rgba(0.13,0.30,0.33,0.16); cr.set_line_width(0.09); cr.set_line_cap(cairo.LINE_CAP_ROUND)
            gx0 = (x0-off[0])/PX - 0.6; gx1 = (x1-off[0])/PX + 0.6
            cr.new_path(); cr.move_to(gx0, 0.05); cr.line_to(gx1, 0.05); cr.stroke()
        ims = [Image.frombuffer('RGBA', (s.get_width(), s.get_height()), bytes(s.get_data()), 'raw', 'BGRa', 0, 1) for s, _ in tmp]
        bb = [im.getbbox() for im in ims]
    x0 = min(b[0] for b in bb); y0 = min(b[1] for b in bb); x1 = max(b[2] for b in bb); y1 = max(b[3] for b in bb)
    pad = 14; crop = (x0-pad, y0-pad, x1+pad, y1+pad)
    res = []
    for im in ims:
        c = im.crop(crop); c.thumbnail((size, size), Image.LANCZOS); res.append(c)
    return res
# ---------- constructor con cinemática inversa ----------
def ik(a, b, l1, l2, bend):
    a, b = np.array(a, float), np.array(b, float); v = b - a; d = np.linalg.norm(v)
    d = min(max(d, abs(l1-l2)+1e-3), l1+l2-1e-3)
    base = math.atan2(v[1], v[0]); c = (l1*l1 + d*d - l2*l2) / (2*l1*d); t = math.acos(max(-1, min(1, c)))
    a1 = base + bend*t; m = a + l1*np.array([math.cos(a1), math.sin(a1)])
    w = b - m if np.linalg.norm(b-a) <= l1+l2 else (a + v/np.linalg.norm(v)*(l1+l2)) - m
    return math.degrees(a1), math.degrees(math.atan2(w[1], w[0]))
def B(hip, torso=-90, neck=None, nh=None, fh=None, nf=None, ff=None, eb=1, kb=-1, ebf=None, kbf=None, **kw):
    # nh/fh: muñecas; nf/ff: tobillos (coordenadas del mundo). eb/kb: hacia dónde doblan codos y rodillas.
    hip = np.array(hip, float)
    p = P(torso=torso, neck=torso+2 if neck is None else neck, **kw)
    sho = hip + d2v(torso)*rig.L['torso']
    fr = p.get('front'); perp = d2v(torso+90)
    for s, tgt, sgn, bend in (('n', nh, 1, eb), ('f', fh, -1, eb if ebf is None else ebf)):
        if tgt is not None:
            S = sho + perp*0.82*sgn if fr else sho
            p[s+'ua'], p[s+'fa'] = ik(S, tgt, rig.L['ua'], rig.L['fa'], bend)
            if kw.get(s+'hd') is None and kw.get('hd') is None: p[s+'hd'] = p[s+'fa']
    for s, tgt, sgn, bend in (('n', nf, 1, kb), ('f', ff, -1, kb if kbf is None else kbf)):
        if tgt is not None:
            H = hip + perp*0.42*sgn if fr else hip
            p[s+'th'], p[s+'sh'] = ik(H, tgt, rig.L['th'], rig.L['sh'], bend)
            if kw.get(s+'ft') is None and kw.get('ft') is None: p[s+'ft'] = 0 if tgt[1] > -0.35 else p[s+'sh'] - 90
    return (p, hip)
