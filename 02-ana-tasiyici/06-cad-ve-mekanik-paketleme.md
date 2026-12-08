# CAD ve Mekanik Paketleme Şartnamesi (v0.1)

> Amaç: P1 prototip üretimine, Gazebo/ROS 2 simülasyonuna ve 3D tanıtım görsellerine **tek bir tutarlı mühendislik kaynağından** girdi sağlamak. Tüm ölçüler milimetre (mm), kütleler kilogram (kg) cinsindendir.

---

## 1. Tasarım ve Paketleme Kuralları

1. **Önce iç yerleşim (packaging), sonra kabuk:** Dış kaporta estetiği iç bileşenleri sıkıştırmaz; önce tahrik, batarya, elektronik ve MA-1 hareket zarfları (envelopes) yerleştirilir.
2. **Kalıpsız üretilebilirlik:** Tüm gövde panelleri lazer kesim + abkant büküm alüminyum/sac (2–3 mm) olarak tasarlanır. Karmaşık enjeksiyon veya termoform kalıp gerekmez.
3. **Çarpışma zarfı kuralı:** Teleskopik iz genişliği en dar konumdayken (1.250 mm) dahi göbek altı (B) modülü tam strokta (0–300 mm) şasiye, lastiklere veya kablolara sürtmeden hareket edebilmelidir.
4. **Görsel kimlik (renk kodlaması):**
   - Ana şasi & mekanik yapı: Antrasit / koyu grafit elektrostatik boya (RAL 7016)
   - Koruyucu sac kapaklar: Mat taş grisi / açık çelik (RAL 7035) veya zeytin-grafit
   - **MA-1 kilit noktaları, acil stop ve güvenlik tamponları:** Yüksek görünürlüklü güvenlik turuncusu/sarısı (RAL 2004 / RAL 1003)

---

## 2. Ana Boyutlar ve Zarf Tablosu

| Parametre | Değer | Not |
|---|---|---|
| Toplam boy (tampon dahil) | 2.600 mm | Arka askı kolları kapalıyken |
| Toplam en (iz = 1.250 mm) | 1.550 mm | Lastik genişliği ~300 mm (26×12-12) |
| Toplam en (iz = 1.850 mm) | 2.150 mm | Teleskopik yan kirişler tam açık |
| Toplam yükseklik (sensör direği dahil) | 1.480 mm | Üst platform yüksekliği: 1.050 mm |
| Dingil mesafesi (wheelbase) | 1.750 mm | 1.600–1.900 mm hedefinin ortası; göbek altı için ideal |
| Yerden net yükseklik (ground clearance) | 480 mm | Hedef ≥ 450 mm; şasi alt yüzeyi düz ve pürüzsüz |
| Boş kütle hedefi | 980 kg | 900–1.200 kg aralığında |
| Ağırlık merkezi yüksekliği (CoG Z) | ≤ 620 mm | %15 yan eğimde devrilme güvenliği > 2,2× |

---

## 3. Kritik Paketleme Çözümleri (Çakışma Önleme)

### 3.1 Merkez Omurga vs. Göbek Altı (B) Modülü
- **Sorun:** 6 adet 5,12 kWh batarya (~240 kg) merkezde alçakta olursa, göbek altı biçme tablasının (1.500 mm × 850 mm × 260 mm) yukarı kalkacağı alan daralır.
- **Çözüm (Yüksek Omurga / H-Şasi Mimari):**
  - Z = 0–480 mm: **Tamamen serbest geçiş ve göbek altı (B) modül çalışma zarfı.**
  - Z = 480–580 mm: Ana S355 kutu profil şasi kirişleri (100×100×6 mm) + teleskopik iz genişliği kızakları.
  - Z = 580–930 mm: **Batarya ve elektronik kompartımanı** (iki yanda 2×3 veya 2×2 kızaklı batarya yuvası; ortada IP67 PDU, güvenlik rölesi, STM32 ve Jetson kutusu).
  - Z = 930–1.050 mm: **MA-1 Üst Platform (D)** montaj yüzeyi (1.400 × 1.100 mm).

### 3.2 Batarya Ergonomisi (Tek Kişiyle Değişim)
- P1'de 3 paket, v1'de 4–6 paket LFP batarya kullanılır.
- **Önerilen mekanik yerleşim:** Batarya yuvaları aracın **sağ ve sol yanlarından dışa doğru kızaklı çekmece** (Z ≈ 650–850 mm bel hizasında) olarak açılır.
- 5,12 kWh paket (~40 kg) yerine **2,56 kWh (~20 kg) ikiz kaset** veya **kızaklı taşıma arabası hizası** tasarlanarak tek operatörün belini zorlamadan 30 saniyede değişim yapması sağlanır.

### 3.3 Tahrik Köşeleri (P1 Skid-Steer → P2 4WS Uyumlu)
- Her köşede: 48 V 5 kW PMSM/BLDC motor + 36:1 planet redüktör + yay uygulamalı fail-safe park freni + tekerlek göbeği.
- **Geleceğe hazırlık:** Tekerlek taşıyıcı braketleri, teleskopik yan kirişin ucuna **4 cıvatalı standart flanş** ile bağlanır. P1'de sabit (skid-steer) flanş takılır; P2'de aynı flanşa döner mafsal + direksiyon aktüatörü (4WS) eklenebilir.

### 3.4 MA-1 Bağlantı Noktaları Konumları

