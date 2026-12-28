import sys, os; sys.path.insert(0, '/tmp/ex')
import defs, anim, meta
from PIL import Image
R = '/home/claude/modo-campa-a/assets/ex'
for k in sys.argv[1].split(','):
    fr, props, kw = defs.E[k]; m, txt, tr = meta.M[k]
    if k in meta.SUP:
        for f in fr: f[0]['sup'] = True
    a, s0, s1, nt = anim.build(fr, props, kw, m, tr, size=400)
    s0.save(f'{R}/{k}_0.webp', 'WEBP', quality=88, method=6); s1.save(f'{R}/{k}_1.webp', 'WEBP', quality=88, method=6)
    a = [x.copy() for x in a]
    for x in a: x.thumbnail((320, 320))
    if nt == 0: a[0].save(f'{R}/{k}.webp', 'WEBP', quality=80, method=4); print(k, 'quieto'); continue
    a = a[0::2] + ([a[-1]] if (len(a)-1) % 2 else [])
    n2 = len(a) - 2; ow = kw.get('oneway')
    if ow: seq, dur = a, [650] + [190]*n2 + [900]
    else: seq, dur = a + a[-2:0:-1], [650] + [85]*n2 + [650] + [85]*n2
    seq[0].save(f'{R}/{k}.webp', 'WEBP', save_all=True, append_images=seq[1:], duration=dur, loop=0, allow_mixed=True, quality=70, method=4)
    print(k, len(seq))
