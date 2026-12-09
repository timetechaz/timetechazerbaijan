// Məhsul kataloqu. Yeni məhsul əlavə etmək üçün siyahıya bir sətir əlavə edin.
// cat: kateqoriya açarı (CATS-dan), name: məhsulun adı, az / en: qısa izah.
// Lazım olmayan məhsulu silmək üçün sətri silin.

const CATS = {
  kits:    { icon: '📦', az: 'Arduino dəstləri',      en: 'Arduino kits' },
  robots:  { icon: '🤖', az: 'Robot dəstləri',        en: 'Robot kits' },
  boards:  { icon: '🧠', az: 'İdarəetmə lövhələri',   en: 'Control boards' },
  sensors: { icon: '📡', az: 'Sensorlar',             en: 'Sensors' },
  motors:  { icon: '⚙️', az: 'Mühərriklər və sürücülər', en: 'Motors and drivers' },
  modules: { icon: '🧩', az: 'Modullar',              en: 'Modules' },
  power:   { icon: '🔋', az: 'Qidalanma',             en: 'Power' },
  parts:   { icon: '🔧', az: 'Aksesuarlar',           en: 'Accessories' },
};

const PRODUCTS = [
  // Arduino dəstləri
  { cat: 'kits', name: 'Arduino Uno Starter Kit', az: 'Yeni başlayanlar üçün: Uno lövhəsi, breadboard, LED-lər, sensorlar və kabellər.', en: 'For beginners: Uno board, breadboard, LEDs, sensors and wires.' },
  { cat: 'kits', name: 'Arduino Mega 2560 Kit', az: 'Böyük layihələr üçün Mega lövhəsi və geniş komponent dəsti.', en: 'Mega board and a large component set for bigger projects.' },
  { cat: 'kits', name: 'Arduino Nano Kit', az: 'Kompakt layihələr üçün Nano lövhəsi və əsas komponentlər.', en: 'Nano board and basic parts for compact projects.' },
  { cat: 'kits', name: '37 in 1 Sensor Kit', az: '37 müxtəlif sensor modulu bir qutuda.', en: '37 different sensor modules in one box.' },
  { cat: 'kits', name: 'ESP32 IoT Kit', az: 'Wi-Fi və Bluetooth ilə IoT layihələri üçün dəst.', en: 'Kit for IoT projects with Wi-Fi and Bluetooth.' },

  // Robot dəstləri
  { cat: 'robots', name: 'Mini Sumo Robot Kit', az: 'Mini Sumo yarışları üçün şassi, mühərrik, sensor və bıçaq.', en: 'Chassis, motors, sensors and blade for Mini Sumo contests.' },
  { cat: 'robots', name: 'Line Follower Robot Kit', az: 'Sürətli xətt izləyən robot üçün tam dəst.', en: 'Complete kit for a fast line-following robot.' },
  { cat: 'robots', name: 'Smart Robot Car 2WD', az: 'İki təkərli, maneədən qaçan və xətt izləyən robot maşın.', en: 'Two-wheel robot car: obstacle avoiding and line following.' },
  { cat: 'robots', name: 'Smart Robot Car 4WD', az: 'Dörd təkərli, Bluetooth ilə idarə olunan robot maşın.', en: 'Four-wheel robot car with Bluetooth control.' },
  { cat: 'robots', name: 'RoboSoccer Robot Kit', az: 'Robot futbolu üçün çevik robot dəsti.', en: 'Agile robot kit for robot soccer.' },
  { cat: 'robots', name: 'Robotic Arm Kit (4 DOF)', az: 'Servo mühərrikli 4 oxlu robot qol.', en: '4-axis robot arm driven by servos.' },
  { cat: 'robots', name: 'Bipedal Robot Kit', az: 'Yeriyən və rəqs edən iki ayaqlı robot.', en: 'Two-legged robot that walks and dances.' },

  // İdarəetmə lövhələri
  { cat: 'boards', name: 'Arduino Uno R3', az: 'Ən populyar mikrokontroller lövhəsi (ATmega328P).', en: 'The most popular microcontroller board (ATmega328P).' },
  { cat: 'boards', name: 'Arduino Nano', az: 'Kiçik ölçülü, breadboard-a uyğun lövhə.', en: 'Small, breadboard-friendly board.' },
  { cat: 'boards', name: 'Arduino Mega 2560', az: '54 rəqəmsal girişi olan güclü lövhə.', en: 'Powerful board with 54 digital pins.' },
  { cat: 'boards', name: 'Arduino Pro Mini', az: 'Robotlar üçün çox kiçik və yüngül lövhə.', en: 'Very small, light board for robots.' },
  { cat: 'boards', name: 'Arduino Leonardo', az: 'USB klaviatura/siçan kimi işləyə bilən lövhə.', en: 'Board that can act as a USB keyboard/mouse.' },
  { cat: 'boards', name: 'ESP32 DevKit', az: 'Wi-Fi + Bluetooth, iki nüvəli güclü lövhə.', en: 'Dual-core board with Wi-Fi + Bluetooth.' },
  { cat: 'boards', name: 'ESP8266 NodeMCU', az: 'Wi-Fi ilə ucuz IoT lövhəsi.', en: 'Low-cost IoT board with Wi-Fi.' },
  { cat: 'boards', name: 'Raspberry Pi Pico', az: 'RP2040 çipli, MicroPython dəstəkli lövhə.', en: 'RP2040 board with MicroPython support.' },
  { cat: 'boards', name: 'Raspberry Pi 5', az: 'Süni intellekt və görüntü emalı üçün mini kompüter.', en: 'Mini computer for AI and image processing.' },
  { cat: 'boards', name: 'STM32 Blue Pill', az: 'Sürətli 32-bit ARM mikrokontroller lövhəsi.', en: 'Fast 32-bit ARM microcontroller board.' },
  { cat: 'boards', name: 'Sensor Shield v5', az: 'Uno üçün sensor və servo qoşma lövhəsi.', en: 'Sensor and servo expansion shield for Uno.' },

  // Sensorlar
  { cat: 'sensors', name: 'HC-SR04', az: 'Ultrasəs məsafə sensoru (2–400 sm).', en: 'Ultrasonic distance sensor (2–400 cm).' },
  { cat: 'sensors', name: 'TCRT5000', az: 'İnfraqırmızı xətt sensoru.', en: 'Infrared line sensor.' },
  { cat: 'sensors', name: 'QTR-8 Line Sensor Array', az: '8 kanallı xətt sensoru — Line Follower üçün.', en: '8-channel line sensor array for line followers.' },
  { cat: 'sensors', name: 'Sharp IR Distance Sensor', az: 'Analoq infraqırmızı məsafə sensoru — Mini Sumo üçün.', en: 'Analog IR distance sensor for Mini Sumo.' },
  { cat: 'sensors', name: 'VL53L0X ToF', az: 'Lazer məsafə sensoru, yüksək dəqiqlik.', en: 'Laser time-of-flight distance sensor.' },
  { cat: 'sensors', name: 'MPU6050', az: 'Giroskop və akselerometr (6 ox).', en: 'Gyroscope and accelerometer (6 axis).' },
  { cat: 'sensors', name: 'IR Obstacle Sensor', az: 'Maneə aşkarlayan infraqırmızı sensor.', en: 'Infrared obstacle detection sensor.' },
  { cat: 'sensors', name: 'TCS3200 Color Sensor', az: 'Rəng tanıma sensoru.', en: 'Colour recognition sensor.' },
  { cat: 'sensors', name: 'DHT11 / DHT22', az: 'Temperatur və rütubət sensoru.', en: 'Temperature and humidity sensor.' },
  { cat: 'sensors', name: 'HC-SR501 PIR', az: 'Hərəkət sensoru.', en: 'Motion sensor.' },
  { cat: 'sensors', name: 'LDR Light Sensor', az: 'İşıq səviyyəsi sensoru.', en: 'Light level sensor.' },
  { cat: 'sensors', name: 'Sound Sensor', az: 'Səs səviyyəsi sensoru.', en: 'Sound level sensor.' },
  { cat: 'sensors', name: 'Flame Sensor', az: 'Alov aşkarlayan sensor.', en: 'Flame detection sensor.' },
  { cat: 'sensors', name: 'Soil Moisture Sensor', az: 'Torpaq nəmliyi sensoru — ağıllı bağ layihələri üçün.', en: 'Soil moisture sensor for smart garden projects.' },
  { cat: 'sensors', name: 'MQ-2 Gas Sensor', az: 'Qaz və tüstü sensoru.', en: 'Gas and smoke sensor.' },

  // Mühərriklər və sürücülər
  { cat: 'motors', name: 'N20 Micro Gear Motor', az: 'Mini Sumo və Line Follower üçün kiçik reduktorlu mühərrik.', en: 'Small geared motor for Mini Sumo and line followers.' },
  { cat: 'motors', name: 'TT Gear Motor', az: 'Robot maşınlar üçün sarı reduktorlu mühərrik.', en: 'Yellow geared motor for robot cars.' },
  { cat: 'motors', name: 'JGA25-370 Gear Motor', az: 'Güclü metal reduktorlu DC mühərrik.', en: 'Strong DC motor with metal gearbox.' },
  { cat: 'motors', name: 'SG90 Micro Servo', az: '9 qramlıq kiçik servo mühərrik.', en: '9 g micro servo motor.' },
  { cat: 'motors', name: 'MG996R Servo', az: 'Metal dişli, yüksək güclü servo.', en: 'High-torque servo with metal gears.' },
  { cat: 'motors', name: '28BYJ-48 + ULN2003', az: 'Addım mühərriki və sürücü lövhəsi.', en: 'Stepper motor with driver board.' },
  { cat: 'motors', name: 'NEMA 17 Stepper', az: '3D printer və CNC üçün addım mühərriki.', en: 'Stepper motor for 3D printers and CNC.' },
  { cat: 'motors', name: 'L298N Motor Driver', az: 'İki DC mühərrik üçün sürücü.', en: 'Driver for two DC motors.' },
  { cat: 'motors', name: 'TB6612FNG Motor Driver', az: 'Kiçik və səmərəli mühərrik sürücüsü — yarış robotları üçün.', en: 'Small, efficient driver for competition robots.' },
  { cat: 'motors', name: 'DRV8833 Motor Driver', az: 'Aşağı gərginlikli ikiqat mühərrik sürücüsü.', en: 'Low-voltage dual motor driver.' },
  { cat: 'motors', name: 'A4988 Stepper Driver', az: 'Addım mühərriki sürücüsü.', en: 'Stepper motor driver.' },
  { cat: 'motors', name: 'PCA9685 Servo Driver', az: '16 kanallı servo idarəetmə lövhəsi.', en: '16-channel servo controller.' },

  // Modullar
  { cat: 'modules', name: 'HC-05 Bluetooth', az: 'Robotu telefondan idarə etmək üçün Bluetooth modulu.', en: 'Bluetooth module to control robots from a phone.' },
  { cat: 'modules', name: 'nRF24L01', az: 'Simsiz radio rabitə modulu.', en: 'Wireless radio module.' },
  { cat: 'modules', name: 'RC522 RFID', az: 'Kart oxuyucu RFID modulu.', en: 'RFID card reader module.' },
  { cat: 'modules', name: 'Relay Module', az: '1/2/4 kanallı rele modulu.', en: '1/2/4-channel relay module.' },
  { cat: 'modules', name: 'LCD 16x2 I2C', az: 'I2C adapterli mətn ekranı.', en: 'Character display with I2C adapter.' },
  { cat: 'modules', name: 'OLED 0.96"', az: 'Kiçik, parlaq qrafik ekran.', en: 'Small, bright graphic display.' },
  { cat: 'modules', name: 'MAX7219 8x8 Matrix', az: 'LED matris ekran.', en: 'LED matrix display.' },
  { cat: 'modules', name: 'DS3231 RTC', az: 'Dəqiq real vaxt saatı modulu.', en: 'Precise real-time clock module.' },
  { cat: 'modules', name: 'Micro SD Module', az: 'Məlumatları kartda saxlamaq üçün.', en: 'Store data on a memory card.' },
  { cat: 'modules', name: 'Keypad 4x4', az: 'Membran klaviatura.', en: 'Membrane keypad.' },
  { cat: 'modules', name: 'Joystick Module', az: 'İki oxlu joystick.', en: 'Two-axis joystick.' },
  { cat: 'modules', name: 'Buzzer', az: 'Aktiv / passiv səs siqnalı.', en: 'Active / passive buzzer.' },

  // Qidalanma
  { cat: 'power', name: '18650 Li-ion Battery', az: 'Yenidən doldurulan 3.7V batareya.', en: 'Rechargeable 3.7 V battery.' },
  { cat: 'power', name: 'LiPo 2S / 3S Battery', az: 'Yarış robotları üçün yüngül və güclü batareya.', en: 'Light, powerful battery for competition robots.' },
  { cat: 'power', name: 'Battery Holder', az: '18650 və AA batareya yuvaları.', en: '18650 and AA battery holders.' },
  { cat: 'power', name: 'LM2596 Step-Down', az: 'Gərginliyi azaldan çevirici.', en: 'Step-down voltage converter.' },
  { cat: 'power', name: 'MT3608 Step-Up', az: 'Gərginliyi artıran çevirici.', en: 'Step-up voltage converter.' },
  { cat: 'power', name: 'TP4056 Charger', az: 'Li-ion batareya doldurma modulu.', en: 'Li-ion battery charging module.' },

  // Aksesuarlar
  { cat: 'parts', name: 'Breadboard', az: 'Lehimsiz prototip lövhəsi (400 / 830 nöqtə).', en: 'Solderless prototyping board (400 / 830 points).' },
  { cat: 'parts', name: 'Jumper Wires', az: 'Kişi-kişi, kişi-qadın, qadın-qadın kabellər.', en: 'Male-male, male-female, female-female wires.' },
  { cat: 'parts', name: 'Robot Wheels', az: 'Müxtəlif ölçülü təkərlər və silikon şinlər.', en: 'Wheels and silicone tyres in various sizes.' },
  { cat: 'parts', name: 'Caster Wheel', az: 'Robotlar üçün dayaq (kürəli) təkər.', en: 'Ball caster wheel for robots.' },
  { cat: 'parts', name: 'Robot Chassis', az: '2WD / 4WD akril və metal şassilər.', en: '2WD / 4WD acrylic and metal chassis.' },
  { cat: 'parts', name: 'LED & Resistor Set', az: 'Rəngli LED-lər və rezistorlar dəsti.', en: 'Set of coloured LEDs and resistors.' },
  { cat: 'parts', name: 'Soldering Kit', az: 'Lehim aparatı və aksesuarları.', en: 'Soldering iron and accessories.' },
  { cat: 'parts', name: 'Digital Multimeter', az: 'Gərginlik, cərəyan və müqavimət ölçən cihaz.', en: 'Measures voltage, current and resistance.' },
];
