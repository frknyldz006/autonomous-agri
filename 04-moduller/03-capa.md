# Modül: Sıra Arası Çapa / Mekanik Ot Kontrolü (Dalga 1)

## Amaç

Sebze, çilek ve fidanlıkta sıra arasındaki ve mümkünse sıra üzerindeki yabancı otları kimyasal kullanmadan temizlemek. Organik üretimde en büyük işçilik kalemi; Naïo'nun 200 bin €'luk robotlarla çözdüğü işi, modül olarak çok daha ucuza yapmak.

## Çalışma prensibi

1. Hazır mekanik çapa elemanları (kaz ayağı, yaylı parmak çapa, torsiyon çapa, rotary/yıldız çapa) bir alet çubuğuna (toolbar) takılır.
2. Toolbar, **yan kaydırma (side-shift)** aktüatörüne bağlıdır.
3. Modülün önündeki kamera bitki sırasını görür; yan kaydırma, çapa elemanlarını sıraya göre ±2 cm doğrulukla hizalar (RTK hatasını ve bitki dikim kaymasını telafi eder).
4. İkinci aşama (v2): Sıra üzerinde bitki ile otu ayırt eden görüntü işleme ve sıra içi parmak/bıçak elemanlarının aç-kapa yapması.

## Teknik özellikler

| Özellik | Değer |
|---|---|
| Bağlantı noktası | R (arka askı, yüzer modda) veya B (göbek altı, operatör görüşü daha iyi) |
| Güç sınıfı | G2 (port), tipik tüketim 0,3-1 kW |
| İş genişliği | 1,2-1,8 m, 2-4 sıra |
| Derinlik | 2-8 cm, ayar tekerlekleri ile |
| Yan kaydırma | 48 V elektrikli lineer aktüatör, ±10 cm, ≥ 10 cm/s |
| Sıra kamerası | Global shutter RGB, IP67, modül önünde; işlem gövdedeki Jetson'da veya modüldeki küçük işlemcide |
| Çapa elemanları | Hazır parça (Einböck, Schmotzer, Garford, yerli üreticiler) |

## Gövdeden beklentisi

- M4 sıra takibi: araç rotası RTK ile, ince hizalama modülle.
- İş hızı 2-5 km/sa; modül `MODULE_REQUEST` ile hız sınırı ister.
- Askıda yüzer mod ve sıra sonunda otomatik kaldırma.

## Tahmini maliyet (prototip)

| Kalem | USD |
|---|---|
| Toolbar + paralel bağlantılar (4 adet) | 800-1.500 |
| Çapa elemanları (hazır) | 400-1.200 |
| Yan kaydırma aktüatörü + kızaklar | 400-800 |
| Sıra kamerası | 300-800 |
| Modül kontrol kartı + kablo + konnektör | 250-500 |
| **Toplam** | **~2.150-4.800** |

## Test kriterleri

- Sıra arası ot temizleme oranı ≥ %90, bitki hasarı ≤ %2 (marul, soğan, çilek denemeleri).
- 3 km/sa'te yan kaydırma hizalama hatası ≤ ±2 cm.
- Pilot çiftlikte elle çapa ile işçilik saati karşılaştırması (kampanya için kritik veri).
