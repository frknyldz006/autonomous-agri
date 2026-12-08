# Şasi, Süspansiyon ve Tahrik

## 1. Gereksinimler

| Gereksinim | Değer | Gerekçe |
|---|---|---|
| Boş ağırlık | 900-1.200 kg | Çekiş için yeterli, toprak sıkışması düşük |
| Toplam ağırlık (yüklü) | ≤ 1.800 kg | 500 kg yük + modül |
| İz genişliği | 1,25-1,85 m ayarlanabilir (10 cm adımlı) | Sebze sıraları, çilek yastıkları, bağ arası |
| Yerden yükseklik | ≥ 45 cm (P1), portal seçeneği 70 cm (P2 değerlendirme) | Bitki üstünden geçme |
| Dingil mesafesi | 1,6-1,9 m | Göbek altı modül için alan |
| Toplam boy / en | ~2,6 m / iz + 30 cm | Römorkla taşınabilir |
| Eğim | %20 tırmanma, %15 yan eğimde çalışma | Bağ-bahçe arazileri |
| Hız | Çalışma 0-8 km/sa, transfer 12 km/sa | Otonom güvenlik + verim |
| Koruma sınıfı | Elektronik IP67, gövde yıkanabilir | Çamur, tozlu tarla, ilaç |

## 2. Şasi

- **Malzeme:** S355 kutu profil çelik, kaynaklı ana çerçeve; sıcak daldırma galvaniz veya elektrostatik boya.
- **Yapı:** Merkez "omurga" kutusu (batarya ve elektronik burada, ağırlık merkezi alçak) + iki yan kiriş. Yan kirişler teleskopik kollarla iz genişliğini değiştirir.
- **Bağlantı noktaları:** Arka ISO 730 Kat. 1 askı, göbek altı 4 nokta montaj, üst platformda 4 kilitlenebilir bağlantı (ayrıntı MA-1).
- **Üretim:** Lazer kesim + bükme + fikstürde kaynak; kalıp gerektirmez. Seri üretimde fikstür maliyeti düşük. Konya/Bursa'daki tarım makinesi atölyelerinde fason yapılabilir.
- **Tasarım doğrulama:** FEA (2,5 g dikey darbe, 1 g yanal), P1'de gerinim ölçer ile saha ölçümü.

## 3. Tahrik seçenekleri

| Seçenek | Artı | Eksi | Karar |
|---|---|---|---|
| A. Skid-steer (4 tekerlek, direksiyonsuz) | En basit, en ucuz, olduğu yerde döner | Dönüşte toprağı ve bitkiyi sıyırır, lastik aşınması | **P1 için seçildi** |
| B. 4 tekerlek bağımsız direksiyon (4WS) | Toprağa nazik, yengeç yürüyüşü, dar sıra sonu dönüşü | 4 ek aktüatör, karmaşık kontrol | **P2'de değerlendirilecek**, v1 adayı |
| C. Ackermann (öndeki 2 tekerlek döner) | Bilinen teknoloji | Geniş dönüş yarıçapı, sıra sonunda sorun | Elendi |
| D. Palet | Yüksek çekiş, düşük basınç | Ağır, pahalı, yolda zor | Elendi (ileride opsiyon) |

## 4. Tahrik boyutlandırması (P1)

Varsayımlar: toplam kütle 1.700 kg, yuvarlanma direnci (yumuşak toprak) 0,15, eğim %15, tekerlek yarıçapı 0,40 m.

- Yuvarlanma kuvveti: 1.700 × 9,81 × 0,15 ≈ 2,5 kN
- Eğim kuvveti: 1.700 × 9,81 × 0,15 ≈ 2,5 kN → toplam ≈ 5 kN
- 8 km/sa (2,2 m/s) için güç: 5 kN × 2,2 ≈ 11 kW → 4×5 kW sürekli güç yeterli, kısa süreli 2× aşırı yük payı var.
- Tekerlek başına tork: 5 kN × 0,40 m / 4 ≈ 500 Nm (kayma ve skid-steer dönüş için ×1,5 pay → 750 Nm tepe).
- Tekerlek devri: 12 km/sa'te ≈ 80 d/dk. Motor 3.000 d/dk → redüktör oranı ≈ 35-40:1 (planet dişli).

**Seçim:** 4 × 48 V, 5 kW sürekli / 10 kW tepe PMSM veya BLDC motor + 36:1 planet redüktör (forklift/elektrikli araç parçası), her biri ayrı motor sürücüsüyle (örn. Sevcon, Curtis, Kelly sınıfı, CAN arayüzlü). Alternatif: tekerlek içi (hub) motor; daha temiz ama daha pahalı ve çamura açık.

## 5. Süspansiyon ve tekerlekler

- P1: Süspansiyonsuz rijit çerçeve + arka dingilde salınım (pivot) kolu: dört tekerleğin de yere basmasını sağlar, basit.
- P2: Değerlendirme: her tekerlekte salıncak kol + elastomer yay.
- Lastik: 26×12-12 veya 7.50-16 tarım deseni; dar sıralar için 6.5-15 dar lastik opsiyonu. Lastik basıncı düşük tutulup toprak sıkışması azaltılır.

## 6. Fren ve park

- Normal frenleme: motorlarla rejeneratif.
- Park ve acil durum freni: her motor üzerinde **yay uygulamalı, elektrikle açılan fren** (güç kesilince fren kapanır, "fail-safe").
- Güvenlik zinciri tetiklenince: motor sürücülerinde STO (Safe Torque Off) + mekanik fren. Durma mesafesi hedefi: 8 km/sa'ten < 1,0 m.

## 7. Açık sorular

- Skid-steer'in çilek yastığı ve ıslak toprakta bitkiye zararı P1'de ölçülecek.
- İz genişliği ayarı elle mi (pim) yoksa elektrikli mi? P1: elle.
- Portal (yüksek) şasi, domates ve mısır gibi uzun bitkiler için ayrı bir gövde varyantı mı olmalı?
