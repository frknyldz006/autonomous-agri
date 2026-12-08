# Otonomi, Konumlama ve Algılama

## 1. Çalışma modları

| Mod | Açıklama | İlk sürüm |
|---|---|---|
| M0 Uzaktan kumanda | Operatör el kumandasıyla sürer (görüş mesafesi içinde) | P1 |
| M1 Takip et (follow-me) | Araç, işçinin taktığı UWB etiketini 2-5 m mesafeyle takip eder (kasa taşıma) | P1 |
| M2 Kaydet ve tekrarla | Bir kez sürülen rota kaydedilir, sonra otonom tekrarlanır | P1 |
| M3 Planlı kapsama | Tarla sınırı çizilir, sistem sıra/şerit rotasını otomatik üretir | P2 |
| M4 Sıra takibi | Kamera/LiDAR ile bitki sırasına göre ince ayar (çapa, ilaçlama) | P2 |
| M5 Filo | Bir operatör, birden fazla aracı uzaktan gözetir | v1 sonrası |

Tüm otonom modlarda bir **gözetmen** (uygulamadan veya kumandadan) aracı izleyebilir, durdurabilir ve yeniden başlatabilir. Bu AB 2023/1230'un otonom mobil makine şartıdır.

## 2. Konumlama

| Kaynak | Donanım | Doğruluk | Rol |
|---|---|---|---|
| RTK-GNSS (çift anten) | u-blox ZED-F9P × 2 veya Septentrio mosaic-H | ±2 cm konum, ±0,2° yön | Ana konum ve yön |
| RTK düzeltme | Kendi baz istasyonu (F9P) veya TUSAGA-Aktif / NTRIP | | Düzeltme verisi |
| IMU | Endüstriyel 6/9 eksen (örn. Bosch BMI088 / VectorNav) | | Kısa süreli dead-reckoning |
| Tekerlek odometrisi | Motor enkoderleri | Kaymaya açık | Ek ölçüm |
| LiDAR SLAM / görsel odometri | 3B LiDAR + kamera | ±5-10 cm | RTK zayıfken (ağaç altı, sera) |

Füzyon: ROS 2 `robot_localization` (EKF) ile GNSS + IMU + odometri; RTK kaybında LiDAR SLAM'e (örn. KISS-ICP, FAST-LIO2) geçiş. Konum belirsizliği eşik değeri aşarsa araç yavaşlar, sonra durur ve gözetmene bildirir.

## 3. Algılama (engel algılama)

| Sensör | Konum | Amaç | Güvenlik sınıfı |
|---|---|---|---|
| 3B LiDAR (örn. Ouster OS0/OS1, Livox Mid-360, Hesai XT) | Ön üst, 360° veya 2 adet | Engel algılama, SLAM | Güvenlik dışı (bilgi) |
| Güvenlik lazer tarayıcısı (opsiyon, P2) | Ön ve arka alçak | Sertifikalı koruma alanı (PL d) | **Güvenlik** |
| Temas tamponu (basınç hassas kenar) | Ön ve arka | Son çare durdurma | **Güvenlik** |
| RGB kameralar (2-4) | Ön, arka, yanlar | İnsan/hayvan tanıma, uzaktan görüntü, sıra takibi | Güvenlik dışı |
| Ultrasonik / radar | Köşeler | Yakın mesafe, toz ve sis | Güvenlik dışı / destek |

**Kural:** Yapay zekâ tabanlı insan tanıma aracı *yavaşlatabilir ve durdurabilir* ama güvenliği yalnızca ona bırakılmaz. Durdurma kararının son katmanı sertifikalı, deterministik donanımdır (tampon, güvenlik tarayıcısı, acil stop). Ayrıntı: `05-guvenlik-sistemi.md`.

Hız-alan ilişkisi (taslak): 8 km/sa'te 6 m önde koruma alanı, 3 km/sa'te 2,5 m. Alanda nesne → yavaşla; yakın alanda → dur.

## 4. Görev planlama

- **Tarla tanımı:** Uygulamada harita üzerinde sınır çizme veya RTK ile sınırı yürüyerek kaydetme. Yasak bölgeler (ağaç, kuyu, bina) eklenir.
- **Kapsama rotası:** Fields2Cover (açık kaynak) ile sıra/şerit rotası, iş genişliği ve dönüş yarıçapı modülden alınır.
- **Sıra sonu dönüşü:** Skid-steer için yerinde dönüş veya "ampul" dönüş; 4WS'de yengeç kaydırma.
- **Modül olayları:** Rota üzerinde "modülü kaldır/indir", "ekimi başlat/durdur" gibi noktalar görevle birlikte modüle iletilir.
- **Geofence:** Tanımlı çalışma alanı dışına çıkış yazılımla engellenir ve güvenlik kontrolcüsüne bağımsız bir GNSS geofence sinyali gider (2023/1230 "tanımlı çalışma alanı").

## 5. Hesaplama

- Ana bilgisayar: NVIDIA Jetson Orin NX 16 GB (P1), AGX Orin (görüntü yoğun modüller için).
- Araç kontrol MCU: STM32 (micro-ROS), motor sürücüleri CAN ile, 100 Hz kontrol döngüsü.
- Ana bilgisayar donar veya iletişim kesilirse MCU, 200 ms "watchdog" sonunda aracı durdurur.

## 6. Açık sorular

- Hangi LiDAR? Fiyat/performans karşılaştırması (Livox Mid-360 ~1.000 USD vs Ouster OS1 ~8.000 USD).
- TUSAGA-Aktif aboneliği mi, kendi baz istasyonu mu? (Uzak tarlalarda 4G kapsaması zayıf olabilir.)
- Güvenlik lazer tarayıcısının tarla ortamında (yüksek ot, toz) yanlış alarm oranı.
