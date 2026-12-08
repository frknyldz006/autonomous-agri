# MA-1 Modül Arayüzü Spesifikasyonu (Taslak v0.1)

> Durum: taslak, P1 prototipiyle doğrulanacak. Sürümleme: büyük değişiklik = MA-2; geriye uyumlu ekleme = v0.x.

MA-1, ana taşıyıcı ile bir modül arasındaki **tek sözleşmedir**. Dört katmanı vardır: **mekanik**, **elektrik gücü**, **veri**, **güvenlik**. MA-1'e uyan her modül, her MA-1 gövdesinde çalışır.

## 1. Bağlantı noktaları (mount)

| Kod | Konum | Mekanik standart | Taşıma kapasitesi | Güç sınıfı | Tipik modüller |
|---|---|---|---|---|---|
| **R** | Arka | ISO 730 **Kategori 1** üç nokta askı + ISO 11001 tarzı hızlı bağlama çerçevesi (A-çerçeve) | 600 kg (alt kol uçlarında kaldırma) | G2 | Çapa, ekim, mevcut traktör ekipmanı |
| **B** | Göbek altı (dingiller arası) | 4 nokta pimli montaj + elektrikli kaldırma (2 lineer aktüatör) | 250 kg | G2 | Biçme, ön görüşlü çapa |
| **D** | Üst platform | 4 adet kilitlenebilir bağlantı (mini twist-lock veya T-kanal ray) + alüminyum platform | 500 kg | G1 | Kasa taşıma, ilaçlama tankı, sensör/araştırma kitleri |
| **F** | Ön (opsiyon, P2) | Hafif ön askı, Kat. 0 | 200 kg | G1 | Ön süpürge, kar küreme |

Aynı anda birden fazla bağlantı noktası kullanılabilir (örn. D'de ilaçlama tankı + R'de püskürtme barı). Bu durumda iki modül, gövdeye ayrı ayrı tanıtılır ve bir "modül grubu" olarak yönetilir.

### 1.1 R: Arka üç nokta askı

- ISO 730 Kat. 1 ölçüleri: alt bağlantı pimi Ø22 mm, üst bağlantı pimi Ø19 mm, alt bağlantı aralığı yaklaşık 683 mm. Tüm ölçüler ISO 730 metninden teyit edilecek.
- Kaldırma: elektro-hidrolik (küçük 48 V güç ünitesi) veya iki elektrikli lineer aktüatör. P1: lineer aktüatör (hidrolik yok, daha basit).
- Konum sensörü: kaldırma kolunda açı sensörü, 0-100 % konum bildirimi.
- Yüzer mod (float): toprak takibi için çapa/ekim modüllerinde.
- **Hızlı bağlama çerçevesi:** Modül tarafında A-çerçeve, gövde tarafında üst kanca + alt otomatik mandal. Mandal kapanınca **kilit sensörü** (endüktif, 2 adet) "kilitli" bildirir. Kilit doğrulanmadan G2 portu enerjilenmez.
- Standart traktör ekipmanı da takılabilir (elektrik konnektörü olmadan "pasif modül" olarak; bu durumda gövde yalnızca kaldırma ve hız kontrolü yapar, kullanıcı iş genişliğini elle girer).

### 1.2 B: Göbek altı

- 4 adet Ø20 mm pim, gövde altında iki ray. Modül yere konur, araç üzerine sürülür, pimler takılır (veya otomatik kancalar, P2).
- 2 × 48 V lineer aktüatör (her biri 3-6 kN) ile kaldırma/indirme, 0-30 cm strok.
- Kilit sensörü: her pimde mikro anahtar veya endüktif sensör.

### 1.3 D: Üst platform

