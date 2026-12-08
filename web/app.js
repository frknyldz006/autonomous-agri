// =========================================================================
// VERDA X1 — Scroll-Driven Product Showcase & Interactive Engineering Tools
// =========================================================================

// 1. Scroll progress bar, floating navbar & hero product scroll-float
const scrollProgress = document.getElementById('scrollProgress');
const navbar = document.getElementById('navbar');
const heroBgImg = document.getElementById('heroBgImg');
const heroProductImg = document.getElementById('heroProductImg');

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;

  navbar.classList.toggle('is-scrolled', y > 36);

  if (y < window.innerHeight * 1.1) {
    if (heroBgImg) {
      heroBgImg.style.transform = `scale(${(1 + y * 0.0002).toFixed(4)}) translateY(${(y * 0.12).toFixed(1)}px)`;
    }
    if (heroProductImg) {
      const floatY = y * 0.14;
      const scale = 1 + y * 0.00018;
      heroProductImg.style.transform = `translateY(${floatY.toFixed(1)}px) scale(${scale.toFixed(4)})`;
    }
  }
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 2. Scroll Reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// 3. Tall Visual Module Cards Interactive Rail
const moduleCards = Array.from(document.querySelectorAll('.visual-card'));
const railCounter = document.getElementById('railCounter');
const railProgressFill = document.getElementById('railProgressFill');
const railPrev = document.getElementById('railPrev');
const railNext = document.getElementById('railNext');

const moduleSpecs = [
  {
    mode: 'Takip Et (UWB) + Kayıtlı Rota',
    power: '< 0,1 kW (Tartı + MCU)',
    runtime: '~12 saat (25 kWh)',
    price: '2.500 – 4.000 $'
  },
  {
    mode: 'Planlı Kapsama (M3) · 5 km/sa',
    power: '3 – 4,5 kW (3× BLDC Bıçak)',
    runtime: '~4 saat (Hızlı Paket Değişimi)',
    price: '4.500 – 7.000 $'
  },
  {
    mode: 'Sıra Takibi (M4) + ±2 cm Yan Kaydırma',
    power: '0,5 – 1 kW (Kamera + Aktüatör)',
    runtime: '~7 saat (25 kWh)',
    price: '4.500 – 7.500 $'
  },
  {
    mode: 'Açık MA-CAN / ISOBUS · 3. Taraf SDK',
    power: '12 kW (G2 · 48 V / 250 A)',
    runtime: 'İşe göre 6 – 10 saat',
    price: 'Açık Doküman + Geliştirici Kiti'
  }
];

let activeModuleIdx = 0;

function setActiveModule(idx) {
  activeModuleIdx = (idx + moduleCards.length) % moduleCards.length;
  moduleCards.forEach((card, i) => card.classList.toggle('is-selected', i === activeModuleIdx));

  const spec = moduleSpecs[activeModuleIdx];
  document.getElementById('mdsMode').textContent = spec.mode;
  document.getElementById('mdsPower').textContent = spec.power;
  document.getElementById('mdsRuntime').textContent = spec.runtime;
  document.getElementById('mdsPrice').textContent = spec.price;

  railCounter.textContent = `0${activeModuleIdx + 1} / 0${moduleCards.length}`;
  railProgressFill.style.width = `${((activeModuleIdx + 1) / moduleCards.length) * 100}%`;
}

moduleCards.forEach((card, i) => card.addEventListener('click', () => setActiveModule(i)));
railPrev.addEventListener('click', () => setActiveModule(activeModuleIdx - 1));
railNext.addEventListener('click', () => setActiveModule(activeModuleIdx + 1));
setActiveModule(0);

// 4. Lime-Green 3-Step Interactive Showcase (Distinct Visual Per Step)
const stepPills = document.querySelectorAll('.step-pill');
const stepVisualImgs = document.querySelectorAll('.step-visual-img');
const stepVisualBadge = document.getElementById('stepVisualBadge');

