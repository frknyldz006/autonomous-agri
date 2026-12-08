# Karar Kayıtları (ADR)

Her önemli tasarım kararı burada kısa bir kayıtla tutulur. Yeni karar = yeni numara; değişen karar silinmez, "yerini aldı" diye işaretlenir.

---

### K-001: Ana taşıyıcı + takılabilir modül mimarisi
- **Durum:** Kabul edildi (Aralık 2026)
- **Bağlam:** Her iş için ayrı robot pahalı; çiftçi bir araçla birçok iş yapmak istiyor.
- **Karar:** Pahalı alt sistemler (tahrik, batarya, konum, algılama, güvenlik, yazılım) gövdede; modüller yalnızca iş mekanizması + küçük kontrol kartı.
- **Sonuç:** Modül maliyeti 1-7 bin USD bandında kalır; arayüz (MA-1) kritik hale gelir.

### K-002: 48 V sistem gerilimi
- **Durum:** Kabul edildi (P1 ve v1 için)
- **Gerekçe:** 75 V DC altı, bileşen bolluğu, çiftçi bakımı, düşük elektrik güvenliği yükü.
- **Bedel:** Yüksek akım ve kalın kablo; 12 kW üstü modüller için ileride ISO 23316 seçeneği.

### K-003: Güvenlik fonksiyonları yapay zekâdan bağımsız
- **Durum:** Kabul edildi
- **Gerekçe:** 2023/1230'da güvenlik fonksiyonu üstlenen kendini geliştiren yapay zekâ onaylanmış kuruluş gerektiriyor; ayrıca deterministik sistem doğrulanabilir.
- **Karar:** Durdurma zinciri donanım (E-stop, tampon, güvenlik tarayıcısı, güvenlik kontrolcüsü). Yapay zekâ yalnızca ek katman (yavaşla/dur isteği) ve güvenlik dışı işler.

### K-004: P1'de skid-steer tahrik
- **Durum:** Kabul edildi (yalnızca P1)
- **Gerekçe:** En basit ve ucuz; öğrenme prototipi.
- **Yeniden değerlendirme:** P2'de 4 tekerlek bağımsız direksiyon (toprağa ve bitkiye nazik).

### K-005: Elektrikli tahrikli modüller, mekanik PTO opsiyonel
- **Durum:** Kabul edildi
- **Gerekçe:** PTO milleri yeni yönetmelikte onaylanmış kuruluş doğrulaması istiyor; elektrikli modül daha hassas kontrol ve daha az mekanik parça.
- **Bedel:** Standart döner traktör ekipmanı (PTO'lu) v1'de doğrudan çalışmaz; P2/v1 sonrasında 15 kW elektrikli PTO opsiyonu.

### K-006: MA-CAN (J1939 tarzı) ile başla, ISOBUS'a geç
- **Durum:** Kabul edildi
- **Gerekçe:** ISOBUS tam desteği ve AEF sertifikası pahalı ve yavaş; aynı fiziksel katman (250 kbit/s CAN) ile geçiş yolu açık kalır.

### K-007: Değiştirilebilir 5,12 kWh LFP paketler
- **Durum:** Önerildi (ağırlık çiftçi görüşmeleriyle doğrulanacak)
- **Gerekçe:** Kesintisiz çalışma, ölçeklenebilir kapasite, P1'i ucuz başlatma (3 paket).
- **Risk:** Caterpillar/Monarch batarya değişimi patentleri için FTO analizi gerekli.
