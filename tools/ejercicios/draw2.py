import math, numpy as np, cairocffi as cairo
import rig
from rig import d2v, L, HEAD_R
BGc = tuple(c/255 for c in rig.BG)
SKIN = (0.76, 0.54, 0.42); SHIRT = (0.15, 0.40, 0.43); SHORTS = (0.13, 0.20, 0.27)
SHOE = (0.20, 0.21, 0.24); SOLE = (0.93, 0.91, 0.87); HAIR = (0.17, 0.13, 0.12)
ACC = (0.95, 0.47, 0.18)
def mix(c, k=0.42): return tuple(a*(1-k) + b*k for a, b in zip(c, BGc))
def cap_path(cr, a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); v = b-a; d = np.linalg.norm(v)
    cr.new_path()
    if d < 1e-6 or d <= abs(ra-rb):
        cr.arc(a[0], a[1], max(ra, rb), 0, 2*math.pi); return
    ang = math.atan2(v[1], v[0]); t = math.acos((ra-rb)/d)
    cr.arc(a[0], a[1], ra, ang+t, ang-t+2*math.pi); cr.arc(b[0], b[1], rb, ang-t, ang+t); cr.close_path()
def cap(cr, a, b, ra, rb, col, alpha=1):
    cap_path(cr, a, b, ra, rb); cr.set_source_rgba(*col, alpha); cr.fill()
def lerp(a, b, t): return np.array(a)*(1-t) + np.array(b)*t
def smooth_poly(cr, pts):
    n = len(pts); cr.new_path()
    for i in range(n):
        p0, p1, p2, p3 = pts[i-1], pts[i], pts[(i+1) % n], pts[(i+2) % n]
        if i == 0: cr.move_to(*p1)
        c1 = p1 + (p2 - p0)/6; c2 = p2 - (p3 - p1)/6
        cr.curve_to(c1[0], c1[1], c2[0], c2[1], p2[0], p2[1])
    cr.close_path()
