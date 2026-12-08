# Proje Özeti

## Problem

Küçük ve orta ölçekli tarımda (sebze, çilek, fidancılık, bağ-bahçe, organik üretim) en çok zaman alan işler tekrarlıdır: sıra arası çapa, biçme, hasat kasası taşıma, ilaçlama. İşçi bulmak giderek zorlaşıyor ve pahalılaşıyor. Mevcut otonom araçlar ya çok pahalı (AgXeed, Naïo: 190-320 bin €) ya da tek işe odaklı (Burro: yalnızca taşıma).

## Çözüm

**Bir gövde, çok iş.** Elektrikli, otonom bir ana taşıyıcı ve üzerine takılan iş modülleri.

- **Ana taşıyıcı gövde:** şasi, 4 tekerlekten elektrikli tahrik, değiştirilebilir LFP batarya, RTK-GNSS + LiDAR + kamera ile konumlama ve engel algılama, uzaktan kumanda ve izleme, güvenlik sistemi, ROS 2 tabanlı yazılım.
- **Modüller:** yalnızca işi yapan mekanizma + küçük bir modül kontrol kartı. Gövdeden güç ve komut alır.
- **MA-1 Modül Arayüzü:** mekanik bağlantı (ISO 730 Kat. 1 üç nokta askı + üst platform + göbek altı bağlantı), 48 V elektrik gücü, CAN veri hattı, iki kanallı güvenlik zinciri. Açık doküman, üçüncü taraf üreticiler de modül yapabilir.

## Hedef müşteri (öncelik sırasıyla)

1. Sebze, çilek, fidancılık, bağ-bahçe işletmeleri
2. Organik üreticiler (kimyasalsız mekanik ot kontrolü)
3. Belediye, park-bahçe, tesis bakımı
4. Araştırma kurumları, ziraat fakülteleri (açık platform)

## İlk modül seti

| Dalga | Modül | Neden |
|---|---|---|
| 1 | Kasa / hasat taşıma platformu | En basit, her gün kullanılır, hemen değer üretir |
| 1 | Biçme | Belediye + bahçe pazarı, videoda net görünür |
| 1 | Sıra arası çapa | Organik üretimde en büyük işçilik kalemi |
| 2 | Hassas ekim | Mevsimlik ama yüksek değerli |
| 2 | İlaçlama | Regülasyonu ağır, bu yüzden ikinci dalga |
| Kapsam dışı | Biçerdöver / büyük hasat | Bu sınıf araç için gerçekçi değil (10-20 t, yüksek güç) |

## Temel hedef değerler (v1)

| Özellik | Hedef |
|---|---|
| Ağırlık (boş) | 900-1.200 kg |
| Taşıma kapasitesi | 500 kg platform / 600 kg arka askı |
| Tahrik | 4×5 kW elektrik motoru, 4 tekerlekten çekiş |
| Batarya | 48 V LFP, 20-30 kWh, modüler ve değiştirilebilir |
| Çalışma süresi | 6-10 saat (işe göre) |
| Hız | Çalışma 0-8 km/sa, transfer 12 km/sa |
| İz genişliği | 1,25-1,85 m ayarlanabilir |
| Konumlama | RTK-GNSS ±2 cm, RTK yokken LiDAR/görsel odometri |
| Kontrol modları | Uzaktan kumanda, takip et (follow-me), rota üzerinde otonom |
| Hedef satış fiyatı | 35-50 bin USD (gövde + 1 modül) |

## Temel kararlar (özet)

Ayrıntı: `07-plan/karar-kayitlari.md`.

1. **48 V sistem gerilimi** (v1): 75 V DC altında kalır, alçak gerilim direktifi ve elektrik güvenliği yükü azalır, hazır bileşen bol.
2. **Güvenlik fonksiyonları yapay zekâdan ayrı:** durma ve engel algılama sertifikalı, deterministik donanımla; yapay zekâ yalnızca bitki tanıma ve rota optimizasyonunda.
3. **Mevcut standartlara uyum:** ISO 730 üç nokta askı, ISOBUS (ISO 11783) yolu açık; kendi kapalı arayüzümüz değil.
4. **Modüller kendi motorlarıyla çalışır** (elektrikli tahrikli modül), mekanik PTO opsiyonel (P2).
5. **Kampanya Nisan 2028**, çalışan prototip ve pilot çiftlik verisiyle.

## Finansman özeti

TÜBİTAK BiGG + KOSGEB Ar-Ge ile başla → teknoparkta şirket → pilot çiftlikler → Stripe Atlas ile ABD şirketi → Kickstarter (hedef 150-250 bin USD) + Türkiye'de SPK lisanslı paya dayalı kitle fonlama. Ayrıntı: `07-plan/finansman.md`.
