# Test ve Doğrulama Planı

## 1. Test seviyeleri

| Seviye | Ne | Nerede | Ne zaman |
|---|---|---|---|
| Simülasyon | Navigasyon, kapsama, MA-CAN akışı, hata senaryoları | Gazebo | Faz 0'dan itibaren sürekli |
| Tezgâh (bench) | Motor sürücüleri, BMS, PDU, güvenlik zinciri, modül kartı | Atölye | Faz 1 |
| Kapalı alan | Durma mesafesi, tampon, E-stop, kablosuz E-stop menzili | Test pisti | Faz 1 |
| Tarla (kendi) | Çekiş, eğim, enerji tüketimi, modül performansı | Test tarlası | Faz 1-2 |
| Pilot çiftlik | Gerçek iş günü, kullanıcı deneyimi, güvenilirlik | 2-3 çiftlik | Faz 3 |
| Sertifikasyon | EMC, RED, elektrik güvenliği, ISO 18497 testleri | Akredite laboratuvar | Faz 3-5 |

## 2. Gövde kabul testleri

| Test | Kriter |
|---|---|
| Durma mesafesi (8 km/sa, kuru çim) | < 1,0 m |
| Kablosuz E-stop | Menzil ≥ 150 m; sinyal kaybında ≤ 0,5 s içinde durma |
| Watchdog | Ana bilgisayar komutu kesilince ≤ 200 ms durma başlangıcı |
| Eğim | %20 tırmanma 500 kg yükle; %15 yan eğimde stabil |
| RTK yol takibi | Düz sırada yanal hata ≤ ±3 cm (2σ) |
| RTK kaybı | Ağaç altında 30 m boyunca ≤ ±10 cm, sonra güvenli yavaşlama |
| Engel algılama | 1,8 m yetişkin, 1,0 m çocuk mankeni, oturan/çömelmiş kişi, köpek mankeni: tüm hızlarda dur (ISO 18497 test nesneleri referans) |
| Batarya | 25 kWh kullanılabilir; -5 °C / +45 °C çalışma |
| Su ve toz | Elektronik kutular IP67, yıkama testi |
| Dayanıklılık | 200 saat saha kullanımı, kritik arıza yok (P2) |

## 3. MA-1 uyumluluk testleri (her modül için)

- Takma/tanıma ≤ 10 s, yanlış bağlantı noktasında enerjilenmeme
- Güvenlik zinciri kesildiğinde modül hareketli parçalarının durması (≤ 100 ms başlangıç, bıçaklar ≤ 3 s tam durma)
- HEARTBEAT kesintisinde güvenli duruma geçiş
- Güç bütçesi aşımında port kesme
- Konnektör yük altında çekildiğinde ark oluşmaması (mate-last pin)
- CAN arıza izolasyonu (modül hattı kısa devre → diğer portlar çalışmaya devam eder)

## 4. Pilot çiftlik ölçümleri (kampanya için kritik)

- İşçilik saati: elle vs robotla (dekar başı)
- Enerji maliyeti (kWh/dekar, TL/dekar)
- Kesintisiz otonom çalışma süresi, müdahale sayısı / saat
- Çiftçi memnuniyeti, kullanım kolaylığı (kısa anket)
- Video ve fotoğraf (izinli)
