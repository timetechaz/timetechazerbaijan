// Məhsul kataloqu (Robotiks satış siyahısından).
// Yeni məhsul: siyahıya bir sətir əlavə edin, şəklini img/products/ qovluğuna qoyun.
// img və price olmaya da bilər: onda ikon və "Qiymət üçün yazın" göstərilir.
// cat: kateqoriya açarı (CATS-dan), img: şəkil faylı, price: satış qiyməti (AZN),
// name: ad, az / en: qısa izah.

const CATS = {
  kits:    { icon: '📦', az: 'Arduino və starter kitlər', en: 'Arduino & starter kits' },
  boards:  { icon: '🧠', az: 'Lövhələr',                  en: 'Boards' },
  iot:     { icon: '📶', az: 'IoT modulları',             en: 'IoT modules' },
  motors:  { icon: '⚙️', az: 'Motorlar və servolar',      en: 'Motors & servos' },
  sensors: { icon: '📡', az: 'Modullar və sensorlar',     en: 'Modules & sensors' },
  robots:  { icon: '🤖', az: 'Robot dəstləri',            en: 'Robot kits' },
  drone:   { icon: '🚁', az: 'Dron hissələri',            en: 'Drone parts' },
  tools:   { icon: '🛠️', az: 'Alətlər',                   en: 'Tools' },
};