const stepContent = [
  {
    num: '01',
    title: 'MODÜLÜ TAK VE KİLİTLE',
    desc: 'İster üst platforma kasa güvertesi, ister göbek altına biçme tablası, ister arkaya Kat. 1 çapa takın. MA-1 konnektörü takıldığı anda VERDA X1 modülü otomatik tanır ve güç bütçesini ayarlar.',
    meta: 'HANDSHAKE SÜRESİ: ≤ 2 SANİYE · OTOMATİK KİLİT SENSÖRÜ',
    badge: '01 · MA-1 KİLİT & 48V BATARYA'
  },
  {
    num: '02',
    title: 'TARLAYI ÇİZ, İŞİ SEÇ',
    desc: 'Mobil uygulamadan çalışma sınırını ve iş parametrelerini (kesim yüksekliği, hız, sıra aralığı) belirleyin. VERDA X1, Fields2Cover ile en verimli tarla rotasını saniyeler içinde üretir.',
    meta: 'KONUMLAMA: ±2 CM RTK-GNSS · M0–M4 KONTROL MODLARI',
    badge: '02 · MOBİL HARİTA & ROTA PLANLAMA'
  },
  {
    num: '03',
    title: 'OTONOM ÇALIŞ VE İZLE',
    desc: 'Araç görevini sessizce ve sıfır egzoz emisyonuyla tamamlar. Engel algılandığında güvenlik zinciri yapay zekâdan bağımsız olarak < 1 m içinde durdurur; her tur uygulamaya raporlanır.',
    meta: 'GÜVENLİK: AB 2023/1230 · 4G TELEMETRİ & ANLIK LOG',
    badge: '03 · OTONOM SAHA GÖREVİ AKTİF'
  }
];

stepPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const i = Number(pill.dataset.step);
    stepPills.forEach((p, idx) => p.classList.toggle('is-active', idx === i));
    stepVisualImgs.forEach((img, idx) => img.classList.toggle('is-active', idx === i));
    const data = stepContent[i];
    document.getElementById('stepNum').textContent = data.num;
    document.getElementById('stepTitle').textContent = data.title;
    document.getElementById('stepDesc').textContent = data.desc;
    document.getElementById('stepMeta').textContent = data.meta;
    if (stepVisualBadge) stepVisualBadge.textContent = data.badge;
  });
});

// Interactive Parcel Pins on Phone 3 ("Tarlalarım")
const mapPins = document.querySelectorAll('.map-pin');
const parcelPolys = document.querySelectorAll('.parcel-poly');

function selectParcel(parcelId) {
  mapPins.forEach((pin) => pin.classList.toggle('is-active', pin.dataset.parcel === parcelId));
  parcelPolys.forEach((poly) => poly.classList.toggle('is-active', poly.dataset.parcel === parcelId));
}

mapPins.forEach((pin) => pin.addEventListener('click', () => selectParcel(pin.dataset.parcel)));
parcelPolys.forEach((poly) => poly.addEventListener('click', () => selectParcel(poly.dataset.parcel)));

// 3.5 Plug & Play Modular Snap-On Interaction
const snapPins = document.querySelectorAll('.snap-mod');
const portCards = document.querySelectorAll('.port-card');
const snapStateBtns = document.querySelectorAll('.snap-state-btn');
const snapStage = document.getElementById('snapStage');
const snapStateBadge = document.getElementById('snapStateBadge');
const snapHandshake = document.getElementById('snapHandshake');

const portHandshakeText = {
  D: 'PORT D · 4× TWIST-LOCK → 24V G0 → CAN KİMLİK → 48V G1 (3 kW) HAZIR',
  B: 'PORT B · 4× PİM KİLİTLİ → 24V G0 → BIÇAK FREN TESTİ → 48V G2 (12 kW) HAZIR',
  R: 'PORT R · ISO 730 KAT. 1 KİLİTLİ → 24V G0 → GÜVENLİK DÖNGÜSÜ → 48V G2 HAZIR'
};

function selectPort(portKey) {
  snapPins.forEach((p) => p.classList.toggle('is-active', p.dataset.port === portKey));
  portCards.forEach((c) => c.classList.toggle('is-active', c.dataset.port === portKey));
  if (snapHandshake && portHandshakeText[portKey]) {
    snapHandshake.textContent = portHandshakeText[portKey];
  }
}

snapPins.forEach((p) => p.addEventListener('click', () => selectPort(p.dataset.port)));
portCards.forEach((c) => c.addEventListener('click', () => selectPort(c.dataset.port)));

snapStateBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const locked = btn.dataset.snapState === 'locked';
    snapStateBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    snapStage?.classList.toggle('is-locked', locked);
    if (snapStateBadge) {
      snapStateBadge.textContent = locked
        ? 'KİLİTLİ · MA-1 GÖREVE HAZIR (48 V AKTİF)'
        : 'AÇIK · MODÜL DEĞİŞİM KONUMU';
    }
  });
});

