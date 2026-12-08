# Yazılım Mimarisi

## 1. Katmanlar

```
┌────────────── Bulut ───────────────┐      ┌──────── Kullanıcı ────────┐
│ Filo/görev servisi, harita, kayıt  │◄────►│ Mobil uygulama (Android)  │
│ MQTT broker, PostgreSQL, depolama   │      │ Web panel                 │
└───────────────▲────────────────────┘      └───────────────────────────┘
                │ MQTT/TLS, WebRTC (video)
┌───────────────┴──── Araç ana bilgisayarı (Jetson, Ubuntu + ROS 2) ─────────────┐
│ mission_manager   coverage_planner (Fields2Cover)   nav2 (yol takibi)           │
│ localization (robot_localization EKF, GNSS, IMU, LiDAR SLAM)                    │
│ perception (LiDAR engel, kamera insan/hayvan tanıma)                            │
│ module_manager  ──►  modül sürücü eklentileri (pluginlib): mower, hoe, seeder…  │
│ telemetry_bridge (MQTT)   logger (rosbag2 + olay günlüğü)   ota_updater         │
└───────────────┬────────────────────────────────────────┬───────────────────────┘
                │ micro-ROS / CAN-FD                     │ CAN (port başına ağ geçidi)
┌───────────────┴──────────────┐              ┌──────────┴──────────────────────┐
│ Araç kontrol MCU (STM32)     │              │ Modül kontrol kartı (STM32G4)   │
│ motor sürücüleri, askı,      │              │ MA-CAN, motorlar, sensörler,    │
│ watchdog, ışıklar            │              │ güvenlik zinciri girişi         │
└──────────────────────────────┘              └─────────────────────────────────┘
        Güvenlik kontrolcüsü (ayrı, yazılımdan bağımsız) → STO, frenler, kontaktörler
```

## 2. Teknoloji seçimleri

| Konu | Seçim | Neden |
|---|---|---|
| Robot ara katmanı | ROS 2 Jazzy (LTS, 2029'a kadar) | Ekosistem, Nav2, sürücüler, işe alımda bilinen |
| Navigasyon | Nav2 + özel tarla yol takipçisi (Regulated Pure Pursuit / MPC) | Sıra takibinde cm hassasiyet |
| Kapsama rotası | Fields2Cover | Açık kaynak, tarım odaklı |
| Konumlama | robot_localization, u-blox / Septentrio ROS sürücüsü, KISS-ICP / FAST-LIO2 | |
| Algılama | PCL / Open3D, YOLO sınıfı model (TensorRT) | Jetson'da hızlı çıkarım |
| Simülasyon | Gazebo (Harmonic) + tarla dünyası, modül modelleri | Donanım olmadan geliştirme |
| MCU yazılımı | Zephyr veya STM32 HAL + micro-ROS | |
| Görselleştirme | Foxglove | Uzaktan hata ayıklama |
| Mobil uygulama | Flutter veya React Native | Android öncelikli, iOS sonra |
| Bulut | MQTT (EMQX/Mosquitto) + PostgreSQL (örn. Supabase) | Basit başlangıç |

## 3. Modül sürücüsü yapısı (SDK)

Her modül tipi için gövdede bir **pluginlib eklentisi** bulunur:

```cpp
class ModuleDriver {
 public:
  virtual bool configure(const ModuleCaps& caps) = 0;   // MODULE_CAPS geldiğinde
  virtual void on_vehicle_state(const VehicleState&) = 0;// 10 Hz
  virtual void on_task_event(const TaskEvent&) = 0;     // rota üzerindeki olaylar
  virtual ModuleStatus status() const = 0;
  virtual std::vector<ParamDesc> user_params() const = 0; // uygulamada gösterilecek ayarlar
};
```

- `module_manager`, `MODULE_ID` içindeki üretici + tip kodu ile doğru eklentiyi yükler.
- Uygulamadaki modül ayar ekranı `user_params()` ile otomatik oluşturulur (yeni modül = yeni uygulama sürümü gerekmez).
- Üçüncü taraf üreticiler için: eklenti şablonu, MA-CAN simülatörü, Gazebo modül şablonu.

## 4. Depolar (öneri)

| Depo | İçerik |
|---|---|
| `agri-carrier-ros` | ROS 2 paketleri (gövde) |
| `agri-carrier-firmware` | Araç MCU yazılımı |
| `ma1-module-sdk` | MA-CAN tanımları, modül kontrol kartı yazılımı, eklenti şablonu (açık kaynak) |
| `ma1-hardware` | Modül kontrol kartı devre şeması (açık donanım) |
| `agri-app` | Mobil uygulama + web panel |
| `agri-cloud` | Bulut servisleri |
| `agri-sim` | Gazebo dünyaları, araç ve modül modelleri |

## 5. İlk yazılım kilometre taşları

1. Gazebo'da araç modeli + skid-steer + RTK simülasyonu, kayıtlı rotayı izleme.
2. MA-CAN simülatörü: sanal bir biçme modülünün takılıp tanınması.
3. P1 donanımında teleop + MCU watchdog.
4. Kaydet/tekrarla rotası ±5 cm.
5. Fields2Cover ile planlı kapsama + modül olayları.
