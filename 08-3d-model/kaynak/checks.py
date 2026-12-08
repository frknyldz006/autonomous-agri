import sys, json
sys.path.insert(0, '/tmp/work')
import model as m

def overlaps(a, b, tol=0.5):
    hits = []
    for ka, (sa, _) in a.items():
        ba = sa.val().BoundingBox()
        for kb, (sb, _) in b.items():
            bb = sb.val().BoundingBox()
            if ba.xmax < bb.xmin or bb.xmax < ba.xmin or ba.ymax < bb.ymin or bb.ymax < ba.ymin or ba.zmax < bb.zmin or bb.zmax < ba.zmin:
                continue
            v = sa.intersect(sb).val().Volume() if True else 0
            if v > tol and not (('Hanger' in ka and 'B_Pin' in kb) or ('Lift_Pad' in ka and 'Actuator' in kb)):
                hits.append((ka, kb, round(v)))
    return hits


res = {}
for T in (1250, 1850):
    base = m.carrier(T)
    bb = m.bbox(base)
    res[f"base_{T}_bbox"] = [round(x) for x in (bb.xmin, bb.xmax, bb.ymin, bb.ymax, bb.zmin, bb.zmax)]
    # biçme: kesim 30..120 mm, sonra kaldırma
    sweep = {}
    for cut in (30, 120):
        sweep[f"cut{cut}"] = overlaps(m.mod_mower(0, cut), base)
    maxs = None
    for s in range(0, 320, 20):
        h = overlaps(m.mod_mower(s, 30), base)
        if h:
            sweep["first_hit_stroke"] = s
            sweep["first_hit"] = h[:5]
            break
        maxs = s
    sweep["max_free_stroke"] = maxs
    res[f"mower_{T}"] = sweep
    res[f"crate_{T}"] = overlaps(m.mod_crate_deck(), base)
    res[f"cultivator_{T}"] = overlaps(m.mod_cultivator(0), base)
    res[f"cultivator_shift_{T}"] = [overlaps(m.mod_cultivator(-100), base), overlaps(m.mod_cultivator(100), base)]
print(json.dumps(res, indent=1, ensure_ascii=False))
json.dump(res, open('/tmp/work/checks.json', 'w'), indent=1, ensure_ascii=False)
