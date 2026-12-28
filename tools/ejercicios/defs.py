from poses import *
E = {}
def ex(slug, frames, props=None, **kw):
    kw.pop('rope_states', None); E[slug] = (frames, props or {}, kw)
HY = -3.95; SY = HY - 2.55          # cadera y hombro de pie
FN, FF = (0.15, -0.15), (-0.05, -0.15)  # tobillos de pie
def stand(**kw):
    d = dict(nf=FN, ff=FF); d.update(kw); return B((0, HY), -90, **d)
def sho(hip, torso): return np.array(hip) + d2v(torso)*rig.L['torso']
# ================= DE PIE =================
ex('barbell-curl', [stand(nh=(0.4, -4.05), fh=(0.35, -4.05), hd=80), stand(nh=(0.55, -6.25), fh=(0.5, -6.25), hd=-95)], {'front': [barbell(0.72)]})
ex('hammer-curls', [stand(nh=(0.25, -4.0), fh=(0.2, -4.0), hd=90), stand(nh=(0.5, -6.2), fh=(0.45, -6.2), hd=-95)], {'back': [dumbbell('f')], 'front': [dumbbell('n')]})
ex('standing-military-press', [stand(nh=(0.45, -6.75), fh=(0.4, -6.75), hd=-90), stand(nh=(0.1, -9.0), fh=(0.05, -9.0), hd=-90)], {'back': [barbell(0.85)]})
ex('standing-dumbbell-triceps-extension', [stand(nh=(-0.6, -7.2), fh=(-0.65, -7.2), eb=-1, hd=180), stand(nh=(0.0, -9.05), fh=(-0.05, -9.05), hd=-90)], {'front': [dumbbell('n', 0.36)]})
ex('standing-calf-raises', [stand(a=(88, 90)), B((0, HY-0.5), -90, nf=(0.25, -0.62), ff=(0.05, -0.62), nft=62, fft=62, a=(88, 90))])
ex('side-lateral-raise', [stand(front=True, an=(84, 88), af=(96, 92), nf=(0.5, -0.15), ff=(-0.5, -0.15)),
                         stand(front=True, an=(-4, -2), af=(184, 182), nf=(0.5, -0.15), ff=(-0.5, -0.15))], {'front': [dumbbell('n', 0.3), dumbbell('f', 0.3)]})
# ================= SENTADILLAS Y PIERNAS =================
sqh = (-1.05, -1.95)
ex('bodyweight-squat', [stand(a=(0, 0), hd=0), B(sqh, -52, nf=FN, ff=FF, a=(-8, -4), hd=-4)])
ex('barbell-squat', [stand(nh=(-0.45, -6.9), fh=(-0.5, -6.9), eb=1, hd=-100), B(sqh, -55, nf=FN, ff=FF, nh=sho(sqh, -55)+(-0.45, -0.3), fh=sho(sqh, -55)+(-0.5, -0.3), hd=-100)],
    {'back': [barbell_at('sho', (-0.3, -0.45), 0.9)]})
ex('freehand-jump-squat', [B(sqh, -52, nf=FN, ff=FF, a=(140, 150)), B((0.1, HY-1.0), -88, l=(92, 94), ft=72, a=(-100, -95))])
ex('kettlebell-pistol-squat', [stand(a=(0, 0), hd=0),
    B((-1.0, -1.55), -48, nf=FN, lf=(-6, -6), fft=-84, a=(-6, -2), hd=-2)])
_p = E['kettlebell-pistol-squat'][0]; _p[0][0].update(fth=30, fsh=40, fft=-40); _p[1][0].update(fth=-6, fsh=-6, fft=-40)
lg = (-0.25, -2.25)
ex('bodyweight-walking-lunge', [stand(), B(lg, -90, nf=(1.45, -0.15), ff=(-1.85, -0.45), fft=75, a=(92, 92))])
ex('split-jump', [B(lg, -90, nf=(1.45, -0.15), ff=(-1.85, -0.45), fft=75, a=(-20, -10), af=(150, 160)),
    B((lg[0], lg[1]-0.7), -90, ff=(1.4, -0.85), nf=(-1.85, -1.2), nft=75, an=(150, 160), af=(-20, -10))])