- Platform: 1.400 × 1.100 mm alüminyum ızgara/levha, 4 köşede bağlantı noktası, ortada konnektör yuvası.
- Kilit: 4 adet çeyrek dönüş kilit (twist-lock) veya ray + klemens, kilit sensörü opsiyonel (G1'de pasif yükler için şart değil).

## 2. Elektrik gücü

| Sınıf | Gerilim | Sürekli akım | Sürekli güç | Konnektör (öneri) | Port |
|---|---|---|---|---|---|
| **G0** | 24 V DC (yardımcı) | 10 A | 240 W | Sinyal konnektörü içinde | Hepsi |
| **G1** | 48 V DC (40-58 V aralığı) | 60 A | ~3 kW | Anderson SB120 veya eşdeğer IP67 | D, F |
| **G2** | 48 V DC (40-58 V aralığı) | 250 A | ~12 kW | Anderson SB350 / REMA DIN 160 A×2 veya eşdeğer IP67 | R, B |

Kurallar:

1. **Ön şarj:** Modülün giriş kapasitesi gövde tarafından ön şarj edilir; modül toplam giriş kapasitesini kimlik bilgisinde bildirir (en fazla 20.000 µF).
2. **Güç bütçesi:** Modül, ihtiyaç duyduğu sürekli ve tepe gücü bildirir. Gövde, toplam bütçeyi (tahrik + modüller) yönetir; modüle "izin verilen güç" gönderir. Modül bunu aşarsa önce uyarı, sonra port kesilir.
3. **Kilit kilidi (interlock):** Güç konnektöründe kısa pin (mate-last) bulunur. Konnektör çıkarılırken bu pin önce ayrılır, gövde kontaktörü yük altında ark oluşmadan açar.
4. **Rejeneratif güç:** Modül şebekeye enerji geri veremez (v0.1); modül kendi frenleme direncini taşır.
5. **Topraklama:** Modül şasisi, gövde şasisine askı/pim üzerinden ve konnektördeki PE pini üzerinden bağlanır.

## 3. Veri ve kontrol (sinyal konnektörü)

**Sinyal konnektörü:** 12 pinli IP67 (Deutsch DT/DTM 12 pin veya benzeri), her bağlantı noktasında aynı.

| Pin | Sinyal | Açıklama |
|---|---|---|
| 1 | +24 V (G0) | Modül elektroniği beslemesi (güvenlik zinciri açıkken de var) |
| 2 | GND | |
| 3 | CAN_H | Modül CAN hattı |
| 4 | CAN_L | |
| 5 | CAN_GND / blendaj | |
| 6 | SAFETY_A_OUT | Güvenlik zinciri kanal A (gövde → modül) |
| 7 | SAFETY_A_RET | Kanal A dönüş (modül → gövde) |
| 8 | SAFETY_B_OUT | Kanal B |
| 9 | SAFETY_B_RET | Kanal B dönüş |
| 10 | PRESENCE | Modül varlık pini (modülde GND'ye bağlı) |
| 11 | ID_1WIRE | Basit kimlik EEPROM'u (CAN çalışmasa da modül tipini okumak için) |
| 12 | Yedek | Gelecek: Ethernet (100BASE-T1) için ayrı konnektör planlanıyor |

**Yüksek bant genişliği (opsiyon):** Kamera yoğun modüller (görüntü tabanlı çapa, ilaçlama) için ayrı M12 X-kodlu Ethernet konnektörü. Modül kendi görüntüsünü işleyebilir ya da ham görüntüyü ana bilgisayara gönderebilir.

### 3.1 CAN

- Fiziksel katman: ISO 11898-2, **250 kbit/s** (ISOBUS / J1939 ile uyumlu hız), 29 bit tanımlayıcı.
- Her port ayrı bir CAN segmentidir (gövde içinde ağ geçidi), böylece hatalı bir modül diğerlerini kilitlemez.
- v0.1 protokolü: **MA-CAN** (J1939 tarzı PGN yapısı, aşağıda). Hedef: v1'de **ISOBUS (ISO 11783)** desteği eklemek: sanal terminal (VT) ve görev kontrolü (TC). Böylece ISOBUS ekipmanları doğrudan tanınır.

### 3.2 MA-CAN mesajları (taslak)

| Mesaj | Yön | Periyot | İçerik |
|---|---|---|---|
| `MODULE_ID` | M → G | Takılınca + istek üzerine | Üretici ID, modül tipi, seri no, donanım/yazılım sürümü, MA sürümü |
| `MODULE_CAPS` | M → G | Takılınca | İş genişliği, bağlantı noktası, güç sınıfı, sürekli/tepe güç, giriş kapasitesi, desteklenen komutlar, min/maks iş hızı |
| `POWER_GRANT` | G → M | Olay | İzin verilen güç (W), port enerjilendi/kesildi |
| `VEHICLE_STATE` | G → M | 10 Hz | Hız (m/s), yön, konum (RTK durumu dahil), mod (manuel/otonom), askı konumu |
| `TASK_CMD` | G → M | Olay | Başlat/durdur/parametre ayarla (örn. biçme yüksekliği 6 cm) |
| `SECTION_CMD` | G → M | 10 Hz | Bölüm aç/kapa (ekim sırası, ilaçlama bölümü), oran hedefi |
| `MODULE_STATE` | M → G | 10 Hz | Durum (hazır/çalışıyor/hata), anlık güç, iş değişkenleri (devir, tank seviyesi) |
| `MODULE_REQUEST` | M → G | Olay | Hız düşür/arttır isteği, askıyı kaldır/indir isteği, "dur" isteği (TIM benzeri) |
| `MODULE_FAULT` | M → G | Olay | Hata kodu (DTC), ciddiyet |
| `HEARTBEAT` | İki yön | 10 Hz | Sayaç; 300 ms kesinti = iletişim hatası → modül güvenli duruma geçer |

Mesaj ayrıntıları (PGN numaraları, bit düzeni) `MA-CAN-mesajlari.md` dosyasında tutulacak (henüz yazılmadı, P1 yazılımıyla birlikte).

## 4. Güvenlik zinciri

- **İki kanallı**, kuru kontak döngüsü. Gövde her iki kanalı modüle gönderir; modül, kendi acil stop butonu (varsa) ve iç güvenlik koşulları üzerinden döngüyü geri kapatır.
- **Gövde → modül:** Kanallar açılırsa modül, tüm hareketli parçalarını ≤ 100 ms içinde durdurmaya başlamalı (bıçak, pompa, ekim mili). Kesici bıçaklı modüller ek olarak mekanik/elektrikli fren ile ≤ 3 s içinde tam durmalıdır (ISO 5395 çim biçme makineleri ilkesi).
- **Modül → gövde:** Modül döngüyü açarsa (örn. modüldeki acil stop, koruyucu kapak açık), araç durur.
- G2/G1 güç kontaktörleri güvenlik kontrolcüsü tarafından da kesilir; yani modül yazılımı arızalı olsa bile güç kesilir.
- Döngüsü olmayan "pasif" modül (standart traktör ekipmanı) takıldığında, gövdedeki köprü fişi ile zincir kapatılır ve otonom mod yalnızca bu ekipman tipi için risk analizinde izin verilmişse açılır.

## 5. Takma (handshake) sırası

```
1. Mekanik bağlantı            → kilit sensörleri "kilitli"
2. Sinyal konnektörü takılır    → PRESENCE pini algılanır, G0 (24 V) verilir
3. Modül açılır                 → MODULE_ID + MODULE_CAPS gönderir (≤ 2 s)
4. Gövde kontrol eder           → MA sürümü uyumlu mu? Bağlantı noktası doğru mu? Güç bütçesi yeterli mi?
5. Güvenlik zinciri kapanır     → her iki kanal doğrulandı
6. Ön şarj + kontaktör kapanır  → POWER_GRANT
7. Gövde, modül sürücüsünü (ROS 2 eklentisi) yükler, uygulamada modül görünür
8. Modül "HAZIR"                → kullanıcı görevi başlatabilir
Çıkarma: kullanıcı uygulamada "modülü çıkar" → güç kesilir → güvenlik zinciri köprülenir → kilit açılır.
```

Herhangi bir adım başarısızsa, gövde nedenini uygulamada gösterir ve modül enerjilenmez.

## 6. Modül tasarım kuralları (üçüncü taraf üreticiler için özet)

1. Modül, kendi kontrol kartını (MCU + CAN + güvenlik zinciri girişi) taşır. Referans tasarım: **MA-1 Modül Kontrol Kartı** (açık kaynak, STM32G4 + 4 kanal motor sürücü + 4 dijital/analog giriş), SDK ile birlikte verilecek.
2. Hareketli parçalar ISO 4254-1 koruyucu gereksinimlerine uyar.
3. Ağırlık merkezi ve kütle `MODULE_CAPS` içinde bildirilir (devrilme kontrolü için).
4. IP67 elektronik, IP65 motorlar; yüksek basınçlı yıkamaya dayanıklılık önerilir.
5. Modül yazılımı imzalı güncelleme destekler (gövde üzerinden).
6. Uyumluluk testi: `uyumluluk-test-listesi.md` (henüz yazılmadı) içindeki testleri geçen modül "MA-1 Uyumlu" etiketini alır.

## 7. Açık konular

- ISO 730 Kat. 1 ölçülerinin standart metninden teyidi.
- Konnektör markası seçimi ve fiyat (Anderson, REMA, Amphenol, TE).
- ISOBUS desteği ne zaman? (AEF sertifikasyonu pahalı; v1 sonrası olabilir.)
- Göbek altı bağlantıda otomatik kanca mı, pim mi?
