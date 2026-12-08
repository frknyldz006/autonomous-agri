import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)  # 08-3d-model/
sys.path.insert(0, HERE)

import cadquery as cq
import model as m

for d in ('step', 'stl', 'glb'):
    os.makedirs(os.path.join(OUT, d), exist_ok=True)

sets = {
    'ana_tasiyici_iz1250': m.carrier(1250),
    'ana_tasiyici_iz1850': m.carrier(1850),
    'MOD01_kasa_tasima': m.mod_crate_deck(),
    'MOD02_bicme_1500': m.mod_mower(0, 60),
    'MOD03_sira_arasi_capa': m.mod_cultivator(0),
}

for name, parts in sets.items():
    a = m.to_assy(name, parts)
    a.save(os.path.join(OUT, 'step', f'{name}.step'))
    a.save(os.path.join(OUT, 'glb', f'{name}.glb'), tolerance=1.0, angularTolerance=0.35)
    comp = cq.Compound.makeCompound([s.val() for s, _ in parts.values()])
    cq.exporters.export(
        cq.Workplane().add(comp),
        os.path.join(OUT, 'stl', f'{name}.stl'),
        tolerance=1.0,
        angularTolerance=0.35,
    )
    print(f'Exported STEP/STL/GLB: {name}', flush=True)

full = cq.Assembly(name='00_TOP_ASSY_VERDA_P1')
for name in ('ana_tasiyici_iz1250', 'MOD01_kasa_tasima', 'MOD02_bicme_1500', 'MOD03_sira_arasi_capa'):
    full.add(m.to_assy(name, sets[name]), name=name)
full.save(os.path.join(OUT, 'step', '00_TOP_ASSY_tum_moduller.step'))
full.save(os.path.join(OUT, 'glb', '00_TOP_ASSY_tum_moduller.glb'), tolerance=1.0, angularTolerance=0.35)
print('ALL CAD EXPORTS DONE!', flush=True)