ex('split-squat-with-dumbbells', [B((-0.35, -3.35), -88, nf=(0.95, -0.15), ff=(-2.55, -1.85), fft=60, a=(90, 90)),
    B((-0.65, -2.1), -85, nf=(0.95, -0.15), ff=(-2.55, -1.85), fft=60, a=(90, 90))],
    {'back': [bench(-3.6, -2.1, -1.5), dumbbell('f')], 'front': [dumbbell('n')]})
# peso muerto
dh = (-1.15, -2.55)
ex('barbell-deadlift', [B(dh, -32, nf=(0.05, -0.15), ff=(-0.1, -0.15), nh=(0.45, -0.95), fh=(0.4, -0.95), hd=90),
    stand(nh=(0.3, -3.85), fh=(0.25, -3.85), hd=90)], {'front': [barbell(0.95)]})
rh = (-0.75, -3.75)
ex('romanian-deadlift', [stand(nh=(0.3, -3.85), fh=(0.25, -3.85), hd=90),
    B(rh, -14, nf=(0.15, -0.15), ff=(0.0, -0.15), nh=(0.95, -1.55), fh=(0.9, -1.55), hd=90)], {'front': [barbell(0.95)]})
ex('bent-over-barbell-row', [B((-0.6, -3.55), -22, nf=FN, ff=FF, nh=(1.45, -1.9), fh=(1.4, -1.9), hd=90),
    B((-0.6, -3.55), -22, nf=FN, ff=FF, nh=(0.35, -3.35), fh=(0.3, -3.35), eb=1, hd=60)], {'front': [barbell(0.85)]})
# ================= SUELO =================
def floor_back(hip_x=0, torso=0, **kw): return B((hip_x, -0.52), torso, **kw)
kneeA = dict(nf=(-2.2, -0.15), ff=(-2.35, -0.15), kb=1, ft=180)
ex('crunches', [floor_back(torso=0, neck=0, a=(178, 178), **kneeA), floor_back(torso=-32, neck=-25, a=(200, 195), **kneeA)])
ex('flat-bench-lying-leg-raise', [floor_back(torso=0, neck=0, a=(178, 178), l=(180, 180), ft=-90), floor_back(torso=0, neck=0, a=(178, 178), l=(-92, -92), ft=0)])
# puente de glúteo / hip thrust
gb_dn = floor_back(torso=0, neck=0, a=(176, 176), nf=(-2.3, -0.15), ff=(-2.45, -0.15), kb=1, ft=180)
def bridge_up(**kw):
    hip = np.array((-0.2, -1.6)); t = math.degrees(math.asin((1.6-0.52)/rig.L['torso']))
    return B(hip, t, neck=t-10, **kw)
ex('barbell-hip-thrust', [B((-0.35, -0.75), -30, neck=-25, nf=(-2.3, -0.15), ff=(-2.45, -0.15), kb=1, ft=180, nh=(0.35, -1.05), fh=(0.3, -1.05)),
    B((-0.35, -2.05), -3, neck=-8, nf=(-2.3, -0.15), ff=(-2.45, -0.15), kb=1, ft=180, nh=(-0.15, -2.35), fh=(-0.2, -2.35))],
    {'back': [bench(1.25, 3.6, -1.55)], 'front': [barbell_at('hip', (0, -0.75), 0.8)]})
ex('barbell-glute-bridge', [gb_dn, bridge_up(nf=(-2.3, -0.15), ff=(-2.45, -0.15), kb=1, ft=180, a=(170, 170))])
ex('single-leg-glute-bridge', [floor_back(torso=0, neck=0, a=(176, 176), ff=(-2.45, -0.15), kbf=1, fft=180, ln=(-160, -160), nft=-100),
    bridge_up(ff=(-2.45, -0.15), kbf=1, fft=180, ln=(-168, -168), nft=-100, a=(170, 170))])
# flexiones
PK = ['torso', 'neck', 'nth', 'nsh', 'fth', 'fsh', 'nft', 'fft']
def plank(arms, wrist=(0, -0.16), tilt=-12, legs=(168, 170), hd=0, toe=-0.08, **kw):
    p = P(torso=tilt, neck=tilt-6, l=legs, ft=legs[1]-60, hd=hd, **dict(arms, **kw))
    return fit(p, 'nwri', wrist, 'ntoe', toe, keys=PK)
ex('pushups', [plank(dict(a=(90, 90))), plank(dict(a=(186, 78)), tilt=-4, legs=(176, 177))])
ex('incline-push-up', [plank(dict(a=(90, 90)), wrist=(0, -1.75), tilt=-28, legs=(152, 154)), plank(dict(a=(186, 78)), wrist=(0, -1.75), tilt=-22, legs=(158, 160))],
    {'back': [box(-0.6, 0.6, -1.55)]})
