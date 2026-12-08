# 08 – 3D Model (P1 konsept, v0.1)

Kaynak şartname: `02-ana-tasiyici/06-cad-ve-mekanik-paketleme.md` v0.1, `03-modul-arayuzu/MA-1-spesifikasyon.md`, `04-moduller/*`.
Model parametrik olarak **CadQuery (Python)** ile kuruldu; tüm ölçüler mm, koordinatlar şartnamedeki gibi
(X = ön tampondan geriye, Y = sola, Z = yerden yukarı).

## Klasörler

| Klasör | İçerik | Kullanım |
|---|---|---|
| `step/` | Renkli, parça adlı montajlar (STEP AP214) | Fusion 360 / SolidWorks / Onshape / FreeCAD'e aç, FEA, fason atölye |
| `stl/` | Tek gövde mesh | 3D baskı maketi, Gazebo basit çarpışma modeli |
| `glb/` | Renkli glTF | Blender / Unreal render, web görüntüleyici |
| `render/` | Önizleme görselleri (PNG) | Sunum, kampanya taslağı |
| `index.html` + `lib/` | Etkileşimli 3D görüntüleyici (three.js, internet gerektirmez) | Bir yerel sunucuyla aç: `python -m http.server` → http://localhost:8000 |
| `kaynak/` | `model.py` (parametrik model), `export.py`, `checks.py`, `checks.json` | Ölçüyü değiştirip yeniden üret |

Montajlar: `ana_tasiyici_iz1250`, `ana_tasiyici_iz1850`, `MOD01_kasa_tasima` (D), `MOD02_bicme_1500` (B), `MOD03_sira_arasi_capa` (R) ve hepsi bir arada `00_TOP_ASSY_tum_moduller`.

## Yeniden üretme

```bash
pip install cadquery
python kaynak/export.py      # STEP/STL/GLB -> /tmp/out (OUT değişkenini değiştirin)
python kaynak/checks.py      # çakışma kontrolleri
```
`model.py` başındaki `P` sözlüğü: iz genişliği, dingil mesafesi, lastik, kiriş kotları, platform ölçüleri. `carrier(track=1850)` iz varyantı, `mod_mower(stroke, cut)` biçme tablası konumu, `mod_cultivator(shift)` yan kaydırma.

## Modelden ölçülenler

| | Değer |
|---|---|
| Toplam boy | 2.600 mm (arka A-çerçeve dahil 2.635) |
| Toplam en | 1.556 mm (iz 1.250) / 2.156 mm (iz 1.850) |
| Yükseklik | 1.480 mm (LiDAR üstü), platform 1.050 mm |
| Dingil mesafesi / şasi altı | 1.750 / 480 mm |

## Çakışma kontrolleri (checks.json)

- MOD01 kasa (D) ve MOD03 çapa (R, ±100 mm yan kaydırma dahil): iki iz genişliğinde de çakışma yok.
- MOD02 biçme: 3–12 cm kesim yüksekliğinde çakışma yok.
- **Uyarı 1:** 260 mm yüksek tabla 30 cm taşıma yüksekliğine çıkamıyor. B rayları Z = 460 mm'de; 3 cm kesimden itibaren en fazla ~160 mm kalkıyor (tabla altı yerden ~170 mm). Seçenekler: B zarfını 480 → ~600 mm'ye çıkarmak (batarya/elektronik kotunu yükseltir), tabla yüksekliğini düşürmek (motorları tabla yanına almak) veya 30 cm hedefini ~17 cm'ye çekmek.
- **Uyarı 2:** Dikey yerleşimli 2 göbek altı kaldırma aktüatörü (gövde 140 mm + strok) tabla üstüyle çakışıyor; yatay aktüatör + dirsek/makas mekanizması gerekiyor.
- **Not:** 1.400 × 1.100 platforma 60×40 kasadan katman başına 2×2 = 4 adet sığıyor (kasa modülü dokümanındaki "2 sıra × 3-4" ancak 1.200 mm genişlikte mümkün).

## Basitleştirmeler

Motor, redüktör, fren, lastik, LiDAR, anten gibi satın alınacak parçalar ölçülü zarf (envelope) olarak çizildi; üreticinin STEP dosyası gelince yerlerine konmalı. İç kablolama, kaynak detayları, cıvatalar ve sac büküm açınımları (DXF) bu sürümde yok.