const PRODUCTS = [
  // Arduino və starter kitlər
  { cat: 'kits', img: 'p01', price: 36.86, name: 'LAFVIN Basic Starter Kit (Arduino Uno R3)', az: 'Uno R3 lövhəsi, komponentlər və təlimatla əsas başlanğıc dəsti.', en: 'Basic starter set with Uno R3 board, components and tutorial.' },
  { cat: 'kits', img: 'p02', price: 62.56, name: 'KUONGSHUN Super Starter Kit (Arduino UNO)', az: 'Breadboard, 1602 IIC ekran, kabellər, R3 lövhəsi və təlimat.', en: 'Breadboard, 1602 IIC display, jumper wires, R3 board and tutorial.' },
  { cat: 'kits', img: 'p03', price: 93.50, name: 'Robotlinking Starter Kit (Arduino UNO R3)', az: 'Təlimatlı geniş başlanğıc dəsti.', en: 'Comprehensive starter kit with tutorial.' },
  { cat: 'kits', img: 'p04', price: 59.84, name: 'Robotlinking Super RFID Learning Starter Kit', az: 'RFID modulu daxil olmaqla öyrənmə dəsti.', en: 'Learning kit including an RFID module.' },
  { cat: 'kits', img: 'p05', price: 41.14, name: '45 in 1 Sensor Modules Kit', az: '45 müxtəlif sensor modulu qutuda.', en: '45 different sensor modules in a box.' },
  { cat: 'kits', img: 'p06', price: 5.54, name: '6-in-1 Educational Robotics Kit for Kids', az: 'Uşaqlar üçün 6 fərqli robot yığmaq imkanı verən təhsil dəsti.', en: 'Educational kit to build 6 different robots, for kids.' },
  { cat: 'kits', img: 'p07', price: 8.67, name: 'DIY STEM Electric Spider Robot Kit', az: 'Yığılan elektrik hörümçək robot — STEM dəsti.', en: 'Build-your-own electric spider robot — STEM kit.' },

  // Lövhələr
  { cat: 'boards', img: 'p08', price: 56.10, name: 'UNO R3 ATmega328P / CH340 Development Board Kit', az: 'UNO R3 lövhəsi və əlavə komponentlərlə dəst.', en: 'UNO R3 board set with extra components.' },
  { cat: 'boards', img: 'p09', price: 7.07, name: 'Robotlinking Nano V3.0 (CH340 / ATmega328P)', az: 'Kompakt, breadboard-a uyğun Nano lövhəsi.', en: 'Compact, breadboard-friendly Nano board.' },
  { cat: 'boards', img: 'p12', price: 24.58, name: 'Seeed Studio XIAO RP2040', az: 'Çox kiçik ölçülü RP2040 lövhəsi.', en: 'Tiny RP2040 development board.' },

  // IoT modulları
  { cat: 'iot', img: 'p10', price: 13.36, name: 'ESP32 Development Board (WiFi / BLE, Dual-Core)', az: 'Wi-Fi və Bluetooth ilə iki nüvəli lövhə.', en: 'Dual-core board with Wi-Fi and Bluetooth.' },
  { cat: 'iot', img: 'p11', price: 21.39, name: 'ESP32-CAM WiFi Camera Module (OV2640)', az: 'Kameralı Wi-Fi modulu — görüntü layihələri üçün.', en: 'Wi-Fi module with camera for vision projects.' },
  { cat: 'iot', img: 'p13', price: 22.44, name: 'Seeed Studio XIAO ESP32C3', az: 'Wi-Fi/BLE ilə çox kiçik ESP32-C3 lövhəsi.', en: 'Tiny ESP32-C3 board with Wi-Fi/BLE.' },
  { cat: 'iot', name: 'ESP8266 NodeMCU (CP2102)', az: 'Wi-Fi ilə ucuz və populyar IoT lövhəsi.', en: 'Low-cost, popular Wi-Fi IoT board.' },
  { cat: 'iot', name: 'ESP-01 / ESP-01S Wi-Fi Module', az: 'Arduino-ya Wi-Fi əlavə edən kiçik modul.', en: 'Tiny module that adds Wi-Fi to Arduino.' },
  { cat: 'iot', name: 'Wemos D1 Mini', az: 'Kompakt ESP8266 Wi-Fi lövhəsi.', en: 'Compact ESP8266 Wi-Fi board.' },
  { cat: 'iot', name: 'ESP32-S3 DevKit', az: 'Süni intellekt və kamera layihələri üçün güclü ESP32-S3.', en: 'Powerful ESP32-S3 for AI and camera projects.' },
  { cat: 'iot', name: 'SIM800L GSM/GPRS Module', az: 'SMS, zəng və mobil internet üçün GSM modulu.', en: 'GSM module for SMS, calls and mobile data.' },
  { cat: 'iot', name: 'SX1278 LoRa Module (433 MHz)', az: 'Kilometrlərlə uzaq məsafəli simsiz rabitə.', en: 'Long-range wireless link over kilometres.' },
  { cat: 'iot', name: 'nRF24L01+ 2.4 GHz Module', az: 'Robotlar arasında sürətli radio rabitə.', en: 'Fast radio link between robots.' },
  { cat: 'iot', name: 'HC-05 Bluetooth Module', az: 'Robotu telefondan idarə etmək üçün Bluetooth.', en: 'Bluetooth to control robots from a phone.' },
  { cat: 'iot', name: 'NEO-6M GPS Module', az: 'Məkan izləmə layihələri üçün GPS.', en: 'GPS for location-tracking projects.' },
  { cat: 'iot', name: 'W5500 Ethernet Module', az: 'Kabelli internet bağlantısı modulu.', en: 'Wired Ethernet connection module.' },
  { cat: 'iot', name: 'Wi-Fi Relay Module (ESP8266)', az: 'Cihazları internetdən yandırıb-söndürmək üçün rele.', en: 'Relay to switch devices over the internet.' },
  { cat: 'iot', name: 'DHT22 Temperature & Humidity Sensor', az: 'Ağıllı ev üçün temperatur və rütubət sensoru.', en: 'Temperature and humidity sensor for smart homes.' },
  { cat: 'iot', name: 'BME280 Environmental Sensor', az: 'Temperatur, rütubət və təzyiq sensoru.', en: 'Temperature, humidity and pressure sensor.' },

  // Motorlar və servolar
  { cat: 'motors', img: 'p14', price: 2.45, name: 'SG90 9G Micro Servo', az: '9 qramlıq mikro servo motor.', en: '9 g micro servo motor.' },
  { cat: 'motors', img: 'p15', price: 5.44, name: 'MG90S / SG90 9G Micro Servo', az: 'Metal (MG90S) və plastik (SG90) dişli mikro servo.', en: 'Micro servo with metal (MG90S) or plastic (SG90) gears.' },
  { cat: 'motors', img: 'p16', price: 6.26, name: 'MG996R High-Torque Digital Servo', az: 'Yüksək torklu rəqəmsal servo motor.', en: 'High-torque digital servo motor.' },
  { cat: 'motors', img: 'p17', price: 2.18, name: 'TT Motor + Wheel Set', az: 'Robot maşınlar üçün TT motor və təkər dəsti.', en: 'TT motor and wheel set for robot cars.' },
  { cat: 'motors', img: 'p18', price: 12.27, name: 'HPCB N30 Micro Metal Gear Motor 12V', az: 'Metal reduktorlu mikro motor. 100 / 500 / 1000 / 1500 RPM variantları.', en: 'Micro metal gear motor. 100 / 500 / 1000 / 1500 RPM options.' },
  { cat: 'motors', img: 'p22', price: 6.66, name: 'N20 / N30 Mini Metal Gear Motor 12V (no encoder)', az: 'Enkodersiz mini reduktorlu motor. 100 / 500 / 1000 / 1500 RPM variantları.', en: 'Mini gear motor without encoder. 100 / 500 / 1000 / 1500 RPM options.' },

  // Modullar və sensorlar
  { cat: 'sensors', img: 'p26', price: 3.50, name: 'TB6612FNG Motor Driver Module', az: 'Kiçik və səmərəli ikiqat motor sürücüsü.', en: 'Small, efficient dual motor driver.' },
  { cat: 'sensors', img: 'p27', price: 4.11, name: 'Robotlinking L293D Motor Driver Shield', az: 'Arduino üçün motor sürücü shield-i.', en: 'Motor driver shield for Arduino.' },
  { cat: 'sensors', img: 'p28', price: 1.50, name: 'Robotlinking LM2596S DC-DC Step-Down Module', az: 'Gərginliyi azaldan tənzimlənən çevirici.', en: 'Adjustable step-down voltage converter.' },
  { cat: 'sensors', img: 'p29', price: 4.11, name: '5-Way TCRT5000 Line Tracking Sensor', az: '5 kanallı xətt izləmə sensoru — Line Follower üçün.', en: '5-channel line tracking sensor for line followers.' },
  { cat: 'sensors', img: 'p30', price: 6.63, name: 'E18-D50NK IR Photoelectric Sensor', az: 'Tənzimlənən infraqırmızı maneə sensoru.', en: 'Adjustable infrared obstacle sensor.' },
  { cat: 'sensors', img: 'p31', price: 26.18, name: 'FS80NK IR Photoelectric Sensor', az: 'İnfraqırmızı fotoelektrik sensor — Mini Sumo üçün.', en: 'Infrared photoelectric sensor for Mini Sumo.' },
  { cat: 'sensors', img: 'p32', price: 27.98, name: 'FS50NK / FS80NK Diffuse IR Sensor', az: 'Diffuz infraqırmızı məsafə sensoru.', en: 'Diffuse infrared distance sensor.' },
  { cat: 'sensors', img: 'p33', price: 13.33, name: 'GY-9250 / MPU-9250 9-Axis IMU', az: '9 oxlu giroskop, akselerometr və maqnitometr.', en: '9-axis gyroscope, accelerometer and magnetometer.' },
  { cat: 'sensors', img: 'p34', price: 14.45, name: 'GY-31 TCS230 / TCS3200 Color Sensor', az: 'Rəng tanıma sensoru.', en: 'Colour recognition sensor.' },
  { cat: 'sensors', img: 'p35', price: 31.42, name: 'GY-906 MLX90614 IR Temperature Sensor', az: 'Təmassız infraqırmızı temperatur sensoru.', en: 'Non-contact infrared temperature sensor.' },

  // Robot dəstləri
  { cat: 'robots', img: 'p36', price: 9.08, name: 'DIY D2-1 Intelligent Line Tracking Car Kit', az: 'Xətt izləyən robot maşın — yığmaq üçün dəst.', en: 'Line-following robot car — build-it-yourself kit.' },
  { cat: 'robots', img: 'p37', price: 9.62, name: 'Robotlinking 2WD Smart Robot Car Chassis Kit', az: 'İki təkərli robot maşın şassisi.', en: 'Two-wheel robot car chassis.' },
  { cat: 'robots', img: 'p38', price: 18.70, name: 'Robotlinking 4WD Smart Robot Car Chassis Kit', az: 'Dörd təkərli robot maşın şassisi.', en: 'Four-wheel robot car chassis.' },
  { cat: 'robots', img: 'p39', price: 216.89, name: 'ACEBOTT ESP32 Robotic Arm Car Kit', az: 'ESP32 ilə idarə olunan robot qollu maşın.', en: 'ESP32-controlled car with robotic arm.' },
  { cat: 'robots', img: 'p40', price: 287.95, name: 'ACEBOTT ESP32 Mecanum Wheel Robot Car', az: 'Mecanum təkərli, joystick pultlu robot maşın.', en: 'Mecanum-wheel robot car with joystick remote.' },
  { cat: 'robots', img: 'p41', price: 192.10, name: 'LAFVIN ESP32 Camera Smart Car Kit', az: 'ESP32 kameralı tam versiya robot maşın dəsti.', en: 'Full-version smart car kit with ESP32 camera.' },

  // Dron hissələri
  { cat: 'drone', img: 'p42', price: 31.79, name: 'A2212 2200KV Brushless Motor + 30A ESC + 8045 Propellers', az: 'Fırçasız motor, 30A ESC və pervane dəsti.', en: 'Brushless motor, 30A ESC and propeller set.' },
  { cat: 'drone', img: 'p43', price: 51.99, name: 'A2212 Brushless Motor 930KV–2700KV', az: 'Müxtəlif KV variantlarında fırçasız motor.', en: 'Brushless motor in several KV options.' },
  { cat: 'drone', img: 'p44', price: 108.09, name: 'CADDX Ratel 2 V2 1200TVL FPV Camera', az: 'FPV dronlar üçün kamera.', en: 'Camera for FPV drones.' },
  { cat: 'drone', img: 'p45', price: 75.92, name: 'FPV VTX 1.2GHz 800mW Video Transmitter', az: 'FPV video ötürücü.', en: 'FPV video transmitter.' },
  { cat: 'drone', img: 'p46', price: 112.20, name: 'BrotherHobby LPD 2806.5 Long-Range Motor (CW)', az: 'Uzaq məsafəli dronlar üçün fırçasız motor.', en: 'Brushless motor for long-range drones.' },

  // Alətlər
  { cat: 'tools', img: 'p47', price: 93.50, name: 'Soldering Station', az: 'Rəqəmsal ekranlı lehim stansiyası.', en: 'Soldering station with digital display.' },
  { cat: 'tools', img: 'p48', price: 4.25, name: 'Adjustable Temperature Soldering Iron 60W', az: 'Temperaturu tənzimlənən lehim aparatı.', en: 'Soldering iron with adjustable temperature.' },
  { cat: 'tools', img: 'p49', price: 33.25, name: 'Precision Screwdriver Set', az: 'Maqnitli uclu dəqiq vint açan dəsti.', en: 'Precision screwdriver set with magnetic bits.' },
  { cat: 'tools', img: 'p50', price: 28.90, name: 'UNI-T UT33D+ Digital Multimeter', az: 'Rəqəmsal multimetr.', en: 'Digital multimeter.' },
];