ex('plank', [fit(P(torso=-5, neck=-10, a=(90, 0), hd=0, l=(175, 176), ft=115), 'nelb', (0, -0.2), 'ntoe', -0.08, keys=PK)] * 2)
mc1 = plank(dict(a=(90, 90)), tilt=-14)
def mc(p, h, knee='n'):
    q = dict(p); q[knee+'th'] = 40; q[knee+'sh'] = 150; q[knee+'ft'] = 100; return (q, h)
ex('mountain-climbers', [mc(*mc1, 'n'), mc(*mc1, 'f')])
# plancha lateral (vista de frente)
def side_plank(hip_lift, top_arm):
    t = -16 - hip_lift
    p = P(front=True, torso=t, neck=t, an=(90, 90), af=top_arm, l=(t+180, t+180), ft=t+180)
    return fit(p, 'nwri', (0, -0.16), 'nank', -0.25, keys=['torso', 'neck', 'nth', 'nsh', 'fth', 'fsh', 'nft', 'fft'])
ex('side-bridge', [side_plank(0, (40, 20)), side_plank(4, (-92, -90))])
# ================= BANCO =================
bh = (-0.3, -2.0)
ex('barbell-bench-press-medium-grip', [B(bh, 0, neck=0, nf=(-2.0, -0.15), ff=(-2.15, -0.15), kb=1, ft=180, nh=(2.3, -4.55), fh=(2.25, -4.55), hd=-90),
    B(bh, 0, neck=0, nf=(-2.0, -0.15), ff=(-2.15, -0.15), kb=1, ft=180, nh=(2.05, -2.95), fh=(2.0, -2.95), eb=-1, hd=-90)],
    {'back': [bench(-1.0, 2.9, -1.5)], 'front': [barbell(0.85)]})
ih = (-0.4, -2.05); it = -35
def incline_bench(cr, J):
    line(cr, (-1.1, -1.75), (0.4, -1.75), 0.38, PROP); line(cr, (0.0, -1.85), sho(ih, it) + d2v(it)*0.6 + (0.35, 0.3), 0.38, PROP)
    line(cr, (-0.8, -1.6), (-0.8, 0), 0.2, PROP2); line(cr, (0.9, -2.2), (0.9, 0), 0.2, PROP2)
S_ = sho(ih, it)
ex('barbell-incline-bench-press-medium-grip', [B(ih, it, nf=(-2.05, -0.15), ff=(-2.2, -0.15), kb=1, ft=180, nh=S_+(0.25, -2.55), fh=S_+(0.2, -2.55), hd=-90),
    B(ih, it, nf=(-2.05, -0.15), ff=(-2.2, -0.15), kb=1, ft=180, nh=S_+(0.55, -0.85), fh=S_+(0.5, -0.85), eb=-1, hd=-90)],
    {'back': [incline_bench], 'front': [barbell(0.85)]})
rwh = (-0.95, -3.7)
_row = dict(neck=-2, nf=(-1.5, -0.15), ff=(-2.6, -1.85), kbf=-1, fft=180, fh=(2.0, -1.8))
ex('one-arm-dumbbell-row', [B(rwh, 2, nh=(1.75, -1.25), **_row), B(rwh, 2, nh=(0.55, -3.45), **_row)],
    {'back': [bench(-2.3, 2.6, -1.55)], 'front': [dumbbell('n', 0.38)]})
bdh = lambda y: (0.45, y)
ex('bench-dips', [B(bdh(-2.6), -95, nh=(-0.35, -1.7), fh=(-0.4, -1.7), eb=1, nf=(3.6, -0.15), ff=(3.5, -0.15), kb=-1, ft=-60),
    B(bdh(-1.35), -95, nh=(-0.35, -1.7), fh=(-0.4, -1.7), eb=1, nf=(3.6, -0.15), ff=(3.5, -0.15), kb=-1, ft=-60)],
    {'back': [bench(-1.9, -0.2, -1.55)]})
# ================= BARRA =================
BY = -9.6
def hang(bx=0, **kw):
    p = P(a=(-90, -90), hd=-90, **kw); return A(p, 'nhnd', (bx, BY+0.1))
