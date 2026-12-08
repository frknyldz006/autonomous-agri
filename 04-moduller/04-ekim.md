# Modül: Hassas Ekim (Dalga 2)

## Amaç

Sebze (marul, soğan, havuç, ıspanak) ve mısır/ayçiçeği gibi sıra bitkileri için tek dane hassas ekim. Otonom aracın RTK konumu sayesinde ekim haritası kaydedilir; daha sonra çapa modülü bu haritayı kullanarak bitkinin yerini önceden bilir. Bu, platformun "modüller birbirini besliyor" avantajıdır.

## Çalışma prensibi

- Pnömatik (vakumlu) tek dane ekim üniteleri, **elektrikli tohum ölçme** (her sıra ayrı motor).
- Tohum aralığı ve sıra kapatma (bölüm kontrolü) yazılımla; hız ne olursa olsun aralık sabit (motor devri, araç hızına bağlı).
- Ekilen her tohumun/grubun konumu RTK ile kaydedilir → "ekim haritası".

## Teknik özellikler

| Özellik | Değer |
|---|---|
| Bağlantı noktası | R (arka askı) |
| Güç sınıfı | G2 |
| Sıra sayısı | 2-6 (sebze için 4-6 dar sıra, mısır için 2 sıra × 70 cm) |
| Vakum fanı | 48 V BLDC, 1-1,5 kW |
| Ölçme motorları | Sıra başına 48 V BLDC/step, 50-100 W |
| Sensörler | Tohum düşme sensörü (optik), hazne seviyesi, vakum basıncı |
| Hız | 3-6 km/sa |
| Bölüm kontrolü | Sıra bazında, sınırda ve yasak bölgede otomatik kapatma |

## Uygulama yolu

Prototipte sıfırdan ekim ünitesi tasarlamak yerine, **hazır pnömatik ekim ünitelerini** (yerli üreticilerden veya ikinci el) satın alıp mekanik tahriklerini elektrik motorlarıyla değiştirmek önerilir. Türkiye'de (Konya) pnömatik ekim makinesi üreticileri güçlü; ortak modül üreticisi adayı.

## Tahmini maliyet (prototip, 4 sıra)

| Kalem | USD |
|---|---|
| 4 pnömatik ekim ünitesi (hazır) | 1.500-3.500 |
| Toolbar ve çerçeve | 500-1.000 |
| Vakum fanı + ölçme motorları + sürücüler | 800-1.600 |
| Sensörler | 300-600 |
| Modül kontrol kartı + kablo + konnektör | 300-600 |
| **Toplam** | **~3.400-7.300** |

## Test kriterleri

- Tohum aralığı varyasyon katsayısı ≤ %10, atlama ve çiftleme ≤ %3 (ISO 7256-1 test yöntemi referans).
- Ekim haritası konum hatası ≤ 3 cm.
