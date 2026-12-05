/**
 * DATA MATERI EDUKASI STROKE PADA REMAJA
 * Dikelompokkan dalam 4 Level dengan progresivitas edukatif:
 * Level 1: Pengenalan & Definisi Stroke (Apa itu stroke, otak, pembuluh darah, oksigen)
 * Level 2: Faktor Risiko Gaya Hidup Remaja (Vape, begadang, fast food, stres, rebahan)
 * Level 3: Tanda & Gejala FAST / SeGeRa Ke RS (Wajah perot, pelo, lemas separuh badan)
 * Level 4: Pencegahan & Penanganan Darurat Cepat (Golden period, 112, olahraga, gizi seimbang)
 */

const STROKE_KNOWLEDGE = {
  // ==========================================
  // TEKA-TEKI SILANG (TTS)
  // Grid berukuran konsisten dengan koordinat row & col
  // ==========================================
  tts: [
    {
      level: 1,
      title: "Normal",
      factBadge: "Otak membutuhkan pasokan aliran darah kaya oksigen tanpa henti setiap detik!",
      gridSize: 10,
      clues: [
        {
          id: "1M",
          direction: "across",
          number: 1,
          row: 3,
          col: 0,
          answer: "OLAHRAGA",
          question: "Aktivitas yang dilakukan untuk menjaga kebugaran tubuh disebut?",
          explanation: "Olahraga teratur menjaga kelenturan pembuluh darah dan menurunkan risiko stroke."
        },
        {
          id: "2T",
          direction: "down",
          number: 2,
          row: 1,
          col: 4,
          answer: "STROKE",
          question: "Penyakit akibat gangguan aliran darah ke otak disebut?",
          explanation: "Stroke terjadi ketika aliran darah ke otak tersumbat (iskemik) atau pecah (hemoragik)."
        },
        {
          id: "3M",
          direction: "across",
          number: 3,
          row: 5,
          col: 1,
          answer: "OTAK",
          question: "Organ tubuh yang mengalami gangguan saat stroke adalah?",
          explanation: "Otak mengendalikan seluruh fungsi gerak, bicara, memori, dan kesadaran manusia."
        },
        {
          id: "4T",
          direction: "down",
          number: 4,
          row: 2,
          col: 7,
          answer: "JALAN",
          question: "Aktivitas fisik sederhana dengan melangkahkan kaki disebut?",
          explanation: "Jalan kaki harian melancarkan sirkulasi kardiovaskular dan membakar kalori."
        },
        {
          id: "5M",
          direction: "across",
          number: 5,
          row: 5,
          col: 7,
          answer: "AIR",
          question: "Minuman utama untuk memenuhi kebutuhan cairan tubuh adalah?",
          explanation: "Minum cukup air putih mencegah dehidrasi dan menjaga kekentalan darah tetap normal."
        }
      ]
    },
    {
      level: 2,
      title: "Hard",
      factBadge: "Mengendalikan tekanan darah dan gula darah adalah kunci utama mencegah stroke!",
      gridSize: 13,
      clues: [
        {
          id: "1M",
          direction: "across",
          number: 1,
          row: 3,
          col: 2,
          answer: "HIPERTENSI",
          question: "Kondisi tekanan darah tinggi yang meningkatkan risiko stroke disebut?",
          explanation: "Hipertensi menekan dinding arteri otak hingga rapuh dan mudah tersumbat atau pecah."
        },
        {
          id: "2T",
          direction: "down",
          number: 2,
          row: 2,
          col: 3,
          answer: "DIABETES",
          question: "Penyakit yang ditandai dengan tingginya kadar gula darah disebut?",
          explanation: "Kadar glukosa tinggi merusak endotel pembuluh darah dan mempercepat pembentukan plak."
        },
        {
          id: "3T",
          direction: "down",
          number: 3,
          row: 2,
          col: 5,
          answer: "MEROKOK",
          question: "Kebiasaan mengisap tembakau yang meningkatkan risiko stroke disebut?",
          explanation: "Racun nikotin dan karbon monoksida pada rokok menyempitkan lumen pembuluh darah."
        },
        {
          id: "4M",
          direction: "across",
          number: 4,
          row: 7,
          col: 5,
          answer: "OBESITAS",
          question: "Kondisi kelebihan lemak tubuh yang meningkatkan risiko stroke disebut?",
          explanation: "Obesitas memicu resistensi insulin, hiperkolesterol, dan hipertensi."
        },
        {
          id: "5T",
          direction: "down",
          number: 5,
          row: 3,
          col: 9,
          answer: "NATRIUM",
          question: "Zat dalam garam yang perlu dibatasi untuk mengendalikan tekanan darah adalah?",
          explanation: "Kelebihan natrium menahan air di dalam pembuluh darah dan memicu lonjakan tekanan darah."
        }
      ]
    },
    {
      level: 3,
      title: "Veteran",
      factBadge: "Wajah mencong, bicara pelo, dan tangan lemah adalah alarm darurat stroke!",
      gridSize: 13,
      clues: [
        {
          id: "1M",
          direction: "across",
          number: 1,
          row: 5,
          col: 0,
          answer: "KESEIMBANGAN",
          question: "Kemampuan tubuh untuk tetap stabil ketika berdiri atau berjalan disebut?",
          explanation: "Gangguan keseimbangan mendadak terjadi jika stroke mengenai cerebellum atau batang otak."
        },
        {
          id: "1T",
          direction: "down",
          number: 1,
          row: 5,
          col: 0,
          answer: "KABUR",
          question: "Gangguan penglihatan yang membuat objek terlihat tidak jelas disebut?",
          explanation: "Penglihatan buram atau ganda secara tiba-tiba adalah salah satu gejala stroke."
        },
        {
          id: "2T",
          direction: "down",
          number: 2,
          row: 3,
          col: 5,
          answer: "LUMPUH",
          question: "Kondisi ketika anggota tubuh kehilangan kemampuan bergerak disebut?",
          explanation: "Kelumpuhan separuh badan (hemiparesis/hemiplegia) terjadi saat jalur motorik otak kekurangan oksigen."
        },
        {
          id: "3T",
          direction: "down",
          number: 3,
          row: 4,
          col: 7,
          answer: "WAJAH",
          question: "Bagian tubuh yang dapat terlihat mencong secara tiba-tiba saat stroke adalah?",
          explanation: "Kelemahan otot wajah membuat senyum menjadi tidak simetris (Face Drooping)."
        },
        {
          id: "4M",
          direction: "across",
          number: 4,
          row: 7,
          col: 7,
          answer: "AFASIA",
          question: "Gangguan berbicara atau memahami bahasa akibat kerusakan otak disebut?",
          explanation: "Afasia menyebabkan seseorang kesulitan berbicara jelas, memahami kata, atau merangkai kalimat."
        }
      ]
    },
    {
      level: 4,
      title: "No Hope",
      factBadge: "Time is Brain! Pertolongan medis cepat dalam 4,5 jam pertama menyelamatkan jutaan sel otak!",
      gridSize: 15,
      clues: [
        {
          id: "1M",
          direction: "across",
          number: 1,
          row: 6,
          col: 0,
          answer: "ATEROSKLEROSIS",
          question: "Penumpukan plak pada dinding pembuluh darah disebut?",
          explanation: "Aterosklerosis menyempitkan pembuluh darah arteri dan menjadi penyebab utama stroke iskemik."
        },
        {
          id: "2T",
          direction: "down",
          number: 2,
          row: 3,
          col: 0,
          answer: "TEKANANDARAH",
          question: "Pemeriksaan rutin untuk mengetahui adanya hipertensi disebut pemeriksaan?",
          explanation: "Pemeriksaan tekanan darah rutin mendeteksi hipertensi sebelum menimbulkan komplikasi stroke."
        },
        {
          id: "3T",
          direction: "down",
          number: 3,
          row: 3,
          col: 4,
          answer: "HEMORAGIK",
          question: "Jenis stroke akibat pecahnya pembuluh darah di otak disebut?",
          explanation: "Stroke hemoragik menimbulkan perdarahan intraserebral yang memerlukan tindakan bedah/medis darurat."
        },
        {
          id: "4M",
          direction: "across",
          number: 4,
          row: 9,
          col: 2,
          answer: "SEGERA",
          question: "Ketika seseorang menunjukkan gejala stroke, pertolongan medis harus dicari secara?",
          explanation: "Penanganan tanpa menunda dalam 'Golden Hour' mencegah kematian jaringan otak permanen."
        },
        {
          id: "5T",
          direction: "down",
          number: 5,
          row: 5,
          col: 11,
          answer: "ISKEMIK",
          question: "Jenis stroke akibat penyumbatan pembuluh darah otak disebut?",
          explanation: "Sekitar 85% kasus stroke adalah iskemik akibat trombus atau emboli menyumbat sirkulasi serebral."
        }
      ]
    }
  ],

  // ==========================================
  // CARI KATA (WORD SEARCH)
  // Grid matriks huruf acak dengan kata tersembunyi
  // ==========================================
  wordSearch: [
    {
      level: 1,
      title: "Normal",
      factBadge: "Stroke terjadi ketika aliran darah ke otak terganggu atau tersumbat.",
      gridSize: 10,
      words: [
        { word: "STROKE", hint: "Penyakit akibat gangguan aliran darah ke otak." },
        { word: "OTAK", hint: "Organ tubuh yang mengalami gangguan saat stroke." },
        { word: "JALAN", hint: "Aktivitas fisik sederhana dengan melangkahkan kaki." },
        { word: "AIR", hint: "Minuman utama untuk memenuhi kebutuhan cairan tubuh." },
        { word: "OLAHRAGA", hint: "Aktivitas yang dilakukan untuk menjaga kebugaran tubuh." }
      ]
    },
    {
      level: 2,
      title: "Hard",
      factBadge: "Menjauhi rokok dan membatasi natrium menurunkan risiko stroke hingga 80%!",
      gridSize: 12,
      words: [
        { word: "MEROKOK", hint: "Kebiasaan mengisap tembakau yang meningkatkan risiko stroke." },
        { word: "HIPERTENSI", hint: "Kondisi tekanan darah tinggi yang meningkatkan risiko stroke." },
        { word: "OBESITAS", hint: "Kondisi kelebihan lemak tubuh yang meningkatkan risiko stroke." },
        { word: "NATRIUM", hint: "Zat dalam garam yang perlu dibatasi untuk mengendalikan tekanan darah." },
        { word: "DIABETES", hint: "Penyakit yang ditandai dengan tingginya kadar gula darah." }
      ]
    },
    {
      level: 3,
      title: "Veteran",
      factBadge: "Mengenali gejala stroke secara cepat memperbesar peluang kesembuhan pasien!",
      gridSize: 14,
      words: [
        { word: "LUMPUH", hint: "Kondisi ketika anggota tubuh kehilangan kemampuan bergerak." },
        { word: "AFASIA", hint: "Gangguan berbicara atau memahami bahasa akibat kerusakan otak." },
        { word: "WAJAH", hint: "Bagian tubuh yang dapat terlihat mencong secara tiba-tiba saat stroke." },
        { word: "KABUR", hint: "Gangguan penglihatan yang membuat objek terlihat tidak jelas." },
        { word: "KESEIMBANGAN", hint: "Kemampuan tubuh untuk tetap stabil ketika berdiri atau berjalan." }
      ]
    },
    {
      level: 4,
      title: "No Hope",
      factBadge: "Bila dicurigai stroke, segera bawa ke rumah sakit rujukan dalam waktu kurang dari 4,5 jam!",
      gridSize: 15,
      words: [
        { word: "ISKEMIK", hint: "Jenis stroke akibat penyumbatan pembuluh darah otak." },
        { word: "HEMORAGIK", hint: "Jenis stroke akibat pecahnya pembuluh darah di otak." },
        { word: "ATEROSKLEROSIS", hint: "Penumpukan plak pada dinding pembuluh darah." },
        { word: "TEKANANDARAH", hint: "Pemeriksaan rutin (tekanan darah) untuk mengetahui adanya hipertensi." },
        { word: "SEGERA", hint: "Pertolongan medis darurat yang harus dicari secara cepat saat gejala muncul." }
      ]
    }
  ],

  // ==========================================
  // KUIS PEMAHAMAN STROKE (20 SOAL SKT DARI SIAGA STROKE)
  // ==========================================
  quiz: [
    {
      id: 1,
      question: "1. Stroke umumnya terjadi ketika...",
      options: [
        "(a) Aliran darah ke otak terhenti",
        "(b) Anda mendapat serangan jantung",
        "(c) Terdapat perdarahan di otak",
        "(d) Anda terlalu banyak berjemur",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 0,
      explanation: "Stroke terjadi ketika pasokan darah ke otak terganggu atau terhenti (iskemik) sehingga sel-sel otak kekurangan oksigen."
    },
    {
      id: 2,
      question: "2. Manakah pilihan berikut yang akan melipatgandakan risiko stroke...",
      options: [
        "(a) Jika anda menderita asma",
        "(b) Jika anda menderita diabetes",
        "(c) Jika anda menderita flu",
        "(d) Jika anda menderita sakit maag",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 1,
      explanation: "Diabetes mellitus melipatgandakan risiko stroke karena kadar gula darah tinggi seiring waktu merusak pembuluh darah di seluruh tubuh."
    },
    {
      id: 3,
      question: "3. Manakah kelompok umur di bawah ini yang berisiko stroke...",
      options: [
        "(a) 20-30 tahun",
        "(b) 31-40 tahun",
        "(c) 41-50 tahun",
        "(d) Semua umur",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 3,
      explanation: "Meski risiko meningkat seiring bertambahnya usia, stroke dapat terjadi pada siapa saja dan usia berapa pun, termasuk remaja dan dewasa muda."
    },
    {
      id: 4,
      question: "4. Manakah pilihan berikut yang merupakan tanda peringatan stroke...",
      options: [
        "(a) Penglihatan kabur tiba-tiba",
        "(b) Nyeri dada tiba-tiba",
        "(c) Sesak napas mendadak",
        "(d) Sakit perut tiba-tiba",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 0,
      explanation: "Penglihatan yang tiba-tiba kabur, ganda, atau gelap pada satu atau kedua mata adalah salah satu tanda peringatan awal stroke (gangguan fungsi saraf)."
    },
    {
      id: 5,
      question: "5. Seseorang yang telah terserang stroke, tujuan rehabilitasinya adalah untuk...",
      options: [
        "(a) Memastikan mereka tidak minum obat",
        "(b) Meningkatkan kemampuan fungsi tubuh",
        "(c) Membuat mereka bekerja lebih keras",
        "(d) Memastikan mereka tidak beranjak dari tempat tidur",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 1,
      explanation: "Tujuan utama rehabilitasi stroke adalah untuk membantu penderita melatih kembali keterampilan yang hilang akibat kerusakan sel otak."
    },
    {
      id: 6,
      question: "6. Seseorang lebih berisiko stroke jika...",
      options: [
        "(a) Anda obesitas/berat badan berlebih",
        "(b) Rutin berolahraga",
        "(c) Banyak mengkonsumsi sayur",
        "(d) Banyak minum air putih",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 0,
      explanation: "Obesitas berkontribusi terhadap penumpukan plak di pembuluh darah serta berkaitan erat dengan hipertensi dan kolesterol pemicu stroke."
    },
    {
      id: 7,
      question: "7. Pembedahan seringkali dapat membantu mencegah stroke lain dengan cara...",
      options: [
        "(a) Memberikan donor darah",
        "(b) Mengeluarkan plak dari pembuluh darah",
        "(c) Membuang sepertiga otak",
        "(d) Memasang alat pacu jantung",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 1,
      explanation: "Prosedur pembedahan seperti Endarterektomi Karotis bertujuan untuk membuang endapan plak di pembuluh darah leher yang menghambat aliran darah ke otak."
    },
    {
      id: 8,
      question: "8. Pengobatan apa yang tersedia untuk orang yang mengalami stroke...",
      options: [
        "(a) Pengobatan medis (trombolisis)",
        "(b) Terapi fisik & okupasi",
        "(c) Terapi wicara",
        "(d) Semua pilihan di atas",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 3,
      explanation: "Selain pengobatan medis darurat, pasien stroke memerlukan terapi fisik, okupasi, dan wicara untuk pemulihan optimal."
    },
    {
      id: 9,
      question: "9. Risiko stroke yang paling penting diketahui adalah...",
      options: [
        "(a) Keturunan",
        "(b) Tekanan darah tinggi (Hipertensi)",
        "(c) Depresi",
        "(d) Diet rendah karbohidrat",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 1,
      explanation: "Tekanan darah tinggi (Hipertensi) adalah penyebab terbesar terjadinya stroke yang paling dapat dikontrol/dimodifikasi."
    },
    {
      id: 10,
      question: "10. Jika anda minum alkohol secara berlebihan, maka anda...",
      options: [
        "(a) Cenderung kurang mengalami stroke",
        "(b) Mengalami tekanan darah tinggi dan risiko stroke meningkat",
        "(c) Akan memiliki jantung lebih sehat",
        "(d) Akan kebal dari penyakit saraf",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 1,
      explanation: "Konsumsi alkohol berlebih meningkatkan tekanan darah dan memicu irama jantung tidak teratur (fibrilasi atrium), keduanya berisiko memicu stroke."
    },
    {
      id: 11,
      question: "11. Serangan stroke terjadi pada bagian tubuh...",
      options: [
        "(a) Jantung",
        "(b) Paru-paru",
        "(c) Otak",
        "(d) Ginjal",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 2,
      explanation: "Stroke sering disebut sebagai 'serangan otak' (brain attack), karena kerusakan spesifik terjadi pada jaringan otak."
    },
    {
      id: 12,
      question: "12. Manakah di bawah ini yang dapat menyebabkan stroke...",
      options: [
        "(a) Bekuan darah yang menyumbat",
        "(b) Pembuluh darah yang pecah",
        "(c) A dan B benar",
        "(d) Virus udara",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 2,
      explanation: "Stroke iskemik disebabkan oleh bekuan darah yang menyumbat, sedangkan stroke hemoragik disebabkan oleh pembuluh darah yang pecah."
    },
    {
      id: 13,
      question: "13. Serangan iskemik sementara (TIA) sering disebut sebagai...",
      options: [
        "(a) Stroke ringan / mini-stroke",
        "(b) Serangan jantung",
        "(c) Migrain berat",
        "(d) Kejang lokal",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 0,
      explanation: "TIA atau Transient Ischemic Attack sering disebut stroke ringan, karena gejalanya hilang dalam hitungan menit hingga <24 jam, tetapi merupakan sinyal bahaya besar."
    },
    {
      id: 14,
      question: "14. Singkatan F.A.S.T digunakan untuk mendeteksi tanda stroke. Apa kepanjangan dari F?",
      options: [
        "(a) Fingers (Jari)",
        "(b) Face (Wajah merot/tidak simetris)",
        "(c) Feet (Kaki lemas)",
        "(d) Forehead (Dahi)",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 1,
      explanation: "F untuk Face drooping. Yaitu ketika salah satu sisi wajah penderita tampak menurun atau tidak simetris saat disuruh tersenyum."
    },
    {
      id: 15,
      question: "15. Singkatan F.A.S.T digunakan untuk mendeteksi tanda stroke. Apa kepanjangan dari A?",
      options: [
        "(a) Arms (Lengan lemas sebelah)",
        "(b) Ankle (Pergelangan kaki)",
        "(c) Abdomen (Perut)",
        "(d) Artery (Pembuluh Nadi)",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 0,
      explanation: "A untuk Arms weakness. Terjadi kelemahan pada salah satu lengan sehingga tidak mampu diangkat simetris."
    },
    {
      id: 16,
      question: "16. Singkatan F.A.S.T digunakan untuk mendeteksi tanda stroke. Apa kepanjangan dari S?",
      options: [
        "(a) Stomach (Perut)",
        "(b) Speech (Bicara pelo/tidak jelas)",
        "(c) Spine (Tulang Belakang)",
        "(d) Shoulders (Bahu)",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 1,
      explanation: "S untuk Speech difficulty. Kesulitan berbicara, ucapan menjadi tidak jelas (pelo) atau tidak nyambung."
    },
    {
      id: 17,
      question: "17. Singkatan F.A.S.T digunakan untuk mendeteksi tanda stroke. Apa kepanjangan dari T?",
      options: [
        "(a) Toes (Jari kaki)",
        "(b) Teeth (Gigi)",
        "(c) Time (Waktu segera ke IGD RS / 112)",
        "(d) Temperature (Suhu)",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 2,
      explanation: "T untuk Time. Waktu sangat krusial, segera bawa ke RS terdekat (Golden period < 4,5 jam) jika muncul tanda FAST."
    },
    {
      id: 18,
      question: "18. Bisakah anda mencegah stroke?",
      options: [
        "(a) Tidak, stroke terjadi secara acak",
        "(b) Ya, hingga 80% stroke dapat dicegah",
        "(c) Hanya jika minum vitamin khusus",
        "(d) Hanya bisa dengan operasi",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 1,
      explanation: "Sekitar 80% kasus stroke pertama dapat dicegah melalui penerapan gaya hidup sehat dan mengendalikan faktor risiko."
    },
    {
      id: 19,
      question: "19. Pilihan gaya hidup yang dapat membantu mencegah stroke adalah...",
      options: [
        "(a) Makan makanan olahan tinggi garam",
        "(b) Merokok",
        "(c) Rutin aktivitas fisik / olahraga",
        "(d) Minum alkohol rutin",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 2,
      explanation: "Aktivitas fisik/olahraga secara rutin dapat menurunkan tekanan darah, meningkatkan HDL, dan mengontrol berat badan."
    },
    {
      id: 20,
      question: "20. Berapa target tekanan darah yang sehat untuk membantu mencegah stroke?",
      options: [
        "(a) Kurang dari 120/80 mmHg",
        "(b) Lebih dari 140/90 mmHg",
        "(c) Sekitar 160/100 mmHg",
        "(d) Bebas, tidak ada patokan",
        "(e) Saya tidak tahu"
      ],
      correctIndex: 0,
      explanation: "Mengontrol tekanan darah tetap di bawah 120/80 mmHg secara langsung memperkecil risiko penyumbatan atau pecahnya pembuluh darah otak."
    }
  ],

  // ==========================================
  // MITOS VS FAKTA STROKE
  // ==========================================
  mythsFacts: [
    {
      statement: "Stroke hanya penyakit orang lanjut usia (kakek/nenek).",
      isFact: false,
      tag: "MITOS",
      explanation: "Mitos! Remaja dan usia muda juga bisa terkena stroke akibat gaya hidup tidak sehat (vape, junk food, begadang, stres) atau kelainan pembuluh darah bawaan."
    },
    {
      statement: "Menusuk jari atau telinga dengan jarum saat stroke bisa menyelamatkan pasien.",
      isFact: false,
      tag: "MITOS",
      explanation: "Mitos yang sangat berbahaya! Menusuk jarum tidak menyembuhkan sumbatan di otak dan hanya membuang waktu emas (Golden Hour 4,5 jam). Segera bawa ke IGD RS!"
    },
    {
      statement: "Tekanan darah tinggi (Hipertensi) seringkali tidak bergejala (The Silent Killer).",
      isFact: true,
      tag: "FAKTA",
      explanation: "Fakta! Hipertensi seringkali tidak menunjukkan gejala nyata hingga pembuluh darah otak mendadak rusak. Cek tensi secara berkala sangat penting!"
    },
    {
      statement: "Jika gejala stroke mendadak hilang dalam 10 menit, kita tidak perlu ke dokter.",
      isFact: false,
      tag: "MITOS",
      explanation: "Mitos! Ini disebut Serangan Iskemik Sementara (TIA). TIA adalah tanda bahaya kuat bahwa serangan stroke permanen bisa menyusul segera jika tidak ditangani dokter saraf."
    },
    {
      statement: "Hingga 80% serangan stroke dapat dicegah dengan gaya hidup cerdik.",
      isFact: true,
      tag: "FAKTA",
      explanation: "Fakta! Rajin olahraga, hindari asap rokok/vape, tidur cukup, dan makan makanan berserat tinggi terbukti mencegah sebagian besar kasus stroke."
    }
  ],

  // ==========================================
  // INFORMASI FAST & GOLDEN PERIOD
  // ==========================================
  fastGuide: {
    title: "Protokol Cepat F.A.S.T & Golden Period",
    goldenHour: "4,5 Jam Pertama Sejak Serangan",
    emergencyNumber: "112",
    steps: [
      { code: "F", name: "Face (Wajah)", desc: "Minta pasien tersenyum. Apakah satu sisi bibir/wajah tampak miring atau mencong?" },
      { code: "A", name: "Arms (Lengan)", desc: "Minta pasien mengangkat kedua tangan lurus ke depan. Apakah salah satu lengan terkulai lemas?" },
      { code: "S", name: "Speech (Bicara)", desc: "Minta pasien mengulang kalimat sederhana. Apakah ucapannya pelo, cadel, atau tidak jelas?" },
      { code: "T", name: "Time (Waktu)", desc: "Waktu sangat berharga (Time is Brain). Jangan tunggu gejala hilang, segera bawa ke IGD RS terdekat atau telepon 112!" }
    ],
    rules: [
      "JANGAN berikan makan, minum, atau obat penurun tensi melalui mulut (pasien berisiko tinggi tersedak fatal).",
      "Baringkan pasien dalam posisi miring (posisi pemulihan) jika kesadaran menurun.",
      "Catat persis waktu pertama kali gejala muncul untuk disampaikan kepada dokter IGD."
    ]
  },

  // ==========================================
  // GAME MEMORI KARTU STROKE (6 PASANG IKON)
  // ==========================================
  memoryIcons: ['🧠', '🥦', '🏃‍♂️', '🚑', '🕒', '💊'],

  // ==========================================
  // SIMULASI KASUS CEPAT F.A.S.T (BERSKOR)
  // ==========================================
  fastScenarios: [
    {
      question: "Seorang lansia berusia 65 tahun tiba-tiba mengalami kelemahan pada tangan kanannya dan bibirnya terlihat tidak simetris saat berbicara. Apa hal pertama yang harus Anda lakukan?",
      options: [
        "Berikan aspirin dan tunggu 30 menit",
        "Segera bawa ke Rumah Sakit terdekat (Unit Stroke) atau telepon 112",
        "Biarkan dia tidur dan istirahat sebentar",
        "Hubungi dokter keluarga untuk konsultasi besok"
      ],
      correctIndex: 1,
      explanation: "Jawaban Tepat! Setiap menit sangat berharga (Time is Brain). Penanganan trombolisis medis efektif dalam 'Golden Hour' 4.5 jam pertama!"
    },
    {
      question: "Apa kepanjangan dari metode F.A.S.T dalam pertolongan cepat tanggap stroke?",
      options: [
        "First, Arm, Speed, Time",
        "Face, Arms, Speech, Time",
        "Fast, Action, Stroke, Treatment",
        "Face, Analysis, Support, Transport"
      ],
      correctIndex: 1,
      explanation: "Benar! Face (Wajah merot), Arms (Lengan lemas), Speech (Bicara pelo), Time (Waktu segera ke RS)."
    },
    {
      question: "Berapa batas waktu 'Golden Period' kritis penanganan stroke sumbatan agar sel otak terselamatkan?",
      options: [
        "Maksimal 4,5 jam pertama sejak gejala muncul",
        "Maksimal 12 jam",
        "Maksimal 24 jam",
        "Maksimal 48 jam"
      ],
      correctIndex: 0,
      explanation: "Tepat sekali! Terapi trombolisis rtPA paling efektif dalam rentang 4,5 jam pertama sejak serangan pertama kali muncul."
    },
    {
      question: "Ketika melihat seseorang dicurigai terkena stroke akut, tindakan manakah yang SANGAT DILARANG dilakukan?",
      options: [
        "Mencatat jam persis timbulnya gejala",
        "Menusuk ujung jari dengan jarum dan memberi minum air/obat lewat mulut",
        "Memanggil ambulans gawat darurat 112",
        "Membawa segera ke IGD RS dengan fasilitas CT Scan"
      ],
      correctIndex: 1,
      explanation: "Dilarang keras! Menusuk jarum hanyalah mitos berbahaya yang membuang waktu emas, dan memberi minum berisiko fatal tersedak ke paru-paru!"
    },
    {
      question: "Ayah Anda mendadak bicaranya pelo dan lunglai saat sarapan, namun 15 menit kemudian kembali normal. Apa langkah tepatnya?",
      options: [
        "Tidak perlu ke dokter karena gejalanya sudah sembuh sendiri",
        "Segera periksa ke dokter spesialis saraf/IGD karena itu adalah TIA (alarm peringatan stroke fatal)",
        "Cukup minum jamu tradisional dan rebahan di kamar",
        "Tunggu hingga gejalanya kambuh lagi di lain hari"
      ],
      correctIndex: 1,
      explanation: "Tepat! Itu adalah TIA (Transient Ischemic Attack). TIA adalah sinyal darurat bahwa pembuluh otak pernah tersumbat dan stroke permanen berisiko tinggi menyusul segera."
    }
  ]
};
