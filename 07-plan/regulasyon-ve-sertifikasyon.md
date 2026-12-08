# Regülasyon ve Sertifikasyon

> Kaynak: araştırma raporu (Kasım 2026). Standart metinleri bu çalışmada açılmadı; her madde bir uzmanla teyit edilmeli.

## 1. En kritik tarih: 20 Ocak 2027

AB Makine Yönetmeliği **(EU) 2023/1230**, 2006/42/AT direktifinin yerini alıyor, geçiş dönemi yok. Ürün bu tarihten sonra satılacağı için tasarım baştan yeni yönetmeliğe göre yapılır. Türkiye uyum mevzuatıyla benzer kuralları uyguladığından, **tek CE teknik dosyası** hedeflenir.

## 2. Yönetmeliğin tasarıma yansıması

| Gereksinim | Tasarımdaki karşılığı |
|---|---|
| Otonom mobil makinede gözetmen: izleme, durdurma, yeniden başlatma, güvenli konuma alma | Uygulama + kablosuz E-stop + güvenli yeniden başlatma akışı (`02-ana-tasiyici/05-guvenlik-sistemi.md`) |
| Tanımlı çalışma alanında güvenli hareket | Geofence (yazılım + güvenlik kontrolcüsü girişi), engel algılama |
| Kendini geliştiren yapay zekâ güvenlik fonksiyonunda = onaylanmış kuruluş | Güvenlik fonksiyonları deterministik ve sertifikalı bileşenlerle; yapay zekâ güvenlik dışı işlerde |
| Siber güvenlik, bağlantı kopması | Bağlantı kaybında güvenli durum, imzalı yazılım, silinemez kayıt |
| PTO milleri ve koruyucuları onaylanmış kuruluş doğrulaması | Modüller elektrikli; mekanik PTO yalnızca hazır sertifikalı mil ile |

## 3. Standartlar ve düzenlemeler

| Konu | Standart / düzenleme |
|---|---|
| Risk değerlendirmesi | ISO 12100 |
| Tarım makinesi genel güvenlik | ISO 4254-1 (+ ilgili bölümler: biçme ISO 4254-12 vb., ilaçlama ISO 4254-6) |
| Otonom tarım makinesi güvenliği | ISO 18497 |
| Kontrol sistemleri fonksiyonel güvenlik | ISO 25119 (AgPL), ISO 13849 |
| Makine elektrik donanımı | EN 60204-1 |
| Üç nokta askı / PTO | ISO 730, ISO 500 |
| ISOBUS | ISO 11783 |
| Yüksek güç elektrik arayüzü (ileride) | ISO 23316 serisi |
| Elektrik güvenliği, EMC | 2014/35/AB (48 V sistemde büyük ölçüde kapsam dışı; şarj cihazı kapsamda), 2014/30/AB |
| Telsiz | 2014/53/AB (RED) + siber güvenlik delegasyon kararı, EN 18031 serisi |
| Batarya | AB 2023/1542, UN 38.3, IEC 62619 |
| Yapay zekâ | AB Yapay Zekâ Yasası (güvenlik bileşeni olan yapay zekâ yüksek riskli) |
| İlaçlama | 2009/128/AT, ISO 16119 |
| Güvenlik işaretleri | ISO 11684 |

## 4. Türkiye'ye özgü

- Sürücüsüz araç kamu yolunda hareket edemez (Karayolları Trafik Kanunu): tarlalar arası römorkla taşınır.
- Tarım ve Orman Bakanlığı destekleri için Tarımsal Mekanizasyon Test Merkezi deney raporu gerekebilir.
- IPARD makine listesine girmek, çiftçinin hibe ile satın almasını kolaylaştırır.

## 5. Sertifikasyon yol haritası

1. Faz 1: Tasarım risk analizi (ISO 12100), güvenlik konsepti taslağı.
2. Faz 2: Onaylanmış kuruluş/danışman ile ön görüşme; hangi modüllerin onaylanmış kuruluş gerektirdiğinin netleşmesi.
3. Faz 3: P2 üzerinde ön testler (EMC ön tarama, durma mesafesi, engel algılama).
4. Faz 5: Teknik dosya, uygunluk beyanı, CE işareti; batarya pasaportu.
