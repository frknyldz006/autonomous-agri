# Güvenlik Sistemi

> Bu belge tasarım niyetini anlatır. Nihai güvenlik konsepti, risk değerlendirmesi (ISO 12100) ve ISO 25119 / ISO 18497 analizleriyle, mümkünse bir onaylanmış kuruluşla erken görüşülerek kesinleştirilmelidir.

## 1. Temel ilke

**Güvenlik zinciri, yazılımdan ve yapay zekâdan bağımsızdır.** Ana bilgisayar ne yaparsa yapsın (donma, hatalı karar), aşağıdaki donanım katmanı aracı ve modülü durdurabilir.

## 2. Katmanlar

| Katman | Eleman | Tepki | Tip |
|---|---|---|---|
| 1 | Gövde üzerindeki acil stop butonları (4 köşe) | Kategori 0/1 durdurma | Donanım, kablolu |
| 2 | Kablosuz acil stop (gözetmen) | Durdurma; sinyal kaybında da durdurma | Sertifikalı telsiz |
| 3 | Temas tamponları (ön/arka) | Durdurma | Donanım |
| 4 | Güvenlik lazer tarayıcısı (P2+) | Hıza bağlı koruma alanı: yavaşla/dur | Sertifikalı sensör |
| 5 | Modül güvenlik zinciri (MA-1) | Modül zinciri keserse araç durur; araç keserse modül enerjisini keser | Donanım, 2 kanal |
| 6 | MCU watchdog | Ana bilgisayardan 200 ms komut gelmezse dur | Yazılım (MCU) |
| 7 | Yapay zekâ insan/hayvan tanıma, LiDAR engel algılama | Yavaşla, dur, gözetmene bildir | Yazılım (bilgi amaçlı, ek katman) |
| 8 | Geofence | Alan dışına çıkışta dur | Yazılım + güvenlik kontrolcüsüne bağımsız giriş |

## 3. Güvenlik kontrolcüsü

- P1: Sertifikalı güvenlik rölesi modülleri (örn. Pilz PNOZ, Phoenix PSR) + kablolu mantık.
- P2/v1: Programlanabilir küçük güvenlik kontrolcüsü (örn. Pilz PNOZmulti, Banner SC10, Schmersal PROTECT) ile hız izleme ve alan değiştirme.
- Çıktılar: motor sürücülerine **STO**, park frenlerine güç kesme, ana kontaktör, her MA-1 port kontaktörü, modüle güvenlik zinciri sinyali.
- Hedef performans seviyesi: AgPL d / PL d (ISO 25119 / ISO 13849), risk analizine göre kesinleşecek.

## 4. Durdurma davranışı

1. Tetikleme → güvenlik kontrolcüsü 2 kanalı da açar.
2. Motor sürücüleri kontrollü durdurur (Kategori 1: rejeneratif fren, en fazla 1 s) sonra STO.
3. Yay uygulamalı park frenleri kapanır.
4. MA-1 port kontaktörleri açılır; modül kendi motorlarını ≤ 100 ms içinde durdurmak zorundadır (bıçaklar için mekanik fren gereksinimi: `04-moduller/biçme`).
5. Olay kaydedilir; yeniden başlatma yalnızca gözetmenin bilinçli onayıyla (reset + başlat).

## 5. Uyarı ve görünürlük

- Otonom modda yanıp sönen sarı tepe lambası, hareket öncesi sesli uyarı (2 s).
- Durumu gösteren LED şerit: yeşil (hazır), mavi (otonom), sarı (uyarı), kırmızı (durdu/hata).
- Gövde ve modüllerde ISO 11684 güvenlik etiketleri.

## 6. Uygulanacak standartlar (özet)

ISO 12100 (risk değerlendirmesi), ISO 4254-1 (tarım makinesi genel), ISO 18497 (yüksek otomasyonlu tarım makinesi güvenliği), ISO 25119 (kontrol sistemleri fonksiyonel güvenlik), ISO 13849, EN 60204-1 (makine elektrik donanımı), ISO 11684 (güvenlik işaretleri). Ayrıntı: `../07-plan/regulasyon-ve-sertifikasyon.md`.
