/* ============================================================
   DATA PORTOFOLIO — M. Syauqi Arrobani
   File ini adalah "sumber isi" untuk index.html dan cv.html.
   Cara paling aman mengubahnya: buka editor.html, edit di sana,
   lalu klik "Simpan". Kamu juga bisa mengedit teks di file ini
   langsung (jaga tanda kutip dan koma tetap rapi).
   ============================================================ */

window.PORTFOLIO_DATA = {
  meta: {
    name: "M. Syauqi Arrobani",
    suffix: "S.T.",
    title: "R&D Engineer · Robotika, Embedded & Sistem Kendali",
    location: "Bandung, Jawa Barat",
    year: "2026",
    siteTitle: "M. Syauqi Arrobani — R&D Engineer"
  },

  contact: {
    phone: "0857-9331-1654",
    phoneRaw: "+6285793311654",
    email: "syauqikiu@gmail.com",
    instagram: "syaaquqi",
    instagramUrl: "https://instagram.com/syaaquqi",
    linkedin: "",
    github: ""
  },

  hero: {
    eyebrow: "Teknik Elektro · UIN Sunan Gunung Djati Bandung · IPK 3,34",
    headlineTop: "Hardware yang",
    headlineBottom: "siap produksi.",
    lead:
      "Saya engineer R&D di PT Monsterchip Indonesia. Saya merancang PCB, menulis firmware, memodelkan enclosure di Fusion 360, lalu menguji alatnya sampai benar-benar bekerja. Fokus saya: robotika, sistem kendali, dan IoT.",
    primaryCta: { label: "Lihat proyek", href: "#proyek" },
    secondaryCta: { label: "Lihat CV", href: "cv.html" },
    image: "assets/img/p1a.webp",
    imageCaption: "Board kontroler robot — desain & perakitan sendiri"
  },

  stats: [
    { value: "3,34", label: "IPK S1 Teknik Elektro" },
    { value: "12+", label: "Desain PCB selesai" },
    { value: "4 th", label: "Pengalaman R&D" },
    { value: "8", label: "Proyek unggulan" }
  ],

  profile: {
    eyebrow: "01 — Profil",
    heading: "Engineer yang nyaman di meja desain maupun di lapangan.",
    paragraphs: [
      "Saya lulusan S1 Teknik Elektro UIN Sunan Gunung Djati Bandung tahun 2025 dengan IPK 3,34. Selama kuliah saya sudah terbiasa mengerjakan proyek dari sisi perangkat keras: menyusun skematik, membuat layout PCB, menyolder prototipe, sampai menulis firmware yang mengendalikannya.",
      "Saat ini saya bekerja di PT Monsterchip Indonesia di tim Riset & Pengembangan, dan sejak 2025 dipercaya memimpin bidang R&D. Pekerjaan saya sehari-hari adalah mengubah kebutuhan pelanggan atau ide produk baru menjadi board yang bisa diproduksi: memilih komponen, menghitung kebutuhan daya, mendesain PCB di EasyEDA, memodelkan casing di Fusion 360, lalu menguji unitnya.",
      "Yang membedakan cara kerja saya: saya tidak berhenti di gambar desain. Saya ikut merakit, mengukur, melakukan debugging, dan memastikan alat bekerja pada kondisi nyata — termasuk saat mengajar robotika, di mana alat harus jalan dan penjelasannya harus bisa dipahami pemula."
    ],
    highlights: [
      {
        title: "Satu alur, dari awal sampai akhir",
        text: "Skematik → PCB → firmware → enclosure → uji lapangan. Saya mengerjakan seluruh rangkaian itu sendiri, sehingga keputusan desain selalu mempertimbangkan kemudahan produksi dan perakitan."
      },
      {
        title: "Berorientasi pada produk jadi",
        text: "Board saya rancang untuk bisa diproduksi, dirakit, dan diperbaiki — bukan hanya untuk terlihat bagus di gambar. Termasuk penandaan pin, proteksi, dan pemilihan konektor."
      },
      {
        title: "Bisa menjelaskan, bukan hanya mengerjakan",
        text: "Pengalaman mengajar robotika membuat saya terbiasa menerjemahkan hal teknis ke bahasa yang mudah dipahami tim non-teknis, siswa, maupun pelanggan."
      }
    ],
    process: [
      { step: "Riset kebutuhan", text: "Memahami fungsi alat, batasan daya, dan target biaya." },
      { step: "Skematik", text: "Memilih komponen dan merancang rangkaian di EasyEDA." },
      { step: "Layout PCB", text: "Menata jalur, ground plane, dan posisi konektor." },
      { step: "Firmware", text: "Menulis kontrol, pembacaan sensor, dan logika sistem." },
      { step: "Enclosure", text: "Memodelkan casing dan mounting di Fusion 360." },
      { step: "Uji & revisi", text: "Mengukur, debugging, lalu memperbaiki desain." }
    ]
  },

  skills: {
    eyebrow: "02 — Keahlian",
    heading: "Yang bisa saya kerjakan untuk tim Anda.",
    lead:
      "Dikelompokkan berdasarkan pekerjaan nyata, bukan daftar istilah. Setiap kelompok saya jelaskan singkat agar mudah dibaca tim rekrutmen.",
    groups: [
      {
        title: "Desain PCB & Elektronika",
        tool: "EasyEDA",
        blurb:
          "Merancang board dari skematik sampai file siap produksi: pemilihan komponen, layout dua layer, BOM, dan pengecekan agar mudah dirakit.",
        items: ["Skematik & layout PCB", "Pemilihan komponen & BOM", "Perhitungan daya & proteksi", "Desain untuk manufaktur (DFM)", "Soldering SMD & THT", "Pengukuran (multimeter, osiloskop)"]
      },
      {
        title: "CAD & Desain Mekanik",
        tool: "Fusion 360",
        blurb:
          "Memodelkan enclosure dan dudukan komponen yang pas dengan PCB, lalu menyiapkan file untuk cetak 3D.",
        items: ["3D modeling", "Enclosure & mounting", "Toleransi & uji fit", "3D printing (FDM)", "Gambar teknik"]
      },
      {
        title: "Embedded System & Firmware",
        tool: "C / C++",
        blurb:
          "Memprogram berbagai mikrokontroler untuk membaca sensor, menggerakkan aktuator, dan berkomunikasi dengan perangkat lain.",
        items: ["Arduino / AVR", "ESP32 / ESP8266", "STM32", "Raspberry Pi", "I2C, SPI, UART", "Integrasi sensor & aktuator"]
      },
      {
        title: "Sistem Kendali",
        tool: "PID · Fuzzy · ROS2",
        blurb:
          "Menyetel sistem agar bergerak dan menjaga nilai target secara presisi — dari motor sampai robot beroda.",
        items: ["Kontrol PID", "Logika Fuzzy", "ROS2", "Kalibrasi sensor", "Tuning & analisis respons"]
      },
      {
        title: "Otomasi Industri & PLC",
        tool: "PLC",
        blurb:
          "Merangkai panel kontrol dan menulis logika ladder untuk menjalankan mesin atau proses industri.",
        items: ["Wiring panel kontrol", "Ladder logic", "Relay & kontaktor", "Motor driver", "HMI dasar", "Troubleshooting panel"]
      },
      {
        title: "Internet of Things (IoT)",
        tool: "ESP32 · MQTT",
        blurb:
          "Menghubungkan alat ke jaringan agar bisa dipantau dan dikendalikan dari jarak jauh, termasuk pencatatan data.",
        items: ["MQTT", "WiFi & jaringan lokal", "Dashboard monitoring", "Data logging", "Kontrol jarak jauh"]
      }
    ]
  },

  experience: {
    eyebrow: "03 — Pengalaman",
    heading: "Jejak kerja dan peran yang pernah saya pegang.",
    items: [
      {
        period: "2024 — Sekarang",
        role: "R&D Engineer · Kepala Bidang R&D (sejak 2025)",
        org: "PT Monsterchip Indonesia",
        place: "Bandung",
        summary:
          "Mengembangkan produk elektronika dan robotika baru, dari riset kebutuhan sampai unit siap diuji dan diproduksi.",
        points: [
          "Memimpin tim R&D dalam pengembangan produk baru dan menjaga alur kerja dari desain sampai prototipe.",
          "Merancang PCB dan sistem kendali untuk produk robotika, otomasi, dan IoT.",
          "Menyusun dokumentasi teknis — skematik, BOM, dan panduan perakitan — agar desain mudah dilanjutkan tim produksi.",
          "Berkoordinasi dengan produksi dan pelanggan untuk memastikan desain dapat diproduksi dan sesuai kebutuhan."
        ],
        tags: ["EasyEDA", "ESP32", "STM32", "Fusion 360", "PLC"]
      },
      {
        period: "2023 — 2024",
        role: "Pengajar Robotika",
        org: "BOLABOT",
        place: "Bandung",
        summary:
          "Mengajar dasar robotika dan pemrograman mikrokontroler untuk siswa, dari merakit sampai memprogram robot.",
        points: [
          "Menyusun materi praktik yang mudah diikuti pemula.",
          "Mendampingi siswa merakit rangkaian dan melakukan troubleshooting.",
          "Melatih kemampuan menjelaskan konsep teknis secara sederhana dan terstruktur."
        ],
        tags: ["Arduino", "Robotika", "Mengajar"]
      },
      {
        period: "2022 — 2023",
        role: "Tim Riset & Pengembangan",
        org: "MYROBO Bandung",
        place: "Bandung",
        summary:
          "Terlibat dalam riset dan pengembangan perangkat robotika serta pengujian prototipe.",
        points: [
          "Merakit dan menguji prototipe perangkat robotika.",
          "Melakukan pengukuran dan troubleshooting perangkat keras.",
          "Membantu perbaikan desain berdasarkan hasil pengujian."
        ],
        tags: ["Robotika", "Prototyping", "Pengujian"]
      },
      {
        period: "2023",
        role: "Praktik Kerja Lapangan — R&D IoT",
        org: "KIREI (Kreasi Rekayasa Indonesia)",
        place: "Bandung",
        summary:
          "Membantu tim riset dan pengembangan pada proyek perangkat berbasis IoT.",
        points: [
          "Membantu perakitan dan pengujian perangkat IoT.",
          "Mendukung pengambilan data dan dokumentasi pengujian."
        ],
        tags: ["IoT", "Mikrokontroler", "Pengujian"]
      }
    ]
  },

  education: {
    eyebrow: "04 — Pendidikan",
    heading: "Latar belakang akademik.",
    items: [
      {
        period: "2021 — 2025",
        degree: "S1 Teknik Elektro",
        school: "Universitas Islam Negeri Sunan Gunung Djati Bandung",
        gpa: "3,34 / 4,00",
        detail:
          "Mempelajari sistem kendali, elektronika, instrumentasi, mikrokontroler, dan otomasi industri. Proyek perkuliahan mencakup perancangan PCB, penerapan kontrol PID dan fuzzy, serta pengembangan perangkat IoT."
      },
      {
        period: "2018 — 2021",
        degree: "SMA IT Daarul Amin",
        school: "",
        gpa: "",
        detail: ""
      }
    ]
  },

  projects: {
    eyebrow: "05 — Proyek",
    heading: "Board dan sistem yang sudah saya bangun.",
    lead:
      "Delapan proyek pilihan. Klik salah satu untuk melihat foto, peran saya, dan teknologi yang dipakai.",
    items: [
      {
        id: "all-in-one",
        title: "Board Kontroler Robot All-in-One",
        category: "Desain PCB · Robotika",
        year: "2024",
        cover: "assets/img/p1a.webp",
        images: ["assets/img/p1a.webp", "assets/img/p1b.webp", "assets/img/p1c.webp", "assets/img/p1d.webp"],
        summary:
          "Satu board yang menyatukan keypad, LCD, relay, RFID, buzzer, dan driver motor — dibuat untuk mempercepat perakitan robot dan prototipe.",
        problem:
          "Perakitan robot prototipe biasanya penuh kabel jumper. Selain rawan salah sambung, alat jadi sulit dirawat dan dipindahkan.",
        contribution: [
          "Merancang skematik dan layout PCB dua layer di EasyEDA, dengan penempatan konektor yang mudah dijangkau saat perakitan.",
          "Menyatukan modul input/output — keypad 4x4, LCD, relay, RFID, dan buzzer — ke satu board untuk mengurangi kabel.",
          "Menambahkan proteksi dan penandaan pin agar teknisi atau siswa bisa merakit tanpa salah sambung.",
          "Menguji board dengan firmware kontrol robot, lalu merevisi layout berdasarkan hasil uji."
        ],
        tech: ["EasyEDA", "PCB 2-layer", "Arduino", "ESP32", "Relay", "RFID"],
        highlight: "Mengurangi kebutuhan kabel jumper dan mempersingkat waktu perakitan prototipe."
      },
      {
        id: "h-bridge",
        title: "Modul Driver Motor DC Dual H-Bridge",
        category: "Desain PCB · Elektronika Daya",
        year: "2024",
        cover: "assets/img/p2a.webp",
        images: ["assets/img/p2a.webp", "assets/img/p2b.webp"],
        summary:
          "Modul pengendali dua motor DC dengan MOSFET daya dan heatsink, untuk robot beroda yang butuh arus besar dan arah putaran presisi.",
        problem:
          "Driver motor siap pakai di pasaran terbatas pada arus kecil, mudah panas, dan sulit dipasang pada robot dengan kebutuhan daya lebih besar.",
        contribution: [
          "Merancang jalur daya yang lebar dan posisi heatsink agar MOSFET tidak panas berlebih.",
          "Menambahkan kapasitor decoupling untuk menekan noise saat motor berhenti mendadak.",
          "Menyediakan terminal block dan header sinyal yang kompatibel dengan mikrokontroler umum.",
          "Menguji modul dengan beban motor nyata dan sinyal PWM berfrekuensi tinggi."
        ],
        tech: ["H-Bridge", "MOSFET", "PWM", "EasyEDA", "Motor DC"],
        highlight: "Dirancang untuk arus besar dengan manajemen panas yang terkontrol."
      },
      {
        id: "wifi-relay",
        title: "WiFi Relay Board 4 Kanal (ESP32)",
        category: "Desain PCB · IoT",
        year: "2025",
        cover: "assets/img/p3a.webp",
        images: ["assets/img/p3a.webp", "assets/img/p3b.webp"],
        summary:
          "Board relay empat kanal berbasis ESP32 untuk mengontrol lampu, pompa, atau peralatan listrik dari jarak jauh lewat WiFi.",
        problem:
          "Peralatan listrik di lapangan sering harus dinyalakan manual di lokasi. Dibutuhkan kontrol jarak jauh yang aman untuk beban 220V.",
        contribution: [
          "Merancang isolasi antara ESP32 dan relay agar rangkaian aman untuk beban listrik 220V.",
          "Memisahkan jalur AC dan DC pada PCB untuk mengurangi gangguan dan menjaga keselamatan.",
          "Menambahkan terminal block, LED indikator per kanal, dan tombol manual sebagai cadangan.",
          "Menulis firmware kontrol via WiFi/MQTT dan menguji switching pada beban nyata."
        ],
        tech: ["ESP32", "Relay 4-ch", "Optocoupler", "MQTT", "EasyEDA"],
        highlight: "Kontrol empat peralatan listrik dari satu board, dengan isolasi dan indikator per kanal."
      },
      {
        id: "irigasi",
        title: "Sistem Irigasi & Monitoring Nutrisi Tanaman",
        category: "Sistem · IoT · Otomasi",
        year: "2025",
        cover: "assets/img/p4a.webp",
        images: ["assets/img/p4a.webp", "assets/img/p4b.webp", "assets/img/p4c.webp"],
        summary:
          "Sistem otomatis yang memantau pH, TDS/EC, level air, suhu, dan cahaya, lalu mengaktifkan pompa sesuai setpoint. Ditenagai solar cell.",
        problem:
          "Pemberian nutrisi dan air pada tanaman biasanya manual, sehingga dosisnya tidak konsisten dan bergantung pada kehadiran orang di lokasi.",
        contribution: [
          "Merancang arsitektur sistem: sensor → kontroler → pompa, dengan catu daya solar cell 24V dan baterai 12V.",
          "Mengintegrasikan sensor pH, TDS/EC, water level, DHT11, dan LDR ke satu unit kontrol.",
          "Membuat logika kontrol untuk dosis nutrisi dan pengisian air, dengan tampilan LCD dan indikator status.",
          "Menata panel dan penempatan komponen agar tahan berada di area tanam."
        ],
        tech: ["ESP32", "Sensor pH/TDS", "Solar Cell", "Relay", "LCD", "IoT"],
        highlight: "Berjalan mandiri dengan tenaga surya dan mengatur nutrisi berdasarkan pembacaan sensor."
      },
      {
        id: "jam-digital",
        title: "Jam Digital “Hello World” — Desain Produk",
        category: "Desain Produk · Fusion 360",
        year: "2024",
        cover: "assets/img/p5a.webp",
        images: ["assets/img/p5a.webp", "assets/img/p5b.webp", "assets/img/p5c.webp"],
        summary:
          "Jam digital dengan display 7-segment dan casing custom hasil pemodelan 3D — studi desain produk dari rangkaian sampai bentuk akhir.",
        problem:
          "Produk elektronik sering berhenti di PCB telanjang. Untuk menjadi produk yang layak dijual, dibutuhkan casing yang pas dan enak dilihat.",
        contribution: [
          "Memodelkan casing di Fusion 360: sudut kemiringan layar, ruang PCB, dan jalur kabel.",
          "Merancang PCB display agar tepat dengan bukaan casing.",
          "Menyiapkan file cetak 3D dan melakukan uji fit komponen.",
          "Membuat beberapa varian warna untuk evaluasi desain."
        ],
        tech: ["Fusion 360", "3D Printing", "7-Segment", "PCB"],
        highlight: "Menggabungkan desain elektronik dan desain bentuk dalam satu produk utuh."
      },
      {
        id: "trainer",
        title: "Trainer Board Edukasi Robotika",
        category: "Desain PCB · Edukasi",
        year: "2023",
        cover: "assets/img/p6a.webp",
        images: ["assets/img/p6a.webp", "assets/img/p6b.webp", "assets/img/p6c.webp"],
        summary:
          "Papan latihan all-in-one untuk kelas robotika: keypad, LCD, relay, LED, buzzer, dan soket mikrokontroler dalam satu board yang tahan dipakai siswa.",
        problem:
          "Siswa pemula kesulitan merangkai banyak modul di breadboard. Alat peraga yang rapi membuat kelas lebih efisien dan mengurangi kerusakan komponen.",
        contribution: [
          "Merancang board yang menggabungkan banyak modul praktik dengan penandaan yang jelas.",
          "Membuat layout yang kuat dan mudah diperbaiki — konektor, soket IC, dan fuse.",
          "Menyusun urutan praktik dari input sederhana sampai kontrol aktuator.",
          "Mendampingi siswa merakit dan melakukan troubleshooting."
        ],
        tech: ["Arduino", "EasyEDA", "Keypad", "LCD", "Relay"],
        highlight: "Dipakai sebagai alat bantu belajar; mengurangi waktu persiapan praktik."
      },
      {
        id: "arc-led",
        title: "Arc LED Display Board",
        category: "Desain PCB · LED",
        year: "2025",
        cover: "assets/img/p7a.webp",
        images: ["assets/img/p7a.webp", "assets/img/p7b.webp", "assets/img/p7c.webp"],
        summary:
          "PCB melengkung dengan matriks LED untuk display dan efek cahaya, dirancang ringkas dengan konektor flex agar mudah dipasang pada frame.",
        problem:
          "Bentuk melengkung sulit dicapai dengan PCB persegi biasa, sementara tampilan LED perlu jarak antar-titik yang konsisten.",
        contribution: [
          "Merancang layout LED pada bentuk melengkung dengan jarak antar-LED yang konsisten.",
          "Mengatur jalur data dan daya agar distribusi cahaya merata.",
          "Memilih konektor flex dan titik mounting sesuai frame.",
          "Menguji program animasi LED pada board hasil produksi."
        ],
        tech: ["PCB", "LED Matrix", "EasyEDA", "Flex Connector"],
        highlight: "Bentuk custom yang mengikuti desain produk, bukan terpaku pada PCB persegi."
      },
      {
        id: "esp32-tft",
        title: "Board ESP32 dengan TFT Display",
        category: "Desain PCB · Embedded",
        year: "2024",
        cover: "assets/img/p8a.webp",
        images: ["assets/img/p8a.webp", "assets/img/p8b.webp"],
        summary:
          "Board pengembangan ESP32 dengan layar TFT, tombol, dan konektor sensor — platform cepat untuk prototipe perangkat IoT berlayar.",
        problem:
          "Prototipe IoT berlayar biasanya memakan banyak kabel dan waktu. Dibutuhkan board siap pakai agar pengujian ide bisa lebih cepat.",
        contribution: [
          "Merancang skematik ESP32 beserta rangkaian regulator dan antarmuka TFT.",
          "Menata posisi tombol, buzzer, dan header sensor agar mudah diakses.",
          "Menyiapkan firmware dasar untuk menampilkan data sensor.",
          "Menguji kestabilan daya saat WiFi dan display aktif bersamaan."
        ],
        tech: ["ESP32", "TFT", "EasyEDA", "IoT"],
        highlight: "Mempercepat pembuatan prototipe perangkat IoT yang butuh tampilan."
      }
    ]
  },

  gallery: {
    eyebrow: "06 — Galeri",
    heading: "Dokumentasi lain dari proses kerja.",
    lead: "Foto perakitan, pengujian, dan desain yang tidak masuk ke proyek unggulan.",
    items: [
      { src: "assets/img/g1.webp", w: 583, h: 467, caption: "PCB gamepad segitiga — layout & tombol" },
      { src: "assets/img/g2.webp", w: 583, h: 332, caption: "Lampu tanam dengan enclosure custom" },
      { src: "assets/img/g3.webp", w: 584, h: 706, caption: "Integrasi 3D printer untuk komponen mekanik" },
      { src: "assets/img/g4.webp", w: 471, h: 268, caption: "Uji integrasi board dengan aktuator" },
      { src: "assets/img/g5.webp", w: 532, h: 155, caption: "Board kontroler motor — sisi komponen" },
      { src: "assets/img/g6.webp", w: 532, h: 292, caption: "Shield mikrokontroler untuk pengujian" },
      { src: "assets/img/g7.webp", w: 422, h: 229, caption: "Modul ESP32 untuk prototipe IoT" },
      { src: "assets/img/g8.webp", w: 422, h: 229, caption: "Board Arduino pada prototipe awal" },
      { src: "assets/img/g9.webp", w: 583, h: 332, caption: "Board monitoring TDS & suhu" },
      { src: "assets/img/g10.webp", w: 583, h: 332, caption: "Modul sensor kualitas air" }
    ]
  },

  cv: {
    summary:
      "Sarjana Teknik Elektro (IPK 3,34) dengan pengalaman 4 tahun di riset dan pengembangan perangkat robotika, IoT, dan otomasi. Terbiasa menangani proyek dari skematik, desain PCB di EasyEDA, firmware mikrokontroler, sampai enclosure di Fusion 360 dan pengujian lapangan. Saat ini memimpin bidang R&D di PT Monsterchip Indonesia.",
    projectIds: ["all-in-one", "irigasi", "jam-digital"],
    languages: [
      { name: "Bahasa Indonesia", level: "Native" },
      { name: "Bahasa Inggris", level: "Teknis — datasheet & dokumentasi" }
    ],
    tools: ["EasyEDA", "Fusion 360", "Arduino IDE", "STM32CubeIDE", "ROS2", "PLC / Ladder", "MQTT", "Git"],
    note: "Portofolio lengkap dengan foto proyek: tersedia pada tautan yang saya lampirkan."
  },

  contactSection: {
    eyebrow: "07 — Kontak",
    heading: "Terbuka untuk posisi R&D, embedded, dan otomasi.",
    lead:
      "Saya siap bergabung dan berkontribusi sejak hari pertama. Silakan hubungi saya untuk diskusi, portofolio lengkap, atau jadwal wawancara.",
    note: "Biasanya membalas dalam 1×24 jam pada hari kerja."
  },

  footer: {
    text: "Dirancang dan dibangun sendiri dengan HTML, CSS, dan JavaScript.",
    updated: "Desember 2025"
  }
};