def A(p, j, pos): return (p, at(p, j, pos))
ex('pullups', [hang(l=(95, 105), ft=20), B((-0.25, BY+0.95+2.55), -95, nh=(0, BY+0.25), fh=(-0.05, BY+0.25), eb=-1, hd=-90, l=(98, 115), ft=25)], {'back': [pullbar(0, BY)]}, ground=True)
ex('hanging-leg-raise', [hang(l=(92, 92), ft=0), hang(l=(-2, -2), ft=-90)], {'back': [pullbar(0, BY)]})
mu_top = P(a=(96, 96), hd=90, torso=-88, l=(92, 96), ft=20)
ex('muscle-up', [hang(l=(95, 105), ft=20), B((0.05, BY+0.15), -90, nh=(0.3, BY-0.05), fh=(0.25, BY-0.05), eb=1, hd=90, l=(96, 102), ft=25)], {'back': [pullbar(0.3, BY)]})
ir = (0, -5.0)
ARMK = PK + ['nua', 'nfa', 'fua', 'ffa', 'nhd', 'fhd']
ex('inverted-row', [fit(P(a=(258, 258), hd=258, torso=168, neck=168, l=(-12, -12), ft=-102), 'nhnd', ir, 'nank', -0.2, keys=ARMK, lo=-40, hi=40),
    fit(P(a=(12, -96), hd=-96, torso=168, neck=168, l=(-12, -12), ft=-102), 'nhnd', ir, 'nank', -0.2, keys=ARMK, lo=-40, hi=40)],
    {'back': [pullbar(0, -5.0, post=-1.4)]})
# corrige la dirección: en remo invertido la cabeza va hacia la barra
DY = -4.2
ex('dips-triceps-version', [A(P(torso=-84, neck=-82, a=(92, 90), hd=90, l=(100, 200), ft=105), 'nhnd', (0.2, DY)),
    A(P(torso=-62, neck=-65, an=(168, 88), af=(172, 92), hd=90, l=(112, 212), ft=118), 'nhnd', (0.2, DY))],
    {'back': [parallels(-1.6, 1.8, DY)]})
# ================= INVERTIDOS =================
ex('handstand-push-ups', [B((0, -6.65), 90, neck=90, nh=(0.15, -0.16), fh=(0.1, -0.16), eb=1, l=(-90, -90), ft=-90, hd=0),
    B((0, -5.45), 90, neck=95, nh=(0.95, -0.16), fh=(0.9, -0.16), eb=-1, l=(-90, -90), ft=-90, hd=0)], {'back': [wall(-0.95)]})
# ================= MÁQUINAS =================
def pulldown_machine(cr, J):
    rect(cr, -1.6, -10.0, -1.15, 0.0, PROP, 0.05); line(cr, (-1.4, -9.8), (0.6, -9.8), 0.2, PROP)
    g = (J['nwri']+J['nhnd'])/2; line(cr, (0.6, -9.8), g, 0.06, PROP2); disc(cr, g, 0.17, PROP2, hub=False)
    rect(cr, -0.75, -1.95, 0.75, -1.6, PROP); line(cr, (0, -1.7), (0, 0), 0.2, PROP2)
    rect(cr, 1.6, -3.0, 2.2, -2.55, PROP, 0.15)
lph = (0, -2.35)
ex('wide-grip-lat-pulldown', [B(lph, -96, nf=(1.85, -0.15), ff=(1.75, -0.15), kb=-1, nh=(0.35, -7.45), fh=(0.3, -7.45), hd=-90),
    B(lph, -100, nf=(1.85, -0.15), ff=(1.75, -0.15), kb=-1, nh=(0.45, -5.2), fh=(0.4, -5.2), eb=1, hd=-90)], {'back': [pulldown_machine]})
lpr = (0, -1.65)
def legpress(cr, J):
    line(cr, (-0.6, -1.55), (1.1, -1.55), 0.38, PROP); line(cr, (-0.3, -1.6), (-1.7, -3.6), 0.4, PROP)
    line(cr, (0.2, -1.4), (0.2, 0), 0.2, PROP2)
    t = J['ntoe']; a = J['nank']; d = t - a; n = d/np.linalg.norm(d)
    c = (a + t)/2 + np.array([n[1], -n[0]])*-0.25
    line(cr, c - n*1.1, c + n*1.1, 0.32, PROP2)
