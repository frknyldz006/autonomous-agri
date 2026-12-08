# Modül: Biçme (Dalga 1)

## Amaç

Meyve bahçesi sıra araları, bağ, park-bahçe ve belediye alanlarında otonom çim/ot biçme. Belediye ve tesis bakımı pazarına girişi sağlar; kampanya videosunda en net görünen işlerden.

## Tasarım seçenekleri

| Seçenek | Artı | Eksi | Karar |
|---|---|---|---|
| Döner bıçaklı tabla (3 bıçak, elektrik motorlu) | Hafif, verimli, düzgün kesim | Taşa çarpınca savurma riski | **v1: park/bahçe** |
| Sap parçalayıcı (flail/mulçer) | Yüksek ot ve dal, savurma az | Daha fazla güç (6-10 kW), ağır | **v2: meyve bahçesi/bağ** |
| Robot tipi küçük bıçaklar | Çok güvenli | Kısa ot için, yavaş | Elendi |

## Teknik özellikler (döner tabla, v1)

| Özellik | Değer |
|---|---|
| Bağlantı noktası | B (göbek altı) |
| Güç sınıfı | G2 |
| Kesim genişliği | 1.500 mm (iz genişliğine göre 1.200 / 1.800 varyantları) |
| Bıçak motorları | 3 × 48 V BLDC, 1,5 kW, doğrudan tahrik, ~3.000 d/dk |
| Kesim yüksekliği | 3-12 cm, elektrikli ayar (gövde aktüatörü + modül tekerlekleri) |
| Toprak takibi | Tablanın önünde 2, arkasında 2 sarkaç tekerlek |
| Bıçak freni | Motor kısa devre freni + elektromekanik fren, güç kesilince ≤ 3 s'de tam durma |
| Koruma | Kapalı tabla, ön ve yan lastik perde, taş savurmaya karşı ISO 5395 ilkeleri |
| Sensör | Bıçak devir (motor sürücüsünden), tıkanma algılama (akım artışı) |

## Gövdeden beklentisi

- M3 planlı kapsama (şerit genişliği = kesim genişliği - %10 bindirme).
- Akım artışında (`MODULE_REQUEST`: yavaşla) hızın otomatik düşürülmesi.
- Engel algılama yüksek otun içinde: ot yüksekliği LiDAR'da yanlış engel üretebilir, bu yüzden algılama sınıflandırması (ot vs gerçek engel) gerekir (P2 iş paketi).

## Tahmini maliyet (prototip)

| Kalem | USD |
|---|---|
| Tabla (çelik sac, lazer kesim, bükme) | 600-1.200 |
| 3 × BLDC motor + sürücü | 900-1.800 |
| Bıçaklar, göbekler, rulmanlar | 200-400 |
| Frenler | 150-400 |
| Tekerlekler, yükseklik ayarı | 200-400 |
| Modül kontrol kartı + kablo + konnektör | 250-500 |
| **Toplam** | **~2.300-4.700** |

İlk prototip için hazır bir zero-turn çim biçme tablası satın alıp elektrik motorlarına çevirmek en hızlı yoldur (tasarım riski düşer).

## Test kriterleri

- 15 cm otu 5 km/sa'te 6 cm'e indirme; enerji tüketimi ölçümü (kWh/dekar).
- Güvenlik zinciri kesildiğinde bıçağın tam durma süresi ≤ 3 s.
- Taş savurma testi (koruyucu perde etkinliği).
