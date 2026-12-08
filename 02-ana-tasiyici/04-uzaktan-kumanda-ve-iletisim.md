# Uzaktan Kumanda, Telemetri ve İletişim

## 1. İletişim katmanları

| Kanal | Teknoloji | Menzil | Kullanım | Güvenlik açısından |
|---|---|---|---|---|
| El kumandası | 2,4 GHz endüstriyel telsiz kumanda (örn. HBC, Hetronic, Scanreco sınıfı) veya ELRS tabanlı prototip | 100-300 m | M0 sürüş, modül kaldır/indir | Kumandada **kablosuz acil stop** (PL d, sertifikalı) |
| Kablosuz acil stop (ayrı) | Sertifikalı kablosuz E-stop (örn. FORT, Pilz, Schmersal) | 300 m+ | Gözetmenin her an durdurması | **Güvenlik zincirine doğrudan bağlı** |
| Hücresel | 4G/LTE (ileride 5G) endüstriyel modem | Kapsama alanı | Telemetri, uzaktan izleme, görev gönderme, video | Güvenlik dışı |
| Yerel ağ | Wi-Fi (çiftlik/depo) | 50-100 m | Yazılım güncellemesi, büyük log aktarımı | Güvenlik dışı |
| UWB | Takip etiketi | 30 m | M1 takip et | Güvenlik dışı |
| RTK düzeltme | NTRIP (4G) veya LoRa/UHF radyo | 5-10 km | Konum düzeltmesi | Güvenlik dışı |

**İlke:** İnternet bağlantısı kopsa da araç güvende kalmalı. Hücresel bağlantı yalnızca izleme ve görev içindir; acil stop daima doğrudan radyo ile çalışır. Bağlantı kaybında davranış: görev ayarına göre "dur ve bekle" (varsayılan) veya "bu sırayı bitir, sonra dur".

## 2. Uzaktan izleme uygulaması

- **Mobil uygulama (Android öncelikli):** tarla çizimi, görev seçimi, modül seçimi, canlı konum, batarya, modül durumu, kamera görüntüsü, durdur/devam et.
- **Web panel:** filo görünümü, görev geçmişi, iş raporları (alan, süre, enerji), hata kayıtları.
- **Bildirimler:** engel nedeniyle durdu, batarya düşük, modül hatası, görev bitti.
- **Altyapı:** MQTT (araç ↔ bulut), WebRTC (canlı video), bulut tarafında basit bir backend (örn. Supabase/PostgreSQL + nesne depolama). Ayrıntı: `../05-yazilim/yazilim-mimarisi.md`.

## 3. Siber güvenlik (2023/1230 ve RED)

- Araç ↔ bulut: karşılıklı TLS, araç başına sertifika.
- Komutlar imzalı; "hareket et" komutları yalnızca yetkili kullanıcı + aktif gözetmen oturumu varken kabul edilir.
- Yazılım güncellemesi: imzalı paket, A/B bölüm, geri dönüş (rollback).
- Kayıt: tüm komutlar, kim verdi, ne zaman, güvenlik olayları silinemez günlükte (en az 1 sezon).
- RED 2014/53/AB delegasyon kararı kapsamında (Ağustos 2025'ten itibaren) siber güvenlik şartları; EN 18031 serisi kontrol edilecek.

## 4. Açık sorular

- Endüstriyel kumanda (pahalı, sertifikalı) vs hobi tipi kumanda + ayrı sertifikalı kablosuz E-stop (ucuz). P1 için ikincisi önerilir.
- Kırsal alanda 4G kapsaması: pilot çiftliklerde ölçülecek.