| Port | Konum (Şasi referansı, X=0 ön tampon, Z=0 yer) | Zarf & Mekanik Detay |
|---|---|---|
| **R (Arka)** | X = 2.450 mm, Z = 450–900 mm | ISO 730 Kat. 1 üç nokta askı (alt pim Ø22, üst pim Ø19, aralık 683 mm) + A-çerçeve hızlı bağlama + 2× lineer aktüatör. |
| **B (Göbek altı)** | X = 850–1.750 mm, Z = 150–460 mm | 4 adet Ø20 mm pimli ray + 2× 48 V lineer aktüatör (300 mm strok) + endüktif kilit sensörleri. |
| **D (Üst platform)** | X = 600–2.000 mm, Z = 1.050 mm | 1.400 × 1.100 mm alüminyum ızgara platform, 4 köşede çeyrek dönüş kilit (twist-lock). |
| **MA-1 Port Kutuları** | Her noktanın üst-iç korumalı cebinde | G2 (48 V / 250 A Anderson SB350 veya REMA) + 12-pin IP67 Deutsch sinyal/güvenlik konnektörü. Kapaklı, yukarıdan su/çamur korumalı. |

---

## 4. CAD Alt-Montaj (Assembly) Yapısı

Fusion 360 / SolidWorks / Onshape içinde aşağıdaki klasör ve montaj hiyerarşisi kullanılır:

```text
00_TOP_ASSY_AutonomousAgri.asm
├── 01_CHASSIS_FRAME/
│   ├── Main_Spine_S355.prt
│   ├── Telescopic_Axle_Left.asm        (1250-1850 mm pimli ayar)
│   ├── Telescopic_Axle_Right.asm
│   └── Rear_Pivot_Suspension.asm       (arka dingil salınım mafsalı)
├── 02_DRIVETRAIN_CORNERS/              (×4 özdeş köşe modülü)
│   ├── Motor_48V_5kW_BLDC.stp
│   ├── Planetary_Gearbox_36to1.stp
│   ├── Failsafe_Brake.stp
│   └── Tire_26x12_12_Agri.prt
├── 03_ENERGY_ELECTRONICS/
│   ├── Battery_Drawer_Assy.asm         (×4 veya ×6 modül)
│   ├── PDU_IP67_Enclosure.asm
│   ├── Compute_Jetson_STM32_Box.asm
│   └── Safety_PLC_Relay_Box.asm
├── 04_SENSORS_SAFETY/
│   ├── Sensor_Mast_Arch.asm            (LiDAR + 2× RTK anten + LED bar)
│   ├── Front_Rear_Bumpers.asm          (basınç duyarlı güvenlik tamponu)
│   └── Estop_Switches_Beacons.asm      (4 köşede E-stop + flaşör)
├── 05_BODYWORK_COVERS/
│   ├── Side_Service_Panels.prt         (lazer kesim + büküm alüminyum)
│   ├── Front_Hood_Guard.prt
│   └── Mudguards_Fenders.prt
├── 06_MA1_INTERFACES/
│   ├── MA1_R_ThreePointHitch_Cat1.asm
│   ├── MA1_B_Underbelly_Lift.asm
│   └── MA1_D_Top_Deck_Locks.asm
└── 07_MODULES_WAVE1/
    ├── MOD01_Harvest_Crate_Deck.asm    (1400×1100 mm + 4 yük hücresi)
    ├── MOD02_Underbelly_Mower_1500.asm (3×1,5 kW bıçak + 4 sarkaç teker)
    └── MOD03_InterRow_Cultivator.asm   (toolbar + ±10 cm yan kaydırma + kamera)
```

---

## 5. Tek Modelden Çoklu Çıktı Hattı (Pipeline)

| Çıktı | Format | Kullanım Yeri |
|---|---|---|
| **Üretim (Lazer/Büküm/Kaynak)** | `.STEP`, `.DXF`, Teknik Resim PDF | Konya/Bursa fason şasi & sac atölyeleri |
| **FEA & Devrilme Analizi** | `.STEP` → Ansys / Fusion Simulation | 2,5 g dikey darbe, 1 g yanal yük, %15 yan eğim |
| **ROS 2 & Gazebo Simülasyonu** | `.URDF` + basitleştirilmiş `.STL/.DAE` | Faz 0 otonom navigasyon ve MA-CAN simülasyonu |
| **3D Reklam & Tanıtım Videosu** | `.FBX` / `.GLB` → Blender / Unreal Engine 5 | Fotogerçekçi tarla sahneleri ve patlatılmış görünüm |
| **Web İnteraktif 3D Görüntüleyici** | Sıkıştırılmış `.GLB` (Draco, < 8 MB) | Açılış sayfasında 360° modül değiştirme |

---

## 6. Mekanik Doğrulama Kontrol Listesi (CAD Dondurma Öncesi)

- [ ] Tüm 4 lastik + 3 modül takılıyken toplam kütle ve CoG (X, Y, Z) hesabı doğrulandı.
- [ ] İz genişliği 1.250 mm ve 1.850 mm uç konumlarında kablo çekme payı (drag chain / esnek spiral) kontrol edildi.
- [ ] Göbek altı biçme tablası 3 cm–12 cm kesim yüksekliği ve 30 cm taşıma yüksekliğinde şasiye çarpmıyor.
- [ ] Arka ISO 730 Kat. 1 askı 600 kg yükte devrilme momenti (ön aks yükü ≥ toplam kütlenin %25'i) sağlıyor.
- [ ] 4 köşedeki acil stop butonlarına ve batarya çekmecelerine modüller takılıyken de engelsiz erişiliyor.