ex('leg-press', [B(lpr, -125, neck=-112, nf=(1.6, -2.85), ff=(1.5, -2.8), kb=-1, ft=-30, a=(60, 30)),
    B(lpr, -125, neck=-112, nf=(3.35, -3.15), ff=(3.25, -3.1), kb=-1, ft=-60, a=(60, 30))], {'back': [legpress]})
# ================= CUERDA, JACKS, BURPEES (de frente) =================
def rope(top):
    def f(cr, J):
        a, b = J['nhnd'], J['fhnd']; mid = (a+b)/2
        y = -9.0 if top else 0.3
        cr.set_source_rgb(*PROP2); cr.set_line_width(0.09); cr.move_to(*a)
        cr.curve_to(a[0]+0.9, y, b[0]-0.9, y, b[0], b[1]); cr.stroke()
    return f
fs = dict(front=True, nf=(0.42, -0.15), ff=(-0.42, -0.15))
ex('rope-jumping', [B((0, HY), -90, **fs, an=(78, 25), af=(102, 155)), B((0, HY-0.55), -90, front=True, nf=(0.42, -0.75), ff=(-0.42, -0.75), ft=50, an=(82, 20), af=(98, 160))],
    [{'back': [rope(True)]}, {'back': [rope(False)]}])
ex('jumping-jacks', [B((0, HY), -90, front=True, nf=(0.45, -0.15), ff=(-0.45, -0.15), an=(80, 86), af=(100, 94)),
    B((0, HY-0.1), -90, front=True, nf=(1.5, -0.15), ff=(-1.5, -0.15), an=(-55, -70), af=(235, 250))])
ex('burpees', [stand(a=(-100, -95), hd=-90), plank(dict(a=(90, 90)))])
# ================= CALISTENIA =================
def parallettes(x0, x1, y=-1.0):
    def f(cr, J):
        for x in (x0, x1): line(cr, (x-0.45, y), (x+0.45, y), 0.2, PROP); line(cr, (x-0.35, y), (x-0.5, 0), 0.14, PROP2); line(cr, (x+0.35, y), (x+0.5, 0), 0.14, PROP2)
    return f
ls_y = -1.0
ex('l-sit', [A(P(torso=-90, neck=-85, a=(90, 90), hd=90, l=(-20, 110), ft=20), 'nhnd', (0, ls_y)),
    A(P(torso=-92, neck=-85, a=(90, 90), hd=90, l=(0, 0), ft=-80), 'nhnd', (0, ls_y))], {'back': [parallettes(0, 0)]})
ex('dragon-flag', [B((0.3, -3.9), 70, neck=40, nh=(2.4, -1.55), fh=(2.35, -1.55), eb=1, l=(-110, -110), ft=-110),
    B((0.3, -3.9), 70, neck=40, nh=(2.4, -1.55), fh=(2.35, -1.55), eb=1, l=(-110, -110), ft=-110)], {'back': [bench(-0.3, 4.2, -1.5)]})
# dragon flag: el cuerpo pivota sobre los hombros
def dflag(phi):
    s = np.array((1.2, -2.0)); hip = s + d2v(phi)*rig.L['torso']
    return B(hip, phi+180, neck=0, nh=(2.75, -1.6), fh=(2.7, -1.6), eb=-1, l=(phi, phi), ft=phi, hd=60)
ex('dragon-flag', [dflag(-96), dflag(-168)], {'back': [bench(-1.2, 3.0, -1.5)]})
def lever(face_up, tuck):
    t = 180 if face_up else 0
    if face_up:
        p = P(torso=0, neck=0, a=(-72, -72), hd=-80, l=((-40, 178) if tuck else (180, 180)), ft=-95 if tuck else -90)
    else:
        p = P(torso=0, neck=0, a=(-108, -108), hd=-100, l=((40, 182) if tuck else (180, 180)), ft=95 if tuck else 90)
    return A(p, 'nhnd', (0, BY+0.1))