// 4.5 Mobile Remote Control Mode Switcher (AquaCrop-style Center Phone)
const remoteModeBtns = document.querySelectorAll('.ps-mode-btn');
const appEstopBtn = document.getElementById('appEstopBtn');
const remoteModes = [
  {
    title: 'Hassas Uzaktan Yönlendirme',
    badge: 'M0 · < 50 ms Gecikme',
    gauge: '94.2',
    insight: 'Römorka yükleme, dar kapılardan geçiş veya modül değişimi sırasında telefondan veya 2,4 GHz kumandadan anlık kontrol.',
    desc: 'Römorka yükleme, dar kapılardan geçiş veya modül takma-çıkarma sırasında mobil arayüzden veya yedekli 2,4 GHz kumandadan anlık kontrol.'
  },
  {
    title: 'İşçiyi Takip Et (UWB Follow-Me)',
    badge: 'M1 · 2–5 m Güvenli Mesafe',
    gauge: '96.8',
    insight: 'Hasat sırasında işçi yürüyüşü %70 azalır; kasa dolunca araç tek tuşla toplama noktasına gidip geri döner.',
    desc: 'Hasat sırasında işçi cebindeki UWB etiketini taşır; VERDA X1 arkasından gelir, dolunca tek tuşla toplama noktasına gidip geri döner.'
  },
  {
    title: 'Otonom Tarla & Sıra Takibi',
    badge: 'M3 · ±2 cm RTK Hassasiyet',
    gauge: '98.4',
    insight: 'Sabit işçi programına kıyasla %58 daha az işçilik saatiyle tüm parsellerde zamanında biçme ve çapa tamamlandı.',
    desc: 'Haritadan tarla sınırını çizin; VERDA X1 şeritleri otomatik planlar, sıra sonunda döner ve işi bitince telefonunuza rapor gönderir.'
  }
];

remoteModeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.rmode);
    remoteModeBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    const m = remoteModes[idx];
    document.getElementById('rmcTitle').textContent = m.title;
    document.getElementById('rmcLatency').textContent = m.badge;
    document.getElementById('rmcDesc').textContent = m.desc;
    document.getElementById('appGaugeVal').innerHTML = `${m.gauge}<small>%</small>`;
    document.getElementById('appInsightText').textContent = m.insight;
  });
});

if (appEstopBtn) {
  appEstopBtn.addEventListener('click', () => {
    document.getElementById('rmcLatency').textContent = 'ACİL DURDURMA TETİKLENDİ · < 1 M';
    document.getElementById('rmcTitle').textContent = 'Çift Kanallı Güvenlik Zinciri Açıldı';
    document.getElementById('appInsightText').textContent = 'Motor sürücüleri STO ile kesildi ve mekanik park frenleri devreye girdi. Devam için onay gerekir.';
  });
}

// 5. Concrete ROI Calculator
const areaRange = document.getElementById('areaRange');
const daysRange = document.getElementById('daysRange');
const wageRange = document.getElementById('wageRange');

function updateROI() {
  const area = Number(areaRange.value);
  const days = Number(daysRange.value);
  const wage = Number(wageRange.value);

  document.getElementById('areaVal').textContent = `${area} dekar`;
  document.getElementById('daysVal').textContent = `${days} iş günü / yıl`;
  document.getElementById('wageVal').textContent = `${wage} $ / gün`;

  const annual = Math.round(days * wage + area * 18);
  const cost = 42000;
  document.getElementById('roiAnnual').textContent = `$${annual.toLocaleString('tr-TR')}`;
  document.getElementById('roiPayback').textContent = `${(cost / annual).toFixed(1).replace('.', ',')} yıl`;
  document.getElementById('roiIpard').textContent = `${((cost * 0.4) / annual).toFixed(1).replace('.', ',')} yıl`;
}

[areaRange, daysRange, wageRange].forEach((el) => el.addEventListener('input', updateROI));
updateROI();

// 7. Pilot Form
const pilotForm = document.getElementById('pilotForm');
const formFeedback = document.getElementById('formFeedback');
pilotForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('userName').value.trim();
  formFeedback.textContent = `Teşekkürler ${name}! VERDA X1 pilot erken listesine eklendiniz.`;
  pilotForm.reset();
});
