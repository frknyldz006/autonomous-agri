# Modül: İlaçlama / Sıvı Uygulama (Dalga 2)

## Amaç

Sebze, bağ ve meyve bahçelerinde bitki koruma ürünü ve sıvı gübre uygulaması. Otonom ilaçlama, operatörün kimyasala maruz kalmasını ortadan kaldırır (önemli satış argümanı). Kamera ile nokta (spot) uygulama, ilaç tüketimini ciddi oranda düşürebilir.

## Neden ikinci dalga?

İlaçlama ekipmanı ek düzenlemelere tabidir: AB 2009/128/AT (pestisitlerin sürdürülebilir kullanımı) ve ekipman muayenesi, ISO 16119 (püskürtücüler için çevresel gereksinimler), 2023/1230 içindeki pestisit uygulama makinesi gereksinimleri. Ayrıca sürüklenme (drift) ve dolum/temizlik güvenliği tasarım yükü getirir.

## Mimari: iki parçalı modül grubu

| Parça | Bağlantı noktası | İçerik |
|---|---|---|
| Tank ünitesi | D (üst platform) | 200-300 L polietilen tank, temiz su tankı (15 L, el yıkama, zorunlu), karıştırıcı, filtre, 48 V diyaframlı pompa, akış ve basınç sensörü |
| Bar / püskürtme ünitesi | R (arka askı) | 6-8 m bar (bahçe için dikey kule/fan), elektrikli katlama, 50 cm aralıklı memeler, bölüm vanaları veya meme başı PWM vanalar |

İki parça gövdeye ayrı ayrı tanıtılır ve bir "modül grubu" olarak yönetilir (MA-1 §1).

## Teknik özellikler

| Özellik | Değer |
|---|---|
| Güç sınıfı | Tank: G1, bar: G2 (katlama + fan varsa) |
| Pompa | 48 V, 20-40 L/dk, 2-10 bar |
| Oran kontrolü | Hıza bağlı, L/da hedefi, akış ölçer geri beslemesi |
| Bölüm kontrolü | 4-8 bölüm (v1), meme başı (v2) |
| Nokta uygulama (v2) | Kamera + yapay zekâ ile ot/bitki algılama, yalnızca hedefe püskürtme |
| Rüzgâr | Gövdede rüzgâr sensörü; eşik üstünde görev duraklar (sürüklenme önleme) |

## Tahmini maliyet (prototip)

| Kalem | USD |
|---|---|
| Tanklar, karıştırıcı, filtre | 400-900 |
| Pompa, vanalar, akış/basınç sensörü | 700-1.500 |
| Bar + katlama + memeler | 1.000-2.500 |
| Modül kontrol kartı + kablo + konnektör | 300-600 |
| Rüzgâr sensörü | 100-300 |
| **Toplam (spot hariç)** | **~2.500-5.800** |

## Test kriterleri

- Uygulama oranı hatası ≤ %5; meme debi varyasyonu ≤ %10.
- Sızdırmazlık ve damlama testi, temiz su tankı ve dolum güvenliği.
- Rüzgâr eşiğinde otomatik duraklama.
