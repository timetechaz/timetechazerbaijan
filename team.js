// Komanda üzvləri. Siyahı boş olanda "Komanda" bölməsi saytda görünmür.
// photo: img/team/ içindəki portret. role/spec: vəzifə və ixtisas. tags: bacarıqlar.
// now: hazırda işlədiyi yer.
// az / en: qısa təqdimat. motto: şəxsi şüar. tt: TimeTech-dəki rolu.
// sections: "Ətraflı" pəncərəsindəki bölmələr. Bölmə açarları script.js-dəki TEAM_SECTIONS-dədir.
// Bənd sadə mətn ola bilər (hər iki dildə eyni) və ya [az, en] cütü.

const TEAM = [
  {
    name: 'Məhəmməd Məmmədov',
    photo: 'mehemmed-memmedov.jpg',
    role: 'Technology Project Manager',
    spec: 'Electronics Engineer · Robotics Hardware Specialist',
    tags: ['Robotics', 'Electronics', 'Hardware', 'Embedded Systems', 'Project Management'],
    az: 'Elektronika və robototexnika sahəsində praktiki mühəndislik təcrübəsini layihə idarəetməsi ilə birləşdirərək ideyadan prototipə, prototipdən isə real işlək texnologiyaya qədər inkişaf prosesini idarə edir.',
    en: 'Combines hands-on engineering experience in electronics and robotics with project management, leading development from idea to prototype and from prototype to real, working technology.',
    now: 'Asterias Training and Development Center — Project Manager',
    motto: ['İdeyadan işlək texnologiyaya', 'From idea to working technology'],
    tt: [
      'Robototexnika, elektronika, hardware və embedded sistemlər üzrə layihələrin texniki inkişafını, prototipləşdirmə, test, yarış hazırlığı və komanda koordinasiyası proseslərini idarə edir.',
      'Leads the technical development of robotics, electronics, hardware and embedded projects, along with prototyping, testing, competition preparation and team coordination.',
    ],
    sections: [
      { k: 'edu', items: [
        ['UNEC — Elektrik və Elektronika Mühəndisliyi — 2020–2024', 'UNEC — Electrical and Electronics Engineering — 2020–2024'],
        ['AzTU — Elektrik Nəqliyyatı — 2024–2026', 'AzTU — Electric Transport — 2024–2026'],
      ] },
      { k: 'exp', items: [
        'Asterias Training and Development Center — Project Manager',
        ['TimeTech Azerbaijan — Project Manager / Layihə rəhbəri', 'TimeTech Azerbaijan — Project Manager'],
        'Train Brain Center — Head Robotics Mentor',
        ['SUMAKS Technologies — Elektronika mühəndisi', 'SUMAKS Technologies — Electronics Engineer'],
        ['Hədəf STEAM Liseyi — Texnologiya müəllimi', 'Hədəf STEAM Lyceum — Technology Teacher'],
      ] },
      { k: 'cert', items: [
        ['Code&More — Peşəkar Elektronika Mühəndisliyi — 2022–2023', 'Code&More — Professional Electronics Engineering — 2022–2023'],
        ['Texnolab — Peşəkar Elektronika Mühəndisliyi — 2022–2023', 'Texnolab — Professional Electronics Engineering — 2022–2023'],
        'Code&More — Advanced PCB Design — 2024',
      ] },
      { k: 'comp', items: [
        'TEKNOFEST 2022 — Karabakh AgroDrone — Finalist',
        'TEKNOFEST 2023 — Azerbaijan Agrobot — Finalist',
        'FRC 2024–2025 — Technical Mentorship',
        'FTC 2024–2025 — Technical Mentorship — Think Award',
        ['INFOMATRIX World Final 2026 — 6 robototexnika komandasına mentorluq, Dünya finalında 3-cü yer nəticələri',
         'INFOMATRIX World Final 2026 — mentoring 6 robotics teams, 3rd place results at the World Final'],
      ] },
    ],
  },
  {
    name: 'Rəsul Rəhimli',
    photo: 'resul-rehimli.jpg',
    role: 'Hardware Design Engineer',
    spec: 'Electronics · Embedded Systems · IoT',
    tags: ['PCB Design', 'Embedded Systems', 'IoT', 'Arduino & STM32', 'Hardware Design'],
    now: 'Avicom — Hardware Design Engineer',
    az: 'Elektronika, Hardware Design, PCB Design, Embedded Systems, IoT və Smart Controller texnologiyaları üzrə ixtisaslaşmış mühəndis.',
    en: 'Engineer specialised in electronics, hardware design, PCB design, embedded systems, IoT and smart controller technologies.',
    tt: [
      'Hardware • Electronics • IoT — ideyaların elektronika və hardware mərhələsindən işlək texnologiyaya çevrilməsində mühəndislik həlləri üzərində çalışır.',
      'Hardware • Electronics • IoT — works on engineering solutions that take ideas from the electronics and hardware stage to working technology.',
    ],
    sections: [
      { k: 'spec', items: [
        'Hardware & PCB Design',
        'IoT & Smart Controller Systems',
        'Electronics Manufacturing',
        'Prototyping & Testing',
        'SMD / Pick & Place',
      ] },
      { k: 'pub', items: [
        ['“A-dan Z-yə Arduino” kitabının müəllifi', 'Author of the book “A-dan Z-yə Arduino” (Arduino from A to Z)'],
      ] },
      { k: 'eduDev', items: [
        ['Elektronika • Telekommunikasiya • Radiotexnika', 'Electronics • Telecommunications • Radio Engineering'],
        ['Code and More — Təqaüd Proqramı', 'Code and More — Scholarship Programme'],
      ] },
    ],
  },
  {
    name: 'Əhməd Bayraqdarov',
    photo: 'ehmed-bayraqdarov.jpg',
    role: 'Mechatronics & Robotics Engineer',
    spec: '3D CAD & Robotics Specialist',
    tags: ['3D CAD', 'Robotics', 'Mechatronics', 'Electronics', 'System Integration'],
    az: 'Mexatronika və robototexnika sahəsində mexaniki dizayn, elektronika və embedded sistemləri birləşdirərək robotların ideyadan 3D modelləşdirmə, prototipləşdirmə və test mərhələlərinə qədər hazırlanması üzrə fəaliyyət göstərir.',
    en: 'Works in mechatronics and robotics, bringing together mechanical design, electronics and embedded systems to take robots from idea through 3D modelling and prototyping to testing.',
    motto: ['Dizayndan işlək robot sisteminə', 'From design to a working robot system'],
    tt: [
      '3D CAD • Robotics • Mechatronics — mexaniki dizayn, 3D modelləşdirmə, elektronika və robot sistemlərinin inteqrasiyası üzərində çalışaraq ideyaların işlək robot sistemlərinə çevrilməsində iştirak edir.',
      '3D CAD • Robotics • Mechatronics — works on mechanical design, 3D modelling, electronics and robot system integration, helping turn ideas into working robot systems.',
    ],
    sections: [
      { k: 'focus', items: [
        'SolidWorks & 3D CAD', 'Mechanical Design', 'Robotics Systems', 'Arduino & Electronics',
        'PCB / KiCad', 'Sensors & Actuators', 'System Integration', 'UAV Systems',
      ] },
      { k: 'edu', items: [
        ['ADNSU — Mexatronika və Robototexnika Mühəndisliyi — 2018–2022', 'ADNSU — Mechatronics and Robotics Engineering — 2018–2022'],
        ['AzTU — Robototexnika və Robot Sistemləri — 2022–2024', 'AzTU — Robotics and Robot Systems — 2022–2024'],
      ] },
      { k: 'exp', items: [
        ['Hədəf STEAM Liseyi — Robotics & STEM Instructor', 'Hədəf STEAM Lyceum — Robotics & STEM Instructor'],
        'Asterias Training and Development Center — 3D Design Instructor',
        'TrainBrain — Robotics & FRC Mentor / Instructor',
      ] },
      { k: 'dev', items: [
        'Code & More — Professional Electronics Program — 2022–2023',
        'UAV Systems Training — 2025',
        'STEM Instructor — Hədəf',
      ] },
      { k: 'comp', items: [
        'TEKNOFEST 2022 — GreenTech',
        'FRC 2023 — New York City Regional',
        'FRC 2023 — Houston World Championship',
        'FRC 2024 — San Diego Regional',
      ] },
    ],
  },
  {
    name: 'Cavid Şəmiyev',
    photo: 'cavid-semiyev.jpg',
    role: 'Embedded Software Engineer',
    spec: 'IoT & Smart Systems',
    tags: ['Embedded C/C++', 'STM32 & ESP32', 'IoT Systems', 'Smart Systems', 'Microcontrollers'],
    az: 'Embedded C/C++, mikrokontrollerlər, IoT və ağıllı sistemlər üzrə ixtisaslaşmış, proqram təminatı ilə real elektron sistemlər arasında inteqrasiya yaradan mühəndis.',
    en: 'Engineer specialised in embedded C/C++, microcontrollers, IoT and smart systems, building the bridge between software and real electronic systems.',
    motto: ['Koddan ağıllı sistemə', 'From code to smart systems'],
    tt: [
      'Embedded Systems • IoT • Smart Systems — mikrokontroller proqramlaşdırılması, IoT sistemləri və hardware-software inteqrasiyası üzərində çalışaraq ağıllı elektron sistemlərin hazırlanmasına töhfə verir.',
      'Embedded Systems • IoT • Smart Systems — works on microcontroller programming, IoT systems and hardware–software integration, contributing to smart electronic systems.',
    ],
    sections: [
      { k: 'focus', items: [
        'Embedded C / C++', 'AVR • ESP32 • STM32', 'Register-Level Programming', 'IoT & Smart Automation',
        'Zigbee • MQTT • Home Assistant', 'UART • SPI • I2C • Modbus', 'Hardware & PCB Design',
      ] },
      { k: 'edu', items: [
        ['ADNSU — Elektronika, Telekommunikasiya və Radiotexnika mühəndisliyi — Bakalavr', 'ADNSU — Electronics, Telecommunications and Radio Engineering — Bachelor’s'],
        ['ADNSU — Elektronika və Avtomatika — Magistratura', 'ADNSU — Electronics and Automation — Master’s'],
      ] },
      { k: 'exp', items: [
        ['AZERCOSMOS — Elektronika mühəndisi, təcrübəçi', 'AZERCOSMOS — Electronics Engineer, intern'],
        ['CODE&MORE — Elektronika təlimçisi', 'CODE&MORE — Electronics Trainer'],
        ['INNOWAY EDUCATION CENTER — Elektronika mühəndisliyi üzrə təlimçi', 'INNOWAY EDUCATION CENTER — Electronics Engineering Trainer'],
        ['FARADAY MMC — Elektronika mühəndisi', 'FARADAY LLC — Electronics Engineer'],
      ] },
      { k: 'dev', items: [
        ['Technest Təqaüd Proqramı × Code&More — Peşəkar Elektronika Mühəndisliyi', 'Technest Scholarship × Code&More — Professional Electronics Engineering'],
        ['Technest Təqaüd Proqramı × Code&More — Peşəkar PCB Dizaynı', 'Technest Scholarship × Code&More — Professional PCB Design'],
        ['Innoway Education Center — Peşəkar STM32 Mikrokontroller Təlimi', 'Innoway Education Center — Professional STM32 Microcontroller Training'],
      ] },
      { k: 'mentor', items: [
        'Idealise 2',
        ['Dayanıqlı Şəhər Həlləri Hakatonu', 'Sustainable City Solutions Hackathon'],
        ['Gənclər və İdman Nazirliyinin layihəsi', 'Project of the Ministry of Youth and Sports'],
        'Young Climate Championships 2',
        'Baku Water Week 2024',
        'IMechE ADNSU MasterClass',
        ['CanSat Azərbaycan', 'CanSat Azerbaijan'],
      ] },
    ],
  },
];
