# Sistem Mimarisi: Ana Taşıyıcı + Takılabilir Modüller

## 1. Mantık

Platform iki parçaya ayrılır ve aralarında tek bir sözleşme vardır:

```
┌──────────────────────────────── ANA TAŞIYICI GÖVDE ────────────────────────────────┐
│  Şasi + süspansiyon   Tahrik (4×5 kW)   Batarya (48 V LFP)   Güç dağıtımı (PDU)    │
│  Ana bilgisayar (ROS 2)   Araç kontrol MCU   Güvenlik kontrolcüsü                  │
│  RTK-GNSS  LiDAR  Kameralar  Tamponlar   4G/LTE + 2,4 GHz kumanda   Işık/siren     │
└──────────────┬──────────────────────┬──────────────────────┬───────────────────────┘
               │ MA-1 Arka askı        │ MA-1 Göbek altı       │ MA-1 Üst platform
               │ (ISO 730 Kat.1)       │ (4 nokta, asansörlü)  │ (4 kilitli nokta)
        ┌──────┴──────┐         ┌──────┴──────┐         ┌──────┴──────┐
        │ Çapa        │         │ Biçme       │         │ Kasa taşıma │
        │ Ekim        │         │ (sıra arası │         │ İlaçlama    │
        │ (çekilen)   │         │  çapa alt.) │         │ tankı       │
        └─────────────┘         └─────────────┘         └─────────────┘
   Her bağlantı noktasında aynı MA-1 elektrik + veri + güvenlik konnektörü bulunur.
```

**Gövdede olanlar (bir kez yapılır, pahalı):** hareket, enerji, konum, algılama, güvenlik, iletişim, görev planlama, kullanıcı uygulaması.

**Modülde olanlar (çok kez yapılır, ucuz):** iş mekanizması, iş motorları/aktüatörleri, modül kontrol kartı (MCU + motor sürücüleri), modül kimlik bilgisi, gerekiyorsa işe özel sensör (örn. çapa için sıra kamerası).

## 2. Sorumluluk ayrımı

| Konu | Gövde | Modül |
|---|---|---|
| Nereye gidileceği, hız, rota | Karar verir | İstekte bulunabilir (örn. "yavaşla", TIM benzeri) |
| İşin parametreleri (biçme yüksekliği, ekim aralığı) | Görevden alır, modüle iletir | Uygular, geri bildirim verir |
| Enerji | 48 V sağlar, akım sınırı koyar | Kendi motorlarını sürer, güç bütçesine uyar |
| Güvenlik | Güvenlik zincirini yönetir, durdurur | Zinciri kesebilir; zincir kesilince kendi enerjisini 100 ms içinde keser |
| Kimlik ve uyumluluk | Modülü tanır, yazılım sürücüsünü yükler | Kimlik + yetenek bilgisini bildirir |
| Kayıt (log) | Tüm görev ve güvenlik kayıtları | Kendi hata kodları |

## 3. Alt sistemler ve dokümanları

| Alt sistem | Doküman |
|---|---|
| Şasi, süspansiyon, tahrik, direksiyon | `01-sasi-ve-tahrik.md` |
| Batarya, şarj, güç dağıtımı | `02-enerji-ve-batarya.md` |
| Konumlama, algılama, otonom navigasyon | `03-otonomi-ve-navigasyon.md` |
| Uzaktan kumanda, telemetri, filo | `04-uzaktan-kumanda-ve-iletisim.md` |
| Güvenlik mimarisi | `05-guvenlik-sistemi.md` |
| Modül arayüzü | `../03-modul-arayuzu/MA-1-spesifikasyon.md` |
| Yazılım | `../05-yazilim/yazilim-mimarisi.md` |

## 4. Elektronik blok şeması

```
                         ┌───────────────────────┐
   4G/LTE  Wi-Fi ───────►│ Ana bilgisayar         │◄── LiDAR (Ethernet)
   RTK düzeltme (NTRIP)  │ Jetson Orin NX/AGX     │◄── 2-4 kamera (GMSL/USB)
                         │ ROS 2, Nav2, görev     │◄── RTK-GNSS çift anten (UART)
                         └─────────┬─────────────┘◄── IMU
                                   │ CAN-FD / Ethernet
          ┌────────────────────────┼─────────────────────────┐
          ▼                        ▼                         ▼
 ┌──────────────────┐   ┌────────────────────┐    ┌────────────────────┐
 │ Araç kontrol MCU │   │ Güvenlik kontrolcü │    │ PDU / BMS ağ geçidi │
 │ (STM32, micro-ROS)│  │ (güvenlik PLC/röle)│    │ akım ölçümü, sigorta│
 │ 4× motor sürücü  │   │ E-stop, tampon,    │    │ kontaktörler       │
 │ CAN              │   │ kablosuz E-stop,   │    └─────────┬──────────┘
 └──────────────────┘   │ alan tarayıcı (ops)│              │ 48 V
                        └─────────┬──────────┘              │
                                  │ STO + kontaktör         ▼
                                  └────────► MA-1 portları (güç + CAN + güvenlik zinciri)
```

## 5. Tasarım ilkeleri

1. **Modül tak, çalıştır:** Modül takılınca gövde onu otomatik tanır; kullanıcı yalnızca uygulamada işi seçer.
2. **Güvenlik yapay zekâya bağlı değil:** ayrıntı `05-guvenlik-sistemi.md`.
3. **Hazır bileşen öncelikli:** forklift/golf aracı/elektrikli scooter sanayisinden 48 V motor, sürücü, batarya; tek tedarikçiye bağımlılık yok.
4. **Bakımı çiftçi yapabilmeli:** batarya, motor ve modül değişimi standart el aletleriyle.
5. **Açık arayüz:** MA-1 dokümanı ve modül SDK'sı yayınlanır; üçüncü taraf modül üreticisi teşvik edilir.
6. **Sürümler:** P1 (öğrenme prototipi) → P2 (pilot çiftlik) → v1 (seri üretim, CE).
