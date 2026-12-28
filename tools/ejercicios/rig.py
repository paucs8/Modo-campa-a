import json, math, cairocffi as cairo, numpy as np
# Muñeco de proporciones normales (unidades = altura de la cabeza), perfil mirando a la derecha.
L = dict(torso=2.55, neck=0.32, ua=1.42, fa=1.22, hand=0.32, th=1.95, sh=1.85, foot=0.72)
HEAD_R = 0.5
DARK, LIGHT = (0.13,0.30,0.33), (0.50,0.66,0.67)
PROP, PROP2 = (0.62,0.58,0.54), (0.42,0.40,0.38)
BG = (246,238,226)
def d2v(a): r = math.radians(a); return np.array([math.cos(r), math.sin(r)])
# Ángulos absolutos en grados: 0 = derecha, 90 = abajo, -90 = arriba.
def skeleton(P, hip=(0,0)):
    hip = np.array(hip, float); J = {'hip': hip}
    J['sho'] = hip + d2v(P['torso'])*L['torso']
    J['neck'] = J['sho'] + d2v(P.get('neck', P['torso']))*L['neck']
    J['head'] = J['neck'] + d2v(P.get('neck', P['torso']))*HEAD_R*0.95
    fr = P.get('front'); perp = d2v(P['torso']+90)
    for s in ('n','f'):
        sg = (1 if s == 'n' else -1)
        J[s+'S'] = J['sho'] + perp*0.82*sg if fr else J['sho']
        J[s+'H'] = hip + perp*0.42*sg if fr else hip
        J[s+'elb'] = J[s+'S'] + d2v(P[s+'ua'])*L['ua']
        J[s+'wri'] = J[s+'elb'] + d2v(P[s+'fa'])*L['fa']
        J[s+'hnd'] = J[s+'wri'] + d2v(P.get(s+'hd', P[s+'fa']))*L['hand']
        J[s+'kne'] = J[s+'H'] + d2v(P[s+'th'])*L['th']
        J[s+'ank'] = J[s+'kne'] + d2v(P[s+'sh'])*L['sh']
        J[s+'toe'] = J[s+'ank'] + d2v(P.get(s+'ft', P[s+'sh']-90))*L['foot']
    return J
def capsule(cr, a, b, ra, rb, col):
    a, b = np.array(a, float), np.array(b, float); v = b-a; d = np.linalg.norm(v)
    cr.set_source_rgb(*col)
    if d < 1e-6 or d <= abs(ra-rb):
        cr.arc(a[0], a[1], max(ra,rb), 0, 2*math.pi); cr.fill(); return
    ang = math.atan2(v[1], v[0]); t = math.acos((ra-rb)/d)
    cr.new_path()
    cr.arc(a[0], a[1], ra, ang+t, ang-t+2*math.pi)
    cr.arc(b[0], b[1], rb, ang-t, ang+t)
    cr.close_path(); cr.fill()
def limbs(cr, J, s, col, hidearm=False, hideleg=False, gap=0.0):
    if gap:
        g = tuple(c/255 for c in BG)
        _limbs(cr, J, s, g, gap)
    _limbs(cr, J, s, col, 0)
def _limbs(cr, J, s, col, e):
    if True:
        capsule(cr, J[s+'H'], J[s+'kne'], 0.40+e, 0.25+e, col)
        capsule(cr, J[s+'kne'], J[s+'ank'], 0.25+e, 0.15+e, col)
        capsule(cr, J[s+'ank'], J[s+'toe'], 0.16+e, 0.11+e, col)
    if True:
        capsule(cr, J[s+'S'], J[s+'elb'], 0.25+e, 0.18+e, col)
        capsule(cr, J[s+'elb'], J[s+'wri'], 0.18+e, 0.13+e, col)
        capsule(cr, J[s+'wri'], J[s+'hnd'], 0.15+e, 0.12+e, col)
def body(cr, J, P):
    hip, sho = J['hip'], J['sho']; mid = hip + (sho-hip)*0.55
    if P.get('front'):
        capsule(cr, J['nH'], J['fH'], 0.5, 0.5, DARK); capsule(cr, J['nS'], J['fS'], 0.34, 0.34, DARK)
        capsule(cr, hip, mid, 0.72, 0.62, DARK); capsule(cr, mid, sho, 0.62, 0.78, DARK)
    else:
        capsule(cr, hip, mid, 0.52, 0.47, DARK)
        capsule(cr, mid, sho, 0.47, 0.52, DARK)
    capsule(cr, sho, J['neck'], 0.25, 0.2, DARK)
    cr.set_source_rgb(*DARK); cr.arc(J['head'][0], J['head'][1], HEAD_R, 0, 2*math.pi); cr.fill()
def draw(cr, P, hip, props, front=False):
    J = skeleton(P, hip)
    for f in props.get('back', []): f(cr, J)
    if front:
        limbs(cr, J, 'f', DARK); limbs(cr, J, 'n', DARK)
        for f in props.get('mid', []): f(cr, J)
        body(cr, J, P)
    else:
        limbs(cr, J, 'f', LIGHT)
        for f in props.get('mid', []): f(cr, J)
        body(cr, J, P); limbs(cr, J, 'n', DARK)
    for f in props.get('front', []): f(cr, J)
    return J
