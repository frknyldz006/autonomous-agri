# Modül: Kasa / Hasat Taşıma Platformu (Dalga 1)

## Amaç

Hasat sırasında işçinin yanında giden, dolan kasaları tarla kenarındaki toplama noktasına kendi götüren ve boş kasayla geri dönen taşıyıcı. Burro ve Amiga'nın sahada en çok kullanıldığı iş budur; ilk satışı getirecek modül.

## Kullanım senaryosu

1. İşçi UWB etiketini takar; araç **takip et** modunda 2-5 m arkasından gelir.
2. Platform dolunca (tartıyla algılanır veya işçi etiket üzerindeki butona basar) araç **kaydedilmiş rota** ile toplama noktasına gider.
3. Toplama noktasında kasalar boşaltılır, araç işçinin yanına geri döner.
4. Görev sonunda uygulama: toplam taşınan kg, tur sayısı, işçi başına verim (izinle).

## Teknik özellikler

| Özellik | Değer |
|---|---|
| Bağlantı noktası | D (üst platform) |
| Güç sınıfı | G1 (yalnızca elektronik ve tartı, < 100 W) |
| Platform | 1.400 × 1.100 mm, kenarlıklar katlanabilir, 2 sıra × 3-4 standart kasa (60×40 cm) |
| Kapasite | 500 kg |
| Tartı | 4 yük hücresi (platform köşelerinde), ±1 kg |
| Ek | UWB takip etiketi (2 adet), etiket üzerinde "git / gel / dur" butonları |
| Opsiyon | Gölgelik (meyve sıcaktan korunur), soğutma kutusu (ileride) |

## Yapı

- Alüminyum profil çerçeve + ızgara zemin, 4 twist-lock ile gövdeye bağlanır.
- Modül kontrol kartı: tartı amplifikatörü (HX711 sınıfı, endüstriyel versiyonu) + CAN.
- UWB alıcı gövdede (gövde standardı), etiketler modülle birlikte gelir.

## Gövdeden beklentisi

- M1 takip et ve M2 kaydet/tekrarla modları.
- Yükle değişen kütleye göre hız ve fren sınırlarının ayarlanması (kütle bilgisi tartıdan `MODULE_STATE` ile gelir).

## Tahmini maliyet (prototip)

| Kalem | USD |
|---|---|
| Alüminyum çerçeve ve platform | 600-1.000 |
| Yük hücreleri + amplifikatör | 150-300 |
| Modül kontrol kartı | 100-200 |
| UWB etiket seti (2 adet) | 150-300 |
| Konnektör, kablo, kilitler | 150-250 |
| **Toplam** | **~1.150-2.050** |

## Test kriterleri

- 500 kg ile %15 eğimde kalkış ve durma.
- Takip modunda işçi ani durunca araç ≥ 1,5 m mesafede durur.
- 8 saatlik hasat gününde kesintisiz çalışma (pilot çiftlikte).
