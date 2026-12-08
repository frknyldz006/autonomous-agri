# Enerji, Batarya ve Güç Dağıtımı

## 1. Sistem gerilimi: 48 V (nominal 51,2 V, LFP 16S)

| Seçenek | Artı | Eksi |
|---|---|---|
| **48 V (seçildi)** | 75 V DC altı: Alçak Gerilim Direktifi kapsamı dışında, dokunma riski düşük; forklift/golf/denizcilik pazarında bol ve ucuz bileşen; çiftçi bakım yapabilir | Yüksek akım (20 kW'ta ~400 A), kalın kablo |
| 96 V | Akım yarıya iner | 75 V üstü, ek elektrik güvenliği tedbirleri |
| 400-700 V (ISO 23316) | Büyük ekipman, yüksek güç | Bu sınıf için gereksiz, pahalı, yüksek gerilim eğitimi gerekir |

v1 sonrasında, büyük güç isteyen modüller için ISO 23316 yüksek güç arayüzü üst model olarak düşünülebilir.

## 2. Batarya paketi

- **Kimya:** LFP (LiFePO4): termal kaçağa dayanıklı, uzun ömür (3.000-6.000 döngü), kobalt yok.
- **Modüler yapı:** 6 adet **5,12 kWh** "değiştirilebilir paket" (16S, 100 Ah, ~40 kg, tutamaklı, iki kişiyle veya küçük arabayla değiştirilebilir).
  - P1: 3 paket (15 kWh) ile başlanır.
  - v1: 4-6 paket (20-30 kWh), müşteri ihtiyacına göre.
- **Her pakette:** kendi BMS'i (hücre dengeleme, sıcaklık, akım), CAN üzerinden ana BMS'e rapor; paket kontaktörü veya MOSFET anahtarı; sertifikalı konnektör (örn. REMA / Anderson SB serisi).
- **Paralel bağlantı:** Paketler paralel; ana BMS, gerilim farkı < 0,5 V olmadan paketi devreye almaz (ön şarj ve dengeleme).
- **Uyumluluk:** UN 38.3 (taşıma), IEC 62619 (endüstriyel LFP güvenliği), AB Batarya Yönetmeliği 2023/1542 (batarya pasaportu, 2027 sonrası). Mümkünse sertifikalı hazır paket satın alınır, P1'de kendi paket üretimi yapılmaz.

## 3. Enerji bütçesi (tahmin)

| İş | Tahrik (kW) | Modül (kW) | Toplam ort. (kW) | 25 kWh kullanılabilir ile süre |
|---|---|---|---|---|
| Kasa taşıma (takip modu, 3 km/sa) | 1,5-2,5 | 0 | ~2 | ~12 sa |
| Biçme (5 km/sa) | 2-3 | 3-4,5 | ~6 | ~4 sa |
| Çapa (3 km/sa) | 2-3 | 0,5-1 | ~3,5 | ~7 sa |
| Ekim (5 km/sa) | 2-3 | 1-2 | ~4 | ~6 sa |
| İlaçlama (5 km/sa) | 2,5-3,5 (dolu tank) | 0,5-1 | ~4 | ~6 sa |

Bunlar saha ölçümüyle doğrulanacak. Biçme gibi enerji yoğun işler için yedek paket değişimi planlanır.

## 4. Şarj

- **Araç üstü şarj cihazı:** 3,3 kW AC (230 V priz), gece şarjı: 15 kWh ≈ 5 sa.
- **Harici hızlı şarj (opsiyon):** 48 V / 200 A (~10 kW) DC şarj istasyonu, konnektör üzerinden.
- **Paket değişimi:** Yedek paketler depoda ayrı şarj rafında şarj edilir.
- **Gelecek:** Tarla kenarı güneş enerjili şarj istasyonu (araştırma raporunda öncelik 3), otomatik yanaşma ile şarj (2023/1230 "otomatik şarj alanı" gereksinimine dikkat).

## 5. Güç dağıtım ünitesi (PDU)

```
Batarya paketleri (paralel) ─► Ana sigorta (ANL/MEGA 500 A) ─► Ana kontaktör (güvenlik zinciri kontrollü)
    │
    ├─► Ön şarj devresi
    ├─► 4× motor sürücüsü (her biri 150 A sigorta)
    ├─► MA-1 Arka port      48 V, sınıf G2 (250 A sigortalı, ayrı kontaktör)
    ├─► MA-1 Göbek altı     48 V, sınıf G2 (250 A sigortalı, ayrı kontaktör)
    ├─► MA-1 Üst platform   48 V, sınıf G1 (60 A sigortalı, ayrı kontaktör)
    ├─► DC/DC 48→24 V 20 A ─► sensörler, aydınlatma, MA-1 yardımcı 24 V
    └─► DC/DC 48→12 V 30 A ─► ana bilgisayar, modem, RTK
```

- Her modül portunun **kendi kontaktörü** vardır; modül tanınıp kilidi doğrulanmadan port enerjilenmez.
- Akım ölçümü (shunt) her portta; aşırı akımda yazılımsal + sigorta ile iki kademeli koruma.
- Ana bilgisayar ve güvenlik kontrolcüsü, ana kontaktör açıkken de çalışır (ayrı düşük güç hattı), böylece araç durmuş olsa da iletişim sürer.

## 6. Açık sorular

- 5 kWh paket ağırlığı (~40 kg) çiftçi için uygun mu, yoksa 2,5 kWh × 12 mi?
- Hazır "48 V forklift batarya" mı, yoksa özel muhafazalı paket mi? Tedarikçi teklifleri alınacak.
- Caterpillar/Monarch batarya değişimi patentleri için FTO analizi.
