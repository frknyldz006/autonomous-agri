# Otonom Modüler Tarım Taşıyıcısı (autonomous-agri)

Elektrikli, uzaktan kumandalı ve otonom çalışan bir **ana taşıyıcı gövde** ile bu gövdeye takılıp çıkarılan **iş modüllerinden** (biçme, çapa, ekim, kasa taşıma, ilaçlama) oluşan tarım platformu.

Temel fikir: Pahalı ve karmaşık olan her şey (tahrik, batarya, konumlama, algılama, güvenlik, yazılım) **bir kez**, gövdede yapılır. Modüller yalnızca işi yapan mekanizmayı taşır ve gövdeye tek bir standart arayüzle (**MA-1 Modül Arayüzü**) bağlanır. Böylece her yeni iş, yeni bir araç değil, ucuz bir modül demektir.

> Son güncelleme: 6 Aralık 2026. Belgelerdeki maliyetler ve teknik değerler mühendislik tahminidir; tedarikçi teklifleri ve prototip testleriyle doğrulanmalıdır.

## Klasör yapısı

| Klasör / dosya | İçerik |
|---|---|
| `00-proje-ozeti.md` | Vizyon, problem, ürün, hedef kitle, temel kararlar |
| `01-arastirma/` | Kitle fonlama ve pazar araştırması (tam rapor) + kısa bulgu özeti |
| `02-ana-tasiyici/` | Ana gövde: sistem mimarisi, şasi, tahrik, batarya, otonomi, uzaktan kumanda, güvenlik |
| `03-modul-arayuzu/` | MA-1 standart arayüzü: mekanik, elektrik, veri ve güvenlik spesifikasyonu |
| `04-moduller/` | Her modül için tasarım dokümanı (kasa taşıma, biçme, çapa, ekim, ilaçlama) + yeni modül şablonu |
| `05-yazilim/` | Yazılım mimarisi (ROS 2), modül sürücüsü yapısı |
| `06-maliyet/` | Malzeme listesi (BOM) tahminleri, `bom.csv` |
| `07-plan/` | Yol haritası, test ve doğrulama planı, regülasyon, finansman, karar kayıtları, açık sorular |

## Nereden başlamalı?

1. `00-proje-ozeti.md`, projenin tek sayfalık özeti.
2. `02-ana-tasiyici/00-sistem-mimarisi.md`, gövde ve modül ayrımının mantığı.
3. `03-modul-arayuzu/MA-1-spesifikasyon.md`, en kritik belge: tüm modüller buna uyar.
4. `07-plan/yol-haritasi.md`, ne zaman ne yapılacak.

## Durum

- [x] Pazar ve kitle fonlama araştırması (Kasım 2026)
- [x] Mimari ve arayüz taslağı (bu doküman seti)
- [ ] Çiftçi görüşmeleri (5-10 kişi) ile gereksinim doğrulaması
- [ ] 1:4 ölçekli model ve simülasyon
- [ ] P1 prototip