class Fig:
    def __init__(s, P, J, far_k=0.42, muscles=()):
        s.P, s.J, s.m = P, J, set(muscles)
        s.front_view = bool(P.get('front'))
        sgn = -1 if P.get('sup') else 1
        s.d = d2v(P['torso']); s.f = d2v(P['torso'] + 90*sgn); s.sgn = sgn
    def limb_normal(s, a, b, side):  # lado delantero (bíceps, cuádriceps) o trasero
        v = np.array(b) - np.array(a); ang = math.degrees(math.atan2(v[1], v[0]))
        n = d2v(ang - 90*s.sgn); return n if side == 'front' else -n
    def hl(s, a, b, ra, rb, side, alpha=0.95, far=False):
        cr = s.cr; cr.save(); cap_path(cr, a, b, ra, rb); cr.clip()
        n = s.limb_normal(a, b, side) if side in ('front', 'back') else np.zeros(2)
        k = 0.55 if side in ('front', 'back') else 0
        A = lerp(a, b, 0.22) + n*ra*k; Bq = lerp(a, b, 0.78) + n*rb*k
        cap(cr, A, Bq, ra*0.78, rb*0.78, mix(ACC) if far else ACC, alpha); cr.restore()
    def limb(s, side, far):
        J, cr = s.J, s.cr; c = (lambda x: mix(x)) if far else (lambda x: x)
        S, E, W, Hn = J[side+'S'], J[side+'elb'], J[side+'wri'], J[side+'hnd']
        H, K, A, T = J[side+'H'], J[side+'kne'], J[side+'ank'], J[side+'toe']
        m = s.m
        # pierna
        cap(cr, H, K, 0.40, 0.26, c(SKIN)); cap(cr, K, A, 0.26, 0.15, c(SKIN))
        if 'calves' in m: s.hl(K, A, 0.26, 0.15, 'back', far=far)
        if 'quads' in m: s.hl(H, K, 0.40, 0.26, 'front', far=far)
        if 'hams' in m: s.hl(H, K, 0.40, 0.26, 'back', far=far)
        cap(cr, H, lerp(H, K, 0.52), 0.47, 0.34, c(SHORTS))
        # zapatilla
        heel = A - (T - A)*0.18; cap(cr, heel, T, 0.19, 0.13, c(SHOE))
        ndir = (T-A)/(np.linalg.norm(T-A)+1e-9); sole_n = np.array([ndir[1], -ndir[0]])*(-1)
        cap(cr, heel + sole_n*0.13, T + sole_n*0.08, 0.06, 0.05, c(SOLE))
        # brazo
        cap(cr, S, E, 0.24, 0.18, c(SKIN)); cap(cr, E, W, 0.18, 0.13, c(SKIN))
        if 'biceps' in m: s.hl(S, E, 0.24, 0.18, 'front', far=far)
        if 'triceps' in m: s.hl(S, E, 0.24, 0.18, 'back', far=far)
        if 'forearm' in m: s.hl(E, W, 0.18, 0.13, 'front', far=far)
        cap(cr, S, lerp(S, E, 0.42), 0.30, 0.25, c(SHIRT))
        if 'shoulders' in m:
            cr.save(); cap_path(cr, S, lerp(S, E, 0.42), 0.30, 0.25); cr.clip()
            cap(cr, S, lerp(S, E, 0.3), 0.26, 0.2, mix(ACC) if far else ACC); cr.restore()
        cap(cr, W, Hn, 0.15, 0.13, c(SKIN))
    def gap(s, side):
        J, cr = s.J, s.cr; e = 0.075
        for a, b, ra, rb in ((J[side+'H'], J[side+'kne'], 0.47, 0.26), (J[side+'kne'], J[side+'ank'], 0.26, 0.15),
                             (J[side+'S'], J[side+'elb'], 0.30, 0.18), (J[side+'elb'], J[side+'wri'], 0.18, 0.13), (J[side+'wri'], J[side+'hnd'], 0.15, 0.13)):
            cap(cr, a, b, ra+e, rb+e, BGc)
        A, T = J[side+'ank'], J[side+'toe']; heel = A - (T-A)*0.18; cap(cr, heel, T, 0.19+e, 0.13+e, BGc)
    def torso_pts(s):
        H, S, d, f = s.J['hip'], s.J['sho'], s.d, s.f; Lt = np.linalg.norm(S-H)
        at = lambda u, w: S + (H-S)*u + f*w
        return [at(-0.06, 0.30), at(0.22, 0.56), at(0.55, 0.43), at(0.85, 0.46), at(1.08, 0.30),
                at(1.12, -0.18), at(0.98, -0.56), at(0.70, -0.40), at(0.35, -0.47), at(0.02, -0.40)]
    def torso(s):
        cr, J = s.cr, s.J; H, S = J['hip'], J['sho']
        if s.front_view:
            pts = []
            d, f = s.d, d2v(s.P['torso']+90)
            at = lambda u, w: S + (H-S)*u + f*w
            pts = [at(-0.05, 0.95), at(0.35, 0.78), at(0.75, 0.66), at(1.1, 0.62), at(1.12, -0.62), at(0.75, -0.66), at(0.35, -0.78), at(-0.05, -0.95)]
        else: pts = s.torso_pts()
        pts = [np.array(p) for p in pts]
        smooth_poly(cr, pts); cr.set_source_rgb(*SHIRT); cr.fill_preserve(); cr.save(); cr.clip()
        u = lambda t: S + (H-S)*t
        def blob(t, w, r, side=1):
            f = d2v(s.P['torso']+90) if s.front_view else s.f
            c = u(t) + f*w*side; cr.arc(c[0], c[1], r, 0, 2*math.pi); cr.set_source_rgb(*ACC); cr.fill()
        m = s.m
        if s.front_view:
            if 'chest' in m: blob(0.25, 0.38, 0.36); blob(0.25, -0.38, 0.36)
            if 'abs' in m: blob(0.62, 0, 0.42)
        else:
            if 'chest' in m: blob(0.24, 0.5, 0.42)
            if 'abs' in m: blob(0.62, 0.48, 0.4)
            if 'back' in m: blob(0.3, -0.55, 0.52)
            if 'lowback' in m: blob(0.78, -0.48, 0.34)
            if 'glutes' in m: blob(1.02, -0.5, 0.5)
        # pantalón corto
        a = u(0.82); n = s.d
        cr.new_path(); big = 4
        p0 = a + np.array([-n[1], n[0]])*big; p1 = a - np.array([-n[1], n[0]])*big
        cr.move_to(*p0); cr.line_to(*p1); cr.line_to(*(p1 - n*big)); cr.line_to(*(p0 - n*big)); cr.close_path()
        # la parte hacia la cadera es la de los pantalones: -n apunta de hombro a cadera? n = dirección cadera→hombro
        cr.set_source_rgb(*SHORTS); cr.fill()
        if 'glutes' in m and not s.front_view: blob(1.0, -0.5, 0.42)
        cr.restore()
    def head(s):
        cr, J = s.cr, s.J; N, C = J['neck'], J['head']; S = J['sho']
        cap(cr, S, N, 0.22, 0.19, SKIN)
        cr.new_path(); cr.arc(C[0], C[1], HEAD_R, 0, 2*math.pi); cr.set_source_rgb(*SKIN); cr.fill()
        hd = d2v(s.P.get('neck', s.P['torso'])); hf = d2v(s.P.get('neck', s.P['torso']) + 90*s.sgn)
        cr.save(); cr.arc(C[0], C[1], HEAD_R+0.01, 0, 2*math.pi); cr.clip()
        if s.front_view: o = C + hd*0.42
        else: o = C - hf*0.32 + hd*0.30
        cr.arc(o[0], o[1], HEAD_R*1.02, 0, 2*math.pi); cr.set_source_rgb(*HAIR); cr.fill(); cr.restore()
    def draw(s, cr, props):
        s.cr = cr; J = s.J
        for f in props.get('back', []): f(cr, J)
        if s.front_view:
            s.limb('f', False); s.limb('n', False)
            for f in props.get('mid', []): f(cr, J)
            s.torso(); s.head()
            # brazos por delante si cruzan el cuerpo
        else:
            s.limb('f', True)
            for f in props.get('mid', []): f(cr, J)
            s.torso(); s.head(); s.gap('n'); s.limb('n', False)
        for f in props.get('front', []): f(cr, J)
