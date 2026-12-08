# Otonom Modüler Tarım Taşıyıcısı: Kitle Fonlama Araştırma Raporu

> Tarih: 23 Kasım 2026 · Kaynak: [Claude Doc](https://claude.ai/artifact/AeE8ZVevbxuVzGdy3WSjMu) · Bu dosya o raporun yerel kopyasıdır (yol haritası grafiği hariç; güncel plan için `07-plan/yol-haritasi.md`).

## Yönetici özeti

Fikir uygulanabilir ve pazarda gerçek bir boşluğa denk geliyor: küçük ve orta ölçekli çiftçiye yönelik, 35-50 bin USD fiyatlı, standart ekipman takabilen elektrikli otonom taşıyıcı neredeyse yok. Ancak kitle fonlaması tek başına yetmez ve Türkiye'den doğrudan Kickstarter kampanyası açılamıyor.
- **Rakipler:** Büyük otonom araçlar 190-320 bin € (AgXeed, Naïo Orio), küçük taşıyıcılar 23-25 bin USD (Amiga, Burro). Elektrikli traktör girişimi Monarch, 240 milyon USD'yi aşan yatırıma rağmen 2026'da Caterpillar'a satıldı.
- **Maliyet:** Prototip araç donanımı 37-77 bin USD; seri üretimde 15-28 bin USD. Prototip aşamasının toplam bütçesi ekip dahil 400-700 bin USD.
- **Kitle fonlama:** Kickstarter Türkiye'yi kabul etmiyor; Stripe Atlas ile ABD şirketi kurulmalı. Önerilen hedef 150-250 bin USD ve kampanyada tam araç yerine geliştirici kiti, sınırlı "kurucu çiftçi" aracı ve modül paketleri satılmalı.
- **Regülasyon:** AB Makine Yönetmeliği 2023/1230, 20 Ocak 2027'de uygulanmaya başlıyor. Otonom araçlar ve güvenlik fonksiyonunda yapay zekâ için yeni ve daha sıkı kurallar getiriyor.
- **Destekler:** BiGG (1,35 milyon TL, hisse karşılığı) ve KOSGEB Ar-Ge (%75 destek) ile başlanmalı; IPARD hibeleri çiftçinin aracı satın almasını kolaylaştırır.
- **Odak:** İlk yıl 3 modül (kasa taşıma, biçme, çapa). Biçerdöver bu sınıf bir araç için gerçekçi değil.
- **Zamanlama:** Kampanya, çalışan prototip ve pilot çiftlik verisiyle yaklaşık Nisan 2028'de açılmalı.

## Ürün tanımı ve pazar fırsatı

Ürün, tek başına iş yapmayan ama her işe ekipman taşıyan bir **elektrikli, otonom "alet taşıyıcı" (tool carrier)** platformudur. Biçme, ekim, ot toplama, çapalama, ilaçlama ve taşıma gibi işler, araca takılan modüllerle yapılır. Araç; elektrik motorlu tahrik, batarya, RTK-GPS konumlama, engel algılama ve uzaktan izleme/kontrol yazılımını taşır. Modül ise yalnızca işi yapan mekanizmayı taşır.

Pazardaki boşluk şudur: otonom araçların büyük çoğunluğu ya 150-320 bin € fiyatlı büyük tarla robotlarıdır (AgXeed, Naïo Orio) ya da tek işe odaklı küçük robotlardır. **Küçük ve orta ölçekli çiftçiye uygun fiyatlı, modüler, tamamen elektrikli bir taşıyıcı** hâlâ az sayıda oyuncunun (farm-ng Amiga gibi) uğraştığı bir alandır. Türkiye'de işletmelerin büyük kısmının küçük ve parçalı arazilerde çalışması, bu segmenti yerel pazar için daha da anlamlı kılar.

Hedef müşteri segmentleri, öncelik sırasıyla:

- Sebze, çilek, fidancılık ve bağ-bahçe işletmeleri (sıra arası iş, sık tekrar eden görevler)
- Organik üreticiler (kimyasalsız mekanik yabancı ot kontrolü)
- Belediye, park-bahçe ve tesis bakımı (biçme, taşıma)
- Araştırma kurumları ve ziraat fakülteleri (açık platform olarak)

Not: Kullanıcının mesajında geçen "biçerdöver" modülü bu sınıf bir araç için gerçekçi değildir. Hasat makinesi kendi başına 10-20 tonluk, yüksek güç isteyen bir makinedir. Platform için doğru hedef, küçük ölçekli hasat yardımcıları (hasat arabası, toplama platformu, kasa taşıma) olmalıdır.

## Mevcut rakipler ve benzer ürünler

Pazar ikiye bölünmüş durumda: 190-320 bin €'luk büyük tarla robotları ile 23-25 bin $'lık küçük taşıyıcılar. Aradaki 30-80 bin $ bandında, gerçek tarım modülü takabilen elektrikli bir taşıyıcı neredeyse yok. En dikkat çekici ders Monarch'tan geliyor: 240 milyon $'ı aşan yatırıma rağmen şirket 2026'da dağıldı ve teknolojisi Caterpillar'a satıldı.

| Ürün | Ülke | Tip / güç | Ekipman arayüzü | Fiyat | Durum |
|---|---|---|---|---|---|
| [farm-ng Amiga](https://robotshop.com/products/farm-ng-farm-ng-amiga-research-toolkit) | ABD | Elektrikli modüler taşıyıcı, ~450 kg yük, 8 saat | Modüler çerçeve, aksesuar portları | 23.278 $ (araştırma kiti) | 10 M$ Seri A (2024), 100+ araç sahada ( [kaynak](https://www.therobotreport.com/farm-ng-raises-10m-series-a-scale-amiga-robot-ai-small-midsize-farms/) ) |
| [Burro Gen 8.2](https://www.robotshop.com/products/burro-generation-82) | ABD | Elektrikli takip/taşıma robotu, 226 kg yük, 2×100 Ah LFP | Yok (taşıma kasası) | 24.500 $ (RTK baz + 2 yıl lisans dahil) | 750+ robot sahada; [Grande 44](https://www.therobotreport.com/burro-introduces-grande-44-with-proven-outdoor-autonomy-built-for-heavy-industry/) 44 hp, 2,7 t çekiş (2026) |
| [AgXeed AgBot 2.055W3](https://agtecher.com/product/agxeed-agbot-2-055w3) | Hollanda | 75 hp dizel-elektrik, tekerlekli | 3 nokta askı (2,5 t), elektrikli PTO, ISOBUS, AEF yüksek gerilim | 190.000 € | Claas ve Amazone yatırımcı |
| [AgXeed AgBot 5.115T2](https://www.farmersjournal.ie/machinery/news/first-agxeed-autonomous-tractor-arrives-in-ireland-804778) | Hollanda | 156 hp dizel-elektrik, paletli, 7,8 t | 3 nokta askı (8 t arka), elektrikli PTO, ISOBUS, hidrolik 85 l/dk | 320.000 € + KDV | 2024'te 80 teslim, 115 sipariş |
| [Naïo Orio](https://futurefarming.com/naio-orio) | Fransa | Elektrikli çapalama/mekanik ot kontrol robotu | Kendi ekipman çerçevesi | 200.000 € | Dar ve geniş versiyon |
| [Monarch MK-V](https://en.wikipedia.org/wiki/Monarch_Tractor) | ABD | Elektrikli, sürücülü/otonom traktör, değiştirilebilir batarya | Standart traktör ekipmanı | 100.000 $'a kadar | 2025'te 89 kişi çıkarıldı, Nisan 2026'da Caterpillar'a satıldı ( [kaynak](https://www.equipmentworld.com/business/mergers-acquisitions/article/15822489/monarch-tractor-bought-by-caterpillar) ) |

Rakiplerden çıkan üç ders:
- **Ekipman uyumluluğu satışı belirliyor.** AgXeed, çiftçinin mevcut ekipmanını takabilsin diye 3 nokta askı, PTO ve ISOBUS'u tam destekliyor.
- **Küçük segment "taşıma" ile para kazanıyor.** Burro ve Amiga'nın sahadaki sayısı, basit ama her gün kullanılan bir işin (hasat kasası taşıma) karlı olduğunu gösteriyor.
- **Donanım üretimi sermaye yakıyor.** Monarch, kontrat üreticisi (Foxconn) fabrikayı bırakınca üretimsiz kaldı. Üretim ortaklığı tek kaynağa bağlanmamalı.

Türkiye'de doğrudan benzer, seri satılan bir yerli ürün bu araştırmada bulunmadı. Bu, yerli üretim avantajı için fırsattır, ancak sahada ayrıca doğrulanmalıdır.

## Kitle fonlamadaki tarım robotu örnekleri

Tarım robotlarında kitle fonlama başarısı, hedef kitlenin çiftçi değil hobi bahçıvanları ve teknoloji merakları olduğu kampanyalarda geldi. Profesyonel tarım robotları ise ödül tabanlı değil, hisse tabanlı kitle fonlamasıyla para topladı ve bu da yatırımcıyı korumadı.

| Kampanya | Model | Hedef | Toplanan | Sonuç ve ders |
|---|---|---|---|---|
| [FarmBot Genesis](https://farm.bot/blogs/news/the-farmbot-launch-campaign-wrapup) (2016) | Kendi sitesinde ön sipariş | 100.000 $ (iç hedef ~300.000 $) | 813.235 $, ~300 ön sipariş, birim fiyat 2.900 $ | Başarılı. Açık kaynak, net demo videosu ve topluluk; platform komisyonu ödenmedi |
| [Small Robot Company](https://www.crowdfundinsider.com/?p=179161) (İngiltere) | Crowdcube hisse | 2.000.000 £ | 3.434.851 £, 1.974 yatırımcı; 3 kampanyada toplam 4,3 M£ | Şubat 2024'te tasfiyeye girdi; çok sayıda çiftçi yatırımcı zarar riskinde ( [kaynak](https://www.fwi.co.uk/business/small-robot-company-in-liquidation-with-farming-investors-at-risk) ) |
| [Acorn / Twisted Fields](https://opencollective.com/twisted-fields-research-collective) | Open Collective bağış | Yok | 5.404 $, 28 destekçi | Açık kaynak tarım robotu; bağış modeli donanım geliştirmeyi taşımıyor |

Çıkarımlar:
- **Ödül tabanlı kampanya, büyük aracın kendisini satmak için uygun değil.** 30-60 bin $'lık bir ürüne ön sipariş verecek bireysel destekçi sayısı az ve teslimat riski yüksek. Kampanya, küçük ölçekli bir sürüm, geliştirici kiti ve erken erişim kontenjanı satmalı.
- **FarmBot modeli tekrarlanabilir:** net fiyat, çalışan prototip videosu, açık topluluk ve gerçekçi teslim tarihi.
- **Small Robot Company dersi:** kitle fonlaması bir köprü finansmanıdır, ana yatırımcının yerini tutmaz. Bir kampanya ile kurumsal yatırımı birlikte planlayın.

## Maliyet tahmini

Bir prototip araç donanım olarak yaklaşık **37-77**** bin $**, 1.000 adet/yıl seri üretimde ise **15-2****8**** bin $** malzeme maliyetine iner. Bu da 35-50 bin $'lık bir satış fiyatını mümkün kılar. Prototip aşamasının toplam bütçesi, mühendislik emeğiyle birlikte **400-700 bin $** civarındadır.

Varsayılan araç: ~1,2-1,5 t, 4 tekerlekten tahrik, 4×5 kW tahrik motoru, 30 kWh LFP batarya, 500 kg yük, hafif 3 nokta askı (Kategori 0/1), 15 kW elektrikli PTO. Rakamlar mühendislik tahminidir ve tedarikçi teklifleriyle doğrulanmalıdır.

| Kalem | Prototip (1 adet, $) | Seri üretim (adet başı, $) | Not |
|---|---|---|---|
| Şasi, gövde, kaynak ve işleme | 4.000-7.000 | 1.500-2.500 | Çelik profil; seri üretimde kalıp/fikstür |
| Tahrik motorları + redüktör (4×5 kW) | 6.000-10.000 | 2.000-3.500 | PMSM veya tekerlek içi motor |
| Motor sürücüleri / invertörler | 2.000-4.000 | 800-1.500 | 48-96 V düşük gerilim güvenlik avantajı sağlar |
| Batarya 30 kWh LFP + BMS | 6.000-9.000 | 3.500-5.000 | Paket fiyatı ~120-300 $/kWh |
| Araç üstü şarj cihazı | 800-1.500 | 400-700 | 6,6-11 kW AC |
| Direksiyon, süspansiyon, lastikler | 2.000-4.000 | 1.000-1.800 | Skid-steer seçilirse daha ucuz |
| Elektro-hidrolik 3 nokta askı | 2.500-5.000 | 1.200-2.000 | Kategori 0/1 |
| Elektrikli PTO motoru + sürücü (15 kW) | 2.500-4.500 | 1.000-1.800 | Mekanik PTO mili çıkışı ile |
| RTK-GNSS (çift anten) | 1.000-5.000 | 400-1.200 | u-blox F9P tabanlı ucuz, Trimble/Septentrio pahalı |
| Algılama: 3B LiDAR, kameralar, tamponlar, ultrasonik | 5.000-12.000 | 1.500-4.000 | LiDAR fiyatları hızla düşüyor |
| Ana bilgisayar (NVIDIA Jetson Orin sınıfı) | 1.500-3.000 | 700-1.200 | Yapay zekâ görüş + navigasyon |
| Güvenlik: acil stop, güvenlik PLC, kablosuz acil stop | 1.500-3.000 | 600-1.000 | Sertifikalı bileşen şart |
| Telemetri (4G/LTE), uzaktan kumanda | 500-1.500 | 200-500 | Abonelik ayrı |
| Kablolama, IP67 kutular, konnektörler, ISOBUS ECU | 2.000-4.000 | 800-1.500 |  |
| **Araç donanım toplamı** | **~37.000-77.000** | **~15.000-28.000** |  |

Yazılım ve geliştirme maliyetleri (prototip aşaması, 12-18 ay):

| Kalem | Tahmin ($) | Not |
|---|---|---|
| Mühendislik ekibi (4-6 kişi: mekanik, güç elektroniği, gömülü, robotik yazılım) | 250.000-450.000 | Türkiye maaş seviyeleriyle |
| 2-3 prototip araç | 80.000-200.000 | Hatalı iterasyonlar dahil |
| Modül prototipleri (biçme 3-6 bin, ekim 4-8 bin, çapa 2-5 bin, ot toplama 5-10 bin) | 15.000-30.000 | Mümkün olduğunca hazır ekipman uyarlaması |
| Saha testleri, test alanı, sigorta | 20.000-40.000 |  |
| CE ön değerlendirme, test laboratuvarı, danışmanlık | 30.000-80.000 | Onaylanmış kuruluş gerekirse artar |
| Yazılım altyapısı (bulut, uygulama, harita) | 10.000-30.000 | ROS 2 açık kaynak tabanlı |

Yazılımda ROS 2, Nav2 ve açık kaynak RTK araçlarını kullanmak, ilk yılda lisans maliyetini sıfıra yakın tutar. Seri üretimde maliyeti en çok düşüren üç kalem batarya, LiDAR ve şasi işçiliğidir.

## Modül arayüzü standartları

Modül ekosistemi, kendi kapalı arayüzünüz yerine **mevcut tarım standartlarına uyarsa** büyür: çiftçi elindeki ekipmanı takabilir, üçüncü taraf üreticiler de modül yapabilir. Önerilen yapı, dört katmanlı bir "evrensel modül yuvası"dır.

| Katman | Standart | Ne sağlar | Platform için öneri |
|---|---|---|---|
| Mekanik bağlantı | ISO 730 (3 nokta askı), Kategori 0/1 | Standart traktör ekipmanını takma | Arkada Kat. 1 askı; önde opsiyonel hafif askı |
| Hızlı bağlama | ISO 11001 (hızlı bağlama çerçevesi) | Modülü tek kişiyle dakikalar içinde değiştirme | Otomatik kilitlenen çerçeve, modül tanıma pini |
| Mekanik güç | ISO 500 (PTO, 540/1000 d/dk) | Mevcut döner ekipmanları çalıştırma | 15 kW elektrikli PTO, 540 d/dk çıkış |
| Elektriksel güç | ISO 23316 / AEF yüksek güç arayüzü (700 V DC / 480 V AC) | Modülü doğrudan elektrik motoruyla sürme | İlk sürümde 48 V düşük gerilim modül portu; üst modelde ISO 23316 |
| Veri ve kontrol | ISO 11783 (ISOBUS): sanal terminal, görev kontrolü, TIM | Ekipmanın kendini tanıtması, oran kontrolü, otomasyon | ISOBUS uyumlu ECU; AEF sertifikasyonu hedefi |

Notlar:
- [ISO 23316](https://www.iso.org/standard/75225.html) serisi 2022-2023'te yayımlandı. Traktör ile ekipman arasındaki yüksek güç elektrik arayüzünü tanımlar ([AC modu](https://www.iso.org/standard/78807.html), [mekanik entegrasyon](https://www.iso.org/standard/78810.html)). AgXeed bu arayüzü ticari üründe kullanıyor.
- ISOBUS'ta TIM (Tractor Implement Management) fonksiyonu, ekipmanın aracı yönetmesine izin verir. Bu, "akıllı modül" fikrinin tam karşılığıdır: modül, hızı ve yönü kendi ihtiyacına göre isteyebilir.
- Bu iş modelinin anahtarı: **modül SDK'sı ve açık arayüz dokümanı**. Yerel ekipman üreticileri (Konya, Bursa, İzmir tarım makineleri kümeleri) bu platform için modül üretebilir.

## Kitle fonlama stratejisi

Önerilen yol: **ABD'de şirket (Stripe Atlas) ile Kickstarter'da 150-250 bin $ hedefli ödül kampanyası**, buna paralel olarak Türkiye'de SPK lisanslı bir platformda paya dayalı kitle fonlaması. Ödül kampanyası talebi ve topluluk ilgisini kanıtlar; hisse kampanyası ve hibeler asıl geliştirme bütçesini taşır.

### Türkiye'den kampanya açma kısıtları
- **Kickstarter Türkiye'yi desteklemiyor.** Uygun 25 ülke arasında Türkiye yok. Proje sahibinin o ülkede ikamet etmesi, o ülkeden kimlik, banka hesabı ve kartı olması gerekiyor ([Kickstarter](https://help.kickstarter.com/en-us/articles/16236650-who-can-use-kickstarter)).
- **Çözüm: Stripe Atlas ile ABD şirketi.** Kickstarter, uygun olmayan ülkelerden gelen proje sahiplerine Stripe Atlas'ı öneriyor: ABD'de şirket ve banka hesabı açılır, proje USD ile yürütülür. Kickstarter onay garantisi vermiyor ([Kickstarter](https://help.kickstarter.com/en-us/articles/16236380-i-m-looking-to-create-a-business-in-the-us-so-that-i-can-launch-a-project-how-do-i-do-this)).
- **Indiegogo:** Ekim 2025 öncesi Stripe ülke listesinde de Türkiye yoktu ve aynı Stripe Atlas çözümü öneriliyordu ([Indiegogo](https://help.indiegogo.com/article/601-stripe-list-of-supported-countries)). Platform 16 Ekim 2025'te yeni altyapıya geçti; güncel kurallar başvuru öncesi kontrol edilmeli.
- **Vergi ve döviz:** ABD şirketi ile Türkiye'deki faaliyet arasındaki transfer fiyatlandırması ve vergi yükümlülükleri için bir mali müşavir ile çalışılmalı.

### Platform karşılaştırması

| Platform | Model | Türkiye'den erişim | Uygunluk |
|---|---|---|---|
| Kickstarter | Ödül, hep ya da hiç | ABD/AB şirketi gerekir | En büyük donanım kitlesi; ana kampanya için önerilen |
| Indiegogo | Ödül, esnek veya sabit | ABD/AB şirketi gerekir | Kickstarter sonrası "InDemand" ön sipariş için |
| Kendi sitesi (FarmBot modeli) | Ön sipariş | Doğrudan | Topluluk oluştuktan sonra en düşük komisyon |
| SPK lisanslı paya dayalı platformlar (ör. Fonbulucu) | Hisse | Doğrudan, Türk A.Ş. | Geliştirme sermayesi; güncel lisans listesi SPK'dan teyit edilmeli |
| Crowdcube / Republic / Wefunder | Hisse | İngiltere/ABD şirketi gerekir | Uluslararası büyüme aşamasında |

### Hedef tutar ve ödül kademeleri

Kampanya, aracın tamamını değil, üretilebilir ve teslim edilebilir şeyleri satmalı. Hedef 150.000 $ (alt sınır), esnek hedef 250.000 $ ve üzeri.

| Kademe | Fiyat ($) | İçerik | Hedef adet |
|---|---|---|---|
| Destekçi | 25-50 | Adınız aracın üzerinde, tişört, dijital günlük | 1.000+ |
| Açık tasarım paketi | 99 | Modül arayüzü dokümanı, SDK erken erişim | 300 |
| Geliştirici kiti | 1.500-3.000 | 1:4 ölçekli taşıyıcı veya kontrol kutusu + RTK + yazılım | 50-80 |
| Modül üreticisi paketi | 5.000 | Arayüz kiti, mühendislik desteği, katalogda yer | 5-10 |
| Kurucu çiftçi (Founders Edition) | 29.000-35.000 | Tam araç + 1 modül, ilk 20 adet, sahada destek | 3-5 |
| Pilot çiftlik ortaklığı | 10.000 | 1 sezon kiralama + veri paylaşımı | 3-5 |

Komisyon bütçesi: Kickstarter %5 platform ücreti + yaklaşık %3-5 ödeme işlem ücreti. Ayrıca kampanya öncesi pazarlama için toplanan tutarın %10-20'si kadar bütçe ayırın.

### Kampanya öncesi hazırlık (en az 3-6 ay)

- Sahada çalışan prototip ve en az iki modülün gerçek tarlada videosu
- E-posta listesi: hedefin %30'unu ilk 48 saatte karşılayacak kadar, yaklaşık 3.000-5.000 kayıt
- Pilot çiftçi referansları ve maliyet/süre tasarrufu sayıları
- Gerçekçi teslim takvimi (geliştirici kiti 6-9 ay, tam araç 12-18 ay)
- Basın: tarım teknolojisi yayınları, YouTube çiftçi kanalları, maker toplulukları

## Regülasyon ve güvenlik

En kritik tarih **20 Ocak 2027**: AB Makine Yönetmeliği (EU) 2023/1230, 2006/42/AT Makine Direktifi'nin yerini alıyor ve geçiş dönemi yok ([CEMA](https://cema-agri.org/publication/news/1025-the-new-machinery-regulation-is-published-new-requirements-and-upcoming-steps)). Bu araç ilk satışını bu tarihten sonra yapacağı için, tasarım baştan yeni yönetmeliğe göre yapılmalı. Türkiye, AB uyum mevzuatı kapsamında Makine Yönetmeliği'ni benzer şekilde uyguladığı için AB ve Türkiye pazarı için tek CE dosyası hedeflenmeli.

Yeni yönetmeliğin otonom tarım aracına getirdikleri:
- **Otonom mobil makine:** Bir gözetmen (supervisor) aracı uzaktan izleyebilmeli, durdurabilmeli, otonom modda yeniden başlatabilmeli veya güvenli konuma alabilmeli. Araç, otomatik şarj alanı dahil tanımlı çalışma alanında güvenle hareket etmeli; bu fiziksel sınır veya engel algılamayla sağlanır ([CEMA](https://cema-agri.org/publication/news/1025-the-new-machinery-regulation-is-published-new-requirements-and-upcoming-steps)).
- **Makine öğrenmesi:** Kendi kendine gelişen (self-evolving) davranışı olan ve güvenlik fonksiyonu üstlenen sistemler, **onaylanmış kuruluş (notified body)** değerlendirmesi gerektiren yüksek riskli listeye girdi ([Baker McKenzie](https://www.bakermckenzie.com/en/insight/publications/resources/product-risk-radar-articles/machinery-regulation)). Pratik sonuç: güvenlik fonksiyonlarını (durma, engel algılama) sabit, deterministik ve sertifikalı bileşenlerle yapın; yapay zekâyı güvenlik dışı işlere (bitki tanıma, rota optimizasyonu) ayırın.
- **Siber güvenlik ve uzaktan kontrol:** Bağlantı koptuğunda araç tehlikeli duruma düşmemeli. Yazılım sürümleri ve müdahale kayıtları tutulmalı. Güvenlik yazılımının kararları loglanmalı.
- **PTO:** PTO milleri ve koruyucuları artık onaylanmış kuruluş doğrulaması istiyor. Hazır sertifikalı PTO mili satın almak bu yükü kaldırır.

Uygulanacak başlıca standartlar ve düzenlemeler:

| Konu | Standart / düzenleme | Kapsam |
|---|---|---|
| Otonom tarım makinesi güvenliği | ISO 18497 | Yüksek otomasyonlu tarım makinelerinde engel algılama ve güvenlik |
| Tarım makinesi genel güvenlik | ISO 4254-1 | Tüm tarım makineleri için genel gereksinimler |
| Kontrol sistemlerinin güvenliği | ISO 25119 | Tarım makinelerinde fonksiyonel güvenlik (AgPL seviyeleri) |
| Elektriksel güvenlik | 2014/35/AB (AT Alçak Gerilim) ve EMC 2014/30/AB | Batarya, şarj, elektromanyetik uyumluluk |
| Telsiz ve bağlantı | 2014/53/AB (RED) | 4G, uzaktan kumanda, RTK modemi |
| Batarya | AB Batarya Yönetmeliği 2023/1542, UN 38.3 | Batarya pasaportu, taşıma testi |
| Yapay zekâ | AB Yapay Zekâ Yasası | Güvenlik bileşeni olan yapay zekâ yüksek risk sayılır |

Türkiye'ye özgü konular: aracın kamu yolunda hareketi Karayolları Trafik Kanunu kapsamında sürücüsüz olarak mümkün değil, bu yüzden araç tarlalar arasında römork veya kontrollü taşınır. Tarım ve Orman Bakanlığı destek kapsamına girmek için tarım makinesi deney raporu (Tarımsal Mekanizasyon Test Merkezi) ayrıca gerekebilir; bu satış aşamasında doğrulanmalı.

## Türkiye'deki hibe ve teşvikler

Geliştirme tarafında en uygun başlangıç **TÜBİTAK BiGG** (hisse karşılığı 1,35 milyon TL) ve **KOSGEB Ar-Ge, Ür-Ge ve İnovasyon** (%75 destek) programlarıdır. TKDK/IPARD ise üreticiye değil, aracı satın alacak çiftçiye hibe verdiği için satış tarafında önemlidir. 2026 çağrılarının çoğunun son tarihi geçti; 2027 takvimleri izlenmeli.

| Program | Kurum | Destek | Oran / model | Bu proje için uygunluk |
|---|---|---|---|---|
| [BiGG Yatırım (1812)](https://tubitak.gov.tr/tr/duyuru/turkiyenin-ilk-yatirim-tabanli-girisimcilik-destek-programi-olan-bigg-yatirim-programinin-2026-2-cagrisi-acildi) | TÜBİTAK | 1.350.000 TL + devam yatırımı en fazla 1.350.000 TL | %3 hisse karşılığı (fon payı en fazla %5) | Yüksek. Çağrı alanları arasında makine imalatı, robotik/otomasyon ve akıllı tarım var. 2026-2 başvurusu 30 Eylül 2026'da kapandı. Önce Aşama 1 hızlandırma programına girilir |
| [Ar-Ge, Ür-Ge ve İnovasyon](https://webdosya.kosgeb.gov.tr/Content/Upload/Dosya/AR-GE%20UR-GE/2025/Ar-Ge_%C3%9Cr-Ge_ve_%C4%B0novasyon_Destek_Program%C4%B1_Uygulama_Esaslar%C4%B1.pdf) | KOSGEB | 1.100.000 TL (çağrıyla 6.000.000 TL'ye kadar) | %75, personel %100, yerli makine +%15 | Yüksek. Makine, donanım, yazılım, personel, test ve patent giderleri; proje süresi 8-24 ay |
| 1507 KOBİ Ar-Ge Başlangıç | TÜBİTAK | Hibe (tutar güncel çağrıdan teyit edilmeli) | Proje bütçesinin önemli kısmı | Yüksek. BiGG sonrası doğal adım; prototip ve test için |
| [Kapasite Geliştirme](https://uzmanpara.milliyet.com.tr/uzmanpara/kosgeb-destek-ust-limiti-30-milyon-tlye-yukseltildi-7600518) | KOSGEB | 20 milyon TL'ye kadar finansman | Kredi + faiz desteği + kefalet, hibe değil | Seri üretim aşamasında |
| [IPARD III](https://www.milliyet.com.tr/7555564) | TKDK | 2026 için toplam 241 milyon €; proje 5.000 €-3 M€ | %50-75 hibe | Müşteri tarafı: tarımsal işletmenin fiziki varlık yatırımları. Aracın IPARD makine listesine girmesi satışı kolaylaştırır |
| Teknopark / Ar-Ge merkezi teşvikleri | Sanayi ve Teknoloji Bakanlığı | Kurumlar vergisi istisnası, personel gelir vergisi ve SGK teşviki | Vergi teşviki | Yüksek. Şirketi bir teknoparkta kurmak ilk günden fayda sağlar |
| Kalkınma ajansları | Bölgesel | Çağrıya bağlı | Genelde %50 hibe | Orta. Bölgesel tarım-teknoloji çağrıları izlenmeli |

Önerilen sıra: teknoparkta şirket kurmak, BiGG Aşama 1 ve 2, ardından KOSGEB Ar-Ge veya TÜBİTAK 1507, kitle fonlama sonrasında da seri üretim için KOSGEB finansmanı. Bir uyarı: BiGG, kitle fonlaması yoluyla hissedar olmayı engel saymıyor, ancak önceden 1512/1812 desteği almış bir şirkette ortaklık engeldir. Paya dayalı kampanyayı BiGG sözleşmesindeki pay yapısıyla uyumlu planlayın.

## Farklılaşma ve geliştirilecek alanlar

En güçlü konum: **"tarımın Android'i"**. Yani standart arayüzlere uyan, açık modül SDK'sı olan ve 30-50 bin USD bandında satılan bir elektrikli taşıyıcı. Rakipler ya çok pahalı (AgXeed, Naïo), ya tek işe odaklı (Burro), ya da araştırma odaklı (Amiga).

Farklılaşma eksenleri:

- **Fiyat/performans:** Seri üretimde 15-28 bin USD malzeme maliyetiyle 35-50 bin USD fiyat, büyük otonom araçların beşte biri.
- **Modül ekosistemi:** ISO 730 askı + elektrikli PTO + ISOBUS ile çiftçinin mevcut ekipmanı, yanında açık SDK ile üçüncü taraf akıllı modüller.
- **Değiştirilebilir batarya:** İkinci batarya ile kesintisiz çalışma; Monarch'ın batarya değişimine benzer fikir, ancak küçük ve elle taşınabilir modüllerle. Caterpillar'ın Monarch'tan devraldığı batarya değişimi patentleri için serbest kullanım (FTO) analizi yapılmalı.
- **Filo çalışması:** Bir büyük araç yerine birlikte çalışan 2-3 küçük araç; toprak sıkışması daha az, arızada iş durmaz.
- **Hizmet olarak robot (RaaS):** Sezonluk kiralama veya hektar başı ücret; küçük çiftçinin yüksek ilk yatırım engelini kaldırır. Kooperatifler ve ziraat odaları üzerinden ortak kullanım.
- **Yerel üretim ve servis:** Türkiye'deki tarım makinesi kümelerinde üretim; yerli malı belgesi ile kamu alımları ve destek programlarında avantaj.

Geliştirilecek ürün ve teknoloji alanları:

| Alan | Neden önemli | Öncelik |
|---|---|---|
| Güvenilir engel algılama (insan, hayvan, çukur) | CE ve ISO 18497 için zorunlu, satışın ön koşulu | 1 |
| RTK kesildiğinde konumlama (LiDAR SLAM, görsel odometri) | Meyve bahçesi ve sera içinde GPS zayıftır | 1 |
| Modül otomatik tanıma ve kalibrasyon | "Tak-çalıştır" deneyimi | 2 |
| Görüntüyle bitki / yabani ot ayırt etme | Mekanik ve hassas ot kontrolü, ilaç tasarrufu | 2 |
| Görev planlama ve tarla haritası uygulaması (mobil) | Çiftçinin günlük kullanımı | 2 |
| Sahada güneş enerjili şarj istasyonu | Şebeke olmayan tarlalarda enerji bağımsızlığı | 3 |
| Veri hizmetleri: verim haritası, toprak ve bitki sağlığı | Abonelik geliri, araç satışı dışında gelir | 3 |
| Uzaktan operatör merkezi (birden fazla araç tek kişi) | İşçilik maliyetini asıl düşüren özellik | 3 |

İlk modül seti için öneri: (1) hasat/kasa taşıma platformu, (2) biçme tabla, (3) sıra arası çapa. Bu üçü teknik olarak en kolay, en sık kullanılan ve kampanya videosunda en net görünen işlerdir. Ekim ve ot toplama (balya) ikinci dalgaya, büyük hasat işleri ise kapsam dışına bırakılmalı.

## Riskler ve azaltma önlemleri

En büyük risk teknik değil, finansal: donanım girişimleri seri üretime geçerken sermaye bitiriyor. Monarch (240 milyon USD'nin üzerinde yatırım) ve Small Robot Company (13 milyon USD yatırım artı kitle fonlaması) bunun son örnekleri.

| Risk | Olasılık | Etki | Azaltma |
|---|---|---|---|
| Kampanya sonrası teslimat gecikmesi | Yüksek | Yüksek | Kampanyada yalnızca geliştirici kiti ve sınırlı sayıda tam araç satmak; tampon süre eklemek |
| Sermaye tükenmesi (seri üretim öncesi) | Yüksek | Çok yüksek | Kitle fonlama + hibe + yatırımcıyı birlikte planlamak; RaaS ile erken gelir |
| CE / güvenlik sertifikasının gecikmesi | Orta | Yüksek | Tasarımın ilk gününden 2023/1230 ve ISO 18497'ye göre yapılması; erken onaylanmış kuruluş görüşmesi |
| Kaza ve ürün sorumluluğu | Orta | Çok yüksek | Sertifikalı güvenlik bileşenleri, uzaktan izleme, ürün sorumluluk sigortası |
| "Her işi yapar" kapsamının büyümesi | Yüksek | Yüksek | İlk yıl 3 modül; biçerdöver gibi ağır işleri kapsam dışı tutmak |
| Tedarik zinciri (LiDAR, çip, hücre) ve kur riski | Orta | Orta | İki tedarikçi, döviz bazlı fiyatlama, kritik parça stoğu |
| Büyük oyuncuların pazara girmesi (Caterpillar, John Deere, CNH) | Orta | Orta | Küçük işletme nişinde ve yerel servis ağında kalmak; modül ekosistemi |
| Çiftçinin teknolojiyi benimsemesi | Orta | Yüksek | Pilot çiftlikler, kooperatif ortaklıkları, basit mobil arayüz, kiralama modeli |
| Kickstarter / Stripe Atlas hesap onayı | Düşük-orta | Orta | Erken başvuru; yedek olarak kendi sitesinde ön sipariş ve Türk platformları |
| Batarya güvenliği (yangın, taşıma) | Düşük | Yüksek | LFP kimya, sertifikalı BMS, UN 38.3 testi |

## Yol haritası

Kampanya, çalışan prototip ve pilot çiftlik verisi olmadan açılmamalı; bu yüzden yaklaşık 16 ay sonra, Nisan 2028'e konumlandı. Her kapı bir sonraki harcamaya geçmeden önceki karar noktasıdır. Hibe takvimleri bu tarihleri birkaç ay kaydırabilir.

Bu hafta yapılabilecek ilk adımlar:
- Teknopark ve BiGG uygulayıcı kuruluşlarının 2027 çağrı takvimini kontrol etmek
- 5-10 çiftçi ile görüşüp en çok zaman alan 3 işi doğrulamak
- Araç için temel gereksinim belgesini (yük, hız, batarya, askı kategorisi) yazmak
- Kampanya açılış sayfası ve e-posta listesi kurmak

## Kaynaklar ve notlar

Maliyet tabloları ve ödül kademeleri mühendislik tahminidir, tedarikçi teklifi değildir. Hibe tutarları 2025-2026 çağrı metinlerinden alındı; 2027 çağrılarında değişebilir. ISO 18497, ISO 25119, ISO 730, ISO 500 ve ISO 11783 bilgileri genel bilgiye dayanır, sayfaları bu araştırmada açılmadı.
- [Monarch Tractor, Caterpillar satın alması (Equipment World)](https://www.equipmentworld.com/business/mergers-acquisitions/article/15822489/monarch-tractor-bought-by-caterpillar)
- [Monarch Tractor (Wikipedia; sayfa doğrulama uyarısı taşıyor)](https://en.wikipedia.org/wiki/Monarch_Tractor)
- [farm-ng Amiga Research Toolkit (RobotShop)](https://robotshop.com/products/farm-ng-farm-ng-amiga-research-toolkit)
- [farm-ng Seri A (The Robot Report)](https://www.therobotreport.com/farm-ng-raises-10m-series-a-scale-amiga-robot-ai-small-midsize-farms/)
- [Burro Generation 8.2 (RobotShop)](https://www.robotshop.com/products/burro-generation-82)
- [Burro Grande 44 (The Robot Report)](https://www.therobotreport.com/burro-introduces-grande-44-with-proven-outdoor-autonomy-built-for-heavy-industry/)
- [AgXeed AgBot 5.115T2 (Farmers Journal)](https://www.farmersjournal.ie/machinery/news/first-agxeed-autonomous-tractor-arrives-in-ireland-804778)
- [AgXeed AgBot 2.055W3 (Agtecher)](https://agtecher.com/product/agxeed-agbot-2-055w3)
- [Naïo Orio (Future Farming)](https://futurefarming.com/naio-orio)
- [FarmBot kampanya sonucu](https://farm.bot/blogs/news/the-farmbot-launch-campaign-wrapup)
- [Small Robot Company Crowdcube (Crowdfund Insider)](https://www.crowdfundinsider.com/?p=179161)
- [Small Robot Company tasfiye (Farmers Weekly)](https://www.fwi.co.uk/business/small-robot-company-in-liquidation-with-farming-investors-at-risk)
- [Small Robot Company kapanış (The Robot Report)](https://www.therobotreport.com/agtech-startup-small-robot-company-shutting-down/)
- [Twisted Fields / Acorn (Open Collective)](https://opencollective.com/twisted-fields-research-collective)
- [Kickstarter: kimler kullanabilir](https://help.kickstarter.com/en-us/articles/16236650-who-can-use-kickstarter)
- [Kickstarter: ABD'de şirket kurma](https://help.kickstarter.com/en-us/articles/16236380-i-m-looking-to-create-a-business-in-the-us-so-that-i-can-launch-a-project-how-do-i-do-this)
- [Indiegogo Stripe ülke listesi](https://help.indiegogo.com/article/601-stripe-list-of-supported-countries)
- [CEMA: Yeni Makine Yönetmeliği](https://cema-agri.org/publication/news/1025-the-new-machinery-regulation-is-published-new-requirements-and-upcoming-steps)
- [Baker McKenzie: Machinery Regulation](https://www.bakermckenzie.com/en/insight/publications/resources/product-risk-radar-articles/machinery-regulation)
- [ISO 23316-1](https://www.iso.org/standard/75225.html), [ISO 23316-4](https://www.iso.org/standard/78807.html), [ISO 23316-7](https://www.iso.org/standard/78810.html)
- [TÜBİTAK BiGG Yatırım 2026-2 çağrısı](https://tubitak.gov.tr/tr/duyuru/turkiyenin-ilk-yatirim-tabanli-girisimcilik-destek-programi-olan-bigg-yatirim-programinin-2026-2-cagrisi-acildi)
- [KOSGEB Ar-Ge, Ür-Ge ve İnovasyon uygulama esasları](https://webdosya.kosgeb.gov.tr/Content/Upload/Dosya/AR-GE%20UR-GE/2025/Ar-Ge_%C3%9Cr-Ge_ve_%C4%B0novasyon_Destek_Program%C4%B1_Uygulama_Esaslar%C4%B1.pdf)
- [KOSGEB Kapasite Geliştirme (Milliyet Uzmanpara)](https://uzmanpara.milliyet.com.tr/uzmanpara/kosgeb-destek-ust-limiti-30-milyon-tlye-yukseltildi-7600518)
- [IPARD III 2026 çağrı takvimi (Milliyet)](https://www.milliyet.com.tr/7555564)
