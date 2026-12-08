# Malzeme Listesi (BOM) ve Maliyet Tahmini

> Tüm rakamlar USD, mühendislik tahminidir (Aralık 2026). Tedarikçi teklifleriyle güncellenecek. Satır satır liste: [bom.csv](bom.csv) (Excel'de açılabilir).

## 1. Özet

| | Prototip (1 adet) | Seri üretim (1.000 adet/yıl, adet başı) |
|---|---|---|
| **Ana taşıyıcı gövde** | **36.500-82.800** | **16.000-31.800** |
| Dalga 1 modülleri (kasa + biçme + çapa) | 5.600-11.550 | 2.600-4.900 |
| Dalga 2 modülleri (ekim + ilaçlama) | 5.900-13.100 | 2.900-6.100 |
| Tüm modüller | 11.500-24.650 | 5.500-11.000 |

Araştırma raporundaki tahmin (gövde 37-77 bin / 15-28 bin) ile uyumlu; üst sınırın biraz yüksek olmasının nedeni güvenlik lazer tarayıcısı ve üç ayrı MA-1 bağlantı noktasının ayrı kalem olarak yazılmasıdır.

**Hedef fiyatlama:** Gövde + 1 modül 35-50 bin USD; ek modüller 3-8 bin USD. Seri üretimde brüt kâr marjı hedefi %35-45.

## 2. Gövde: en pahalı kalemler

| Kalem | Prototip | Seri | Maliyet düşürme fırsatı |
|---|---|---|---|
| Tahrik motoru + redüktör (×4) | 6.000-10.000 | 2.000-3.500 | Forklift/elektrikli araç standart parçaları, toplu alım |
| Batarya (6 × 5,12 kWh) | 6.000-9.000 | 3.500-5.000 | LFP fiyatları düşüyor; P1 yalnızca 3 paket |
| LiDAR | 1.000-8.000 | 500-2.500 | Livox sınıfı ucuz LiDAR ile başlamak |
| Şasi | 4.000-7.000 | 1.500-2.500 | Lazer kesim + fikstür, yerli fason |
| MA-1 askı ve aktüatörler | 3.800-7.600 | 1.800-3.150 | Hidrolik yerine lineer aktüatör |

## 3. P1 prototip için gerçekçi bütçe

P1, öğrenme prototipidir: 3 batarya paketi, ucuz LiDAR, güvenlik tarayıcısı yok, hobi kumandası + sertifikalı kablosuz E-stop.

| Grup | USD |
|---|---|
| Gövde (P1 sadeleştirilmiş) | 25.000-40.000 |
| Kasa taşıma + biçme modülü | 3.500-6.800 |
| Test ekipmanı, aletler, yedek parça | 3.000-6.000 |
| **P1 toplam donanım** | **~31.500-52.800** |

## 4. Proje bütçesi (prototip aşaması, 12-18 ay)

Araştırma raporundan:

| Kalem | USD |
|---|---|
| Mühendislik ekibi (4-6 kişi) | 250.000-450.000 |
| 2-3 prototip araç | 80.000-200.000 |
| Modül prototipleri | 15.000-30.000 |
| Saha testleri, test alanı, sigorta | 20.000-40.000 |
| CE ön değerlendirme, test laboratuvarı, danışmanlık | 30.000-80.000 |
| Yazılım altyapısı | 10.000-30.000 |
| **Toplam** | **~400.000-700.000** |

## 5. Teklif alınacak kalemler (öncelik)

1. 48 V tahrik motoru + redüktör + sürücü seti (yerli ve Çin tedarikçileri)
2. 5 kWh LFP değiştirilebilir paket (sertifikalı, UN 38.3)
3. LiDAR (Livox, Hesai, Ouster)
4. Şasi fason üretim (Konya/Bursa)
5. Sertifikalı kablosuz acil stop ve güvenlik rölesi