ex('front-lever', [hang(l=(95, 100), ft=20), lever(True, True)], {'back': [pullbar(0, BY)]})
ex('back-lever', [hang(l=(95, 100), ft=20), lever(False, True)], {'back': [pullbar(0, BY)]})
ex('planche-lean', [plank(dict(a=(90, 90))), plank(dict(a=(62, 62)), tilt=-8, legs=(172, 174), hd=180)])
ex('pseudo-planche-push-up', [plank(dict(a=(60, 60)), tilt=-8, legs=(172, 174), hd=180), plank(dict(an=(170, 30), af=(172, 32)), tilt=-2, legs=(178, 179), hd=180)])
ex('hollow-hold', [floor_back(torso=0, neck=0, a=(0, 0), hd=0, l=(180, 180), ft=-90), floor_back(torso=-14, neck=-18, a=(-8, -8), hd=-8, l=(166, 166), ft=-104)])
def pike(down):
    if not down: p = P(torso=52, neck=60, a=(66, 66), hd=0, l=(128, 128), ft=40)
    else: p = P(torso=68, neck=80, an=(150, 40), af=(152, 42), hd=0, l=(118, 118), ft=30)
    return fit(p, 'nwri', (0, -0.16), 'nank', -0.25, keys=PK, lo=-40, hi=40)
ex('pike-push-up', [pike(False), pike(True)])
ex('handstand', [stand(a=(-92, -90), hd=-90), B((0, -6.65), 90, neck=90, nh=(0.15, -0.16), fh=(0.1, -0.16), l=(-90, -90), ft=-90, hd=0)])
# ================= VARIANTES (cada ejercicio con su dibujo) =================
ex('diamond-push-up', [plank(dict(a=(106, 104))), plank(dict(a=(176, 58)), tilt=-4, legs=(176, 177))])
# arqueras: vista desde arriba (cabeza arriba, manos abiertas en el suelo)
def topv(hip, nh, fh, ebn=1, ebf=-1):
    p, h = B(hip, -90, front=True, nh=nh, fh=fh, eb=ebn, ebf=ebf, ln=(88, 88), lf=(92, 92), ft=90)
    return (p, h)
def mat(cr, J): rect(cr, -4.4, -4.6, 4.4, 4.4, (0.86, 0.82, 0.76), 0.5)
ex('archer-push-up', [topv((0, 0), (3.3, -2.45), (-3.3, -2.45), 1, -1), topv((-0.8, 0.05), (3.3, -2.45), (-3.3, -2.45), 1, -1)], {'back': [mat]}, ground=False)
ex('chin-up', [hang(l=(95, 105), ft=20), B((0.05, BY+0.95+2.55), -86, nh=(0, BY+0.25), fh=(-0.05, BY+0.25), eb=1, hd=-90, l=(100, 118), ft=35)], {'back': [pullbar(0, BY)]})
ex('dead-hang', [hang(l=(93, 96), ft=15)] * 2, {'back': [pullbar(0, BY)]})
def chair(cr, J):
    line(cr, (-1.85, -1.6), (-1.85, -4.0), 0.2, PROP)
    rect(cr, -2.0, -1.85, -0.25, -1.55, PROP)
    line(cr, (-1.75, -1.6), (-1.75, 0), 0.16, PROP2); line(cr, (-0.45, -1.6), (-0.45, 0), 0.16, PROP2)
ex('chair-dips', [B(bdh(-2.6), -95, nh=(-0.35, -1.95), fh=(-0.4, -1.95), eb=1, nf=(2.4, -0.15), ff=(2.3, -0.15), kb=-1),
    B(bdh(-1.45), -95, nh=(-0.35, -1.95), fh=(-0.4, -1.95), eb=1, nf=(2.4, -0.15), ff=(2.3, -0.15), kb=-1)], {'back': [chair]})
def pole(cr, J): line(cr, (2.3, -7.2), (2.3, 0), 0.2, PROP); rect(cr, 1.9, -0.25, 2.7, 0, PROP2, 0.05)
_pa = stand(nh=(2.3, -5.2), hd=0, af=(10, 10))
_pb = B((-1.0, -1.55), -48, nf=FN, lf=(-6, -6), fft=-40, nh=(2.3, -3.2), hd=0, af=(-6, -2))
_pa[0].update(fth=30, fsh=40, fft=-40)
ex('pistol-squat-assisted', [_pa, _pb], {'mid': [pole]})
ex('muscle-up-negative', [E['muscle-up'][0][1], E['muscle-up'][0][0]], E['muscle-up'][1], oneway=True)
ex('dragon-flag-negative', list(E['dragon-flag'][0]), E['dragon-flag'][1], oneway=True)
ex('wall-handstand', [B((0.9, HY), -90, nf=(1.05, -0.15), ff=(0.85, -0.15), a=(-92, -90), hd=-90),
    B((0, -6.65), 90, neck=90, nh=(0.15, -0.16), fh=(0.1, -0.16), l=(-96, -96), ft=-90, hd=0)], {'back': [wall(-0.95)]})
