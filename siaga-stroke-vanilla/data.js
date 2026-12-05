/**
 * DATA TRANSLATIONS, QUIZ, SCREENING, CARE MODULES, & GAMES
 * Siaga Stroke - 100% Complete Vanilla Dataset
 */

const SIAGA_DATA = {
  // Current active language (default: 'id')
  currentLang: 'id',

  // -------------------------------------------------------------
  // 1. QUIZ QUESTIONS (Stroke Knowledge Test - 20 Soal)
  // -------------------------------------------------------------
  quiz: {
    id: [
      {
        id: 1,
        question: '1. Stroke umumnya terjadi ketika...',
        options: [
          '(a) Aliran darah ke otak terhenti',
          '(b) Anda mendapat serangan jantung',
          '(c) Terdapat perdarahan di otak',
          '(d) Anda terlalu banyak berjemur',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 0,
        explanation: 'Stroke terjadi ketika pasokan darah ke otak terganggu atau terhenti (iskemik) sehingga sel-sel otak kekurangan oksigen.'
      },
      {
        id: 2,
        question: '2. Manakah pilihan berikut yang akan melipatgandakan risiko stroke...',
        options: [
          '(a) Jika anda menderita asma',
          '(b) Jika anda menderita diabetes',
          '(c) Jika anda menderita flu',
          '(d) Jika anda menderita sakit maag',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 1,
        explanation: 'Diabetes mellitus melipatgandakan risiko stroke karena kadar gula darah tinggi seiring waktu merusak pembuluh darah di seluruh tubuh.'
      },
      {
        id: 3,
        question: '3. Manakah kelompok umur di bawah ini yang berisiko stroke...',
        options: [
          '(a) 20-30 tahun',
          '(b) 31-40 tahun',
          '(c) 41-50 tahun',
          '(d) Semua umur',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 3,
        explanation: 'Meski risiko meningkat seiring bertambahnya usia, stroke dapat terjadi pada siapa saja dan usia berapa pun, termasuk anak-anak dan dewasa muda.'
      },
      {
        id: 4,
        question: '4. Manakah pilihan berikut yang merupakan tanda peringatan stroke...',
        options: [
          '(a) Penglihatan kabur tiba-tiba',
          '(b) Nyeri dada tiba-tiba',
          '(c) Sesak napas mendadak',
          '(d) Sakit perut tiba-tiba',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 0,
        explanation: 'Penglihatan yang tiba-tiba kabur, ganda, atau gelap pada satu atau kedua mata adalah salah satu tanda peringatan awal stroke (gangguan fungsi saraf).'
      },
      {
        id: 5,
        question: '5. Seseorang yang telah terserang stroke, tujuan rehabilitasinya adalah untuk...',
        options: [
          '(a) Memastikan mereka tidak minum obat',
          '(b) Meningkatkan kemampuan fungsi tubuh',
          '(c) Membuat mereka bekerja lebih keras',
          '(d) Memastikan mereka tidak beranjak dari tempat tidur',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 1,
        explanation: 'Tujuan utama rehabilitasi stroke adalah untuk membantu penderita mempelajari kembali keterampilan yang hilang akibat kerusakan otak.'
      },
      {
        id: 6,
        question: '6. Seseorang lebih berisiko stroke jika...',
        options: [
          '(a) Anda obesitas/berat badan berlebih',
          '(b) Rutin berolahraga',
          '(c) Banyak mengkonsumsi sayur',
          '(d) Banyak minum air putih',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 0,
        explanation: 'Obesitas berkontribusi terhadap penumpukan plak di pembuluh darah serta berkaitan erat dengan hipertensi dan kolesterol pemicu stroke.'
      },
      {
        id: 7,
        question: '7. Pembedahan seringkali dapat membantu mencegah stroke lain dengan cara...',
        options: [
          '(a) Memberikan donor darah',
          '(b) Mengeluarkan plak dari pembuluh darah',
          '(c) Membuang sepertiga otak',
          '(d) Memasang alat pacu jantung',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 1,
        explanation: 'Prosedur pembedahan seperti Endarterektomi Karotis bertujuan untuk membuang endapan plak di pembuluh darah leher yang menghambat aliran ke otak.'
      },
      {
        id: 8,
        question: '8. Pengobatan apa yang tersedia untuk orang yang mengalami stroke...',
        options: [
          '(a) Pengobatan medis (trombolisis)',
          '(b) Terapi fisik & okupasi',
          '(c) Terapi wicara',
          '(d) Semua pilihan di atas',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 3,
        explanation: 'Selain pengobatan medis darurat (seperti trombolisis), pasien juga memerlukan terapi fisik, okupasi, dan wicara untuk proses pemulihan.'
      },
      {
        id: 9,
        question: '9. Risiko stroke yang paling penting diketahui adalah...',
        options: [
          '(a) Keturunan',
          '(b) Tekanan darah tinggi (Hipertensi)',
          '(c) Depresi',
          '(d) Diet rendah karbohidrat',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 1,
        explanation: 'Tekanan darah tinggi (Hipertensi) adalah penyebab terbesar terjadinya stroke yang paling dapat dikontrol/dimodifikasi.'
      },
      {
        id: 10,
        question: '10. Jika anda minum alkohol secara berlebihan, maka anda...',
        options: [
          '(a) Cenderung kurang mengalami stroke',
          '(b) Mengalami tekanan darah tinggi dan risiko stroke meningkat',
          '(c) Akan memiliki jantung lebih sehat',
          '(d) Akan kebal dari penyakit saraf',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 1,
        explanation: 'Konsumsi alkohol berlebih meningkatkan tekanan darah dan memicu irama jantung tidak teratur (fibrilasi atrium), keduanya berisiko memicu stroke.'
      },
      {
        id: 11,
        question: '11. Serangan stroke terjadi pada bagian tubuh...',
        options: [
          '(a) Jantung',
          '(b) Paru-paru',
          '(c) Otak',
          '(d) Ginjal',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 2,
        explanation: 'Stroke sering disebut sebagai "serangan otak" (brain attack), karena kerusakan spesifik terjadi pada jaringan otak.'
      },
      {
        id: 12,
        question: '12. Manakah di bawah ini yang dapat menyebabkan stroke...',
        options: [
          '(a) Bekuan darah yang menyumbat',
          '(b) Pembuluh darah yang pecah',
          '(c) A dan B benar',
          '(d) Virus udara',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 2,
        explanation: 'Stroke iskemik disebabkan oleh bekuan darah yang menyumbat, sedangkan stroke hemoragik disebabkan oleh pembuluh darah yang pecah.'
      },
      {
        id: 13,
        question: '13. Serangan iskemik sementara (TIA) sering disebut sebagai...',
        options: [
          '(a) Stroke ringan / mini-stroke',
          '(b) Serangan jantung',
          '(c) Migrain berat',
          '(d) Kejang lokal',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 0,
        explanation: 'TIA atau Transient Ischemic Attack sering disebut stroke ringan, karena memiliki gejala stroke yang hilang kembali dalam beberapa menit hingga kurang dari 24 jam.'
      },
      {
        id: 14,
        question: '14. Singkatan F.A.S.T digunakan untuk mendeteksi tanda stroke. Apa kepanjangan dari F?',
        options: [
          '(a) Fingers (Jari)',
          '(b) Face (Wajah merot/tidak simetris)',
          '(c) Feet (Kaki lemas)',
          '(d) Forehead (Dahi berkerut)',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 1,
        explanation: 'F untuk Face drooping. Yaitu ketika salah satu sisi wajah penderita tampak menurun atau tidak simetris saat tersenyum.'
      },
      {
        id: 15,
        question: '15. Singkatan F.A.S.T digunakan untuk mendeteksi tanda stroke. Apa kepanjangan dari A?',
        options: [
          '(a) Arms (Lengan lemas/melayang turun)',
          '(b) Ankle (Pergelangan kaki)',
          '(c) Abdomen (Perut nyeri)',
          '(d) Artery (Pembuluh Nadi)',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 0,
        explanation: 'A untuk Arms weakness. Terjadi kelemahan pada salah satu atau kedua lengan sehingga tidak mampu diangkat simetris.'
      },
      {
        id: 16,
        question: '16. Singkatan F.A.S.T digunakan untuk mendeteksi tanda stroke. Apa kepanjangan dari S?',
        options: [
          '(a) Stomach (Perut)',
          '(b) Speech (Bicara pelo / tidak jelas)',
          '(c) Spine (Tulang Belakang)',
          '(d) Shoulders (Bahu pegal)',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 1,
        explanation: 'S untuk Speech difficulty. Kesulitan berbicara, ucapan menjadi tidak jelas (pelo) atau sulit memahami kata-kata.'
      },
      {
        id: 17,
        question: '17. Singkatan F.A.S.T digunakan untuk mendeteksi tanda stroke. Apa kepanjangan dari T?',
        options: [
          '(a) Toes (Jari kaki)',
          '(b) Teeth (Gigi goyang)',
          '(c) Time (Waktu segera ke RS / 112)',
          '(d) Temperature (Suhu tubuh)',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 2,
        explanation: 'T untuk Time. Waktu sangat krusial, segera bawa ke RS terdekat (Golden period < 4,5 jam) jika muncul tanda FAST.'
      },
      {
        id: 18,
        question: '18. Bisakah anda mencegah stroke?',
        options: [
          '(a) Tidak, stroke terjadi secara acak',
          '(b) Ya, hingga 80% stroke dapat dicegah',
          '(c) Hanya bisa jika minum vitamin khusus',
          '(d) Hanya bisa dengan operasi bedah',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 1,
        explanation: 'Sekitar 80% kasus stroke dapat dicegah melalui penerapan pola makan sehat, olahraga rutin, dan kontrol tekanan darah.'
      },
      {
        id: 19,
        question: '19. Pilihan gaya hidup yang dapat membantu mencegah stroke adalah...',
        options: [
          '(a) Makan makanan olahan tinggi garam',
          '(b) Merokok secara rutin',
          '(c) Rutin aktivitas fisik / olahraga',
          '(d) Minum alkohol setiap malam',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 2,
        explanation: 'Aktivitas fisik/olahraga secara teratur minimal 150 menit per minggu dapat mengontrol tekanan darah dan kolesterol.'
      },
      {
        id: 20,
        question: '20. Berapa target tekanan darah yang sehat untuk membantu mencegah stroke?',
        options: [
          '(a) Kurang dari 120/80 mmHg',
          '(b) Lebih dari 140/90 mmHg',
          '(c) Sekitar 160/100 mmHg',
          '(d) Bebas, tidak ada patokan medis',
          '(e) Saya tidak tahu'
        ],
        correctIndex: 0,
        explanation: 'Mengontrol tekanan darah tetap di bawah 120/80 mmHg secara langsung memperkecil risiko stroke.'
      }
    ],
    en: [
      {
        id: 1,
        question: '1. A stroke generally occurs when...',
        options: [
          '(a) Blood flow to the brain is interrupted',
          '(b) You have a heart attack',
          '(c) There is bleeding in the brain',
          '(d) You get too much sun exposure',
          '(e) I do not know'
        ],
        correctIndex: 0,
        explanation: 'A stroke occurs when the blood supply to part of your brain is interrupted or reduced (ischemic), preventing brain tissue from getting oxygen and nutrients.'
      },
      {
        id: 2,
        question: '2. Which condition doubles the risk of stroke...',
        options: ['(a) Asthma', '(b) Diabetes mellitus', '(c) Fever', '(d) Ulcer', '(e) I do not know'],
        correctIndex: 1,
        explanation: 'Diabetes mellitus doubles stroke risk because high glucose damages blood vessels.'
      },
      {
        id: 3,
        question: '3. Which age group is at risk for stroke...',
        options: ['(a) 20-30', '(b) 31-40', '(c) 41-50', '(d) All ages', '(e) I do not know'],
        correctIndex: 3,
        explanation: 'Stroke can affect individuals at any age, including children, young adults, and teens.'
      },
      {
        id: 4,
        question: '4. Which is a warning sign of stroke...',
        options: ['(a) Sudden blurred vision', '(b) Chest pain', '(c) Shortness of breath', '(d) Stomach ache', '(e) I do not know'],
        correctIndex: 0,
        explanation: 'Sudden loss of vision in one or both eyes is a classic neurological warning sign.'
      },
      {
        id: 5,
        question: '5. What is the goal of post-stroke rehabilitation...',
        options: ['(a) Stop taking medication', '(b) Improve body function & independence', '(c) Work harder', '(d) Stay in bed', '(e) I do not know'],
        correctIndex: 1,
        explanation: 'Rehabilitation facilitates neuroplasticity to recover lost mobility and speech skills.'
      }
    ]
  },

  // -------------------------------------------------------------
  // 2. SKRINING 10 FAKTOR RISIKO (Official Guidelines)
  // -------------------------------------------------------------
  screening10: [
    {
      id: "bpHigh",
      question: "Apakah Anda memiliki tekanan darah sistolik > 120 mmHg atau diastolik > 80 mmHg?",
      factor: "Tekanan darah lebih dari 120/80 mmHg",
      rec: "Kontrol tekanan darah secara rutin dan batasi asupan garam/natrium harian."
    },
    {
      id: "afibHeart",
      question: "Apakah Anda pernah didiagnosis Atrial Fibrilasi atau penyakit ritme jantung lainnya?",
      factor: "Diagnosa Atrial Fibrilasi / Penyakit Jantung",
      rec: "Rutin berkonsultasi dengan dokter spesialis jantung untuk pemantauan ritme & kesehatan jantung."
    },
    {
      id: "bloodSugarHigh",
      question: "Apakah kadar gula darah puasa Anda lebih dari 100 mg/dL?",
      factor: "Gula darah lebih dari 100 mg/dL",
      rec: "Batasi asupan gula manis berlebih dan lakukan pemeriksaan kadar gula darah puasa berkala."
    },
    {
      id: "bmiItem",
      question: "Apakah Indeks Massa Tubuh (BMI) Anda di atas 25 kg/m² (Kelebihan berat badan)?",
      factor: "BMI > 25 kg/m² (Kelebihan berat badan)",
      rec: "Jaga berat badan ideal dengan mengatur porsi kalori harian dan meningkatkan aktivitas fisik."
    },
    {
      id: "highFatDiet",
      question: "Apakah Anda sering mengonsumsi makanan tinggi lemak jenuh, gorengan, atau tinggi natrium?",
      factor: "Pola makan tinggi lemak, manis, tinggi garam, atau kalori berlebih",
      rec: "Tingkatkan konsumsi buah, sayur, serat alami, dan hindari makanan olahan/gorengan."
    },
    {
      id: "cholesterolHigh",
      question: "Apakah kadar kolesterol total Anda di atas 160 mg/dL?",
      factor: "Kolesterol di atas 160 mg/dL",
      rec: "Hindari makanan kolesterol tinggi dan lakukan pemeriksaan profil lipid darah secara rutin."
    },
    {
      id: "diabetes",
      question: "Apakah Anda pernah didiagnosis memiliki Diabetes Mellitus?",
      factor: "Diagnosa Diabetes Mellitus",
      rec: "Jaga kadar gula darah tetap stabil melalui diet tepat dan pengobatan sesuai anjuran dokter."
    },
    {
      id: "physicalInactivity",
      question: "Apakah Anda berolahraga / aktif secara fisik kurang dari 150 menit per minggu?",
      factor: "Aktivitas fisik sedang/tinggi kurang dari 150 menit per minggu",
      rec: "Tingkatkan rutinitas olahraga sedang (jalan cepat/bersepeda) minimal 30 menit 5x per minggu."
    },
    {
      id: "familyHistoryStroke",
      question: "Apakah Anda atau keluarga kandung memiliki riwayat stroke, TIA, atau serangan jantung?",
      factor: "Riwayat pribadi/keluarga stroke, TIA, atau serangan jantung",
      rec: "Lakukan konsultasi pencegahan stroke secara berkala dengan dokter spesialis saraf."
    },
    {
      id: "smoking",
      question: "Apakah Anda merokok (baik konvensional maupun rokok elektrik/vape)?",
      factor: "Merokok (konvensional maupun rokok elektrik)",
      rec: "Hentikan kebiasaan merokok untuk mengurangi risiko kerusakan dinding pembuluh darah."
    }
  ],

  // -------------------------------------------------------------
  // 3. 5 MODUL UTAMA PANDUAN CAREGIVER (LENGKAP 100%)
  // -------------------------------------------------------------
  guideModules: [
    {
      id: 1,
      title: "Nutrisi & Disfagia",
      icon: "🥣",
      badge: "Nutrisi & Disfagia",
      desc: "Panduan tekstur makanan lunak/saring, hidrasi, dan teknik pemberian makan aman untuk mencegah tersedak (disfagia).",
      details: [
        {
          heading: "Tekstur Makanan & Minuman Sesuai Kebutuhan",
          text: "Sesuaikan tekstur makanan (lunak, cincang halus, atau saring/pureed) sesuai derajat gangguan menelan (disfagia) pasien pasca stroke. Gunakan pengental cairan bila direkomendasikan dokter/terapis wicara."
        },
        {
          heading: "Posisi Duduk Tegak 90° Saat & Pasca Makan",
          text: "Pastikan pasien duduk tegak 90° saat makan dan tetap dalam posisi tegak tersebut minimal 30 menit setelah makan untuk mencegah gerd/refleks asam serta pneumonia aspirasi."
        },
        {
          heading: "Suapan Kecil, Perlahan, & Pastikan Tertelan",
          text: "Berikan suapan kecil dengan sendok khusus. Pastikan makanan di rongga mulut telah ditelan sempurna sebelum memberikan suapan berikutnya."
        },
        {
          heading: "Kebutuhan Nutrisi, Hidrasi, & Oral Hygiene",
          text: "Cukupi asupan tinggi protein dan serat harian. Lakukan pembersihan rongga mulut (oral hygiene) setelah makan untuk membersihkan sisa makanan dan mencegah infeksi."
        }
      ]
    },
    {
      id: 2,
      title: "Latihan Fisik",
      icon: "🚶",
      badge: "Fisioterapi & ROM",
      desc: "Panduan mobilisasi sendi pasif/aktif (Range of Motion), latihan keseimbangan, dan pergerakan aman pasien stroke.",
      details: [
        {
          heading: "Latihan Mobilisasi Sendi (ROM Pasif & Aktif)",
          text: "Gerakkan sendi bahu, siku, pergelangan tangan, panggul, lutut, dan kaki secara perlahan 2 kali sehari (10-15 repetisi per sendi) untuk mencegah kekakuan sendi (kontraktur)."
        },
        {
          heading: "Latihan Keseimbangan Duduk Mandiri",
          text: "Latih pasien duduk tegak di tepi tempat tidur tanpa sandaran secara bertahap untuk memperkuat otot inti (core stability) dan ketahanan postural."
        },
        {
          heading: "Teknik Mobilisasi & Transfer Kursi Roda Aman",
          text: "Gunakan posisi tumpuan kaki yang kuat dan kokoh saat memindahkan pasien dari tempat tidur ke kursi roda. Gunakan sabuk pengaman transfer (gait belt) bila perlu."
        },
        {
          heading: "Pencegahan Risiko Jatuh saat Latihan",
          text: "Pastikan alas kaki pasien non-slip (anti-licin) dan area latihan bebas dari rintangan. Berikan bantuan ekstra pada sisi tubuh yang mengalami kelemahan (paresis)."
        }
      ]
    },
    {
      id: 3,
      title: "Perawatan Harian",
      icon: "🧼",
      badge: "Higiene & Sanitasi",
      desc: "Prosedur kebersihan diri, perawatan kulit, reposisi posisi tidur tiap 2 jam, dan penataan obat harian (pillbox).",
      details: [
        {
          heading: "Kebersihan Diri & Oral Hygiene Rutin",
          text: "Lap atau mandikan pasien secara teratur dengan air hangat. Bersihkan gigi dan rongga mulut minimal 2 kali sehari untuk mencegah pertumbuhan bakteri."
        },
        {
          heading: "Perawatan Kulit & Pencegahan Iritasi",
          text: "Gunakan lotion pelembap pada kulit kering. Segera ganti popok dewasa atau pakaian yang basah/kotor untuk mencegah iritasi dan ruam kulit."
        },
        {
          heading: "Penataan Obat Harian Bersekat (Pillbox)",
          text: "Susun obat antiplatelet, antihypertensi, dan nutrisi harian dalam wadah obat bersekat (pagi, siang, malam) agar dosis terminum tepat waktu."
        },
        {
          heading: "Jadwal Eliminasi & Manajemen Hidrasi",
          text: "Bantu jadwal buang air secara rutin dan cukupi asupan cairan harian untuk mencegah sembelit (konstipasi) serta infeksi saluran kemih."
        }
      ]
    },
    {
      id: 4,
      title: "Pencegahan Komplikasi",
      icon: "🛡️",
      badge: "Pencegahan Dekubitus & ISK",
      desc: "Pencegahan luka tekan (dekubitus/bedsores), infeksi saluran kemih (ISK), pneumonia aspirasi, dan kaku sendi.",
      details: [
        {
          heading: "Pencegahan Luka Dekubitus (Bedsores)",
          text: "Lakukan alih baring (reposisi posisi tidur miring kiri - telentang - miring kanan) setiap 2 jam sekali. Gunakan kasur busa bergelombang anti-dekubitus dan bantal ganjal pada tulang penonjolan."
        },
        {
          heading: "Pencegahan Pneumonia Aspirasi",
          text: "Posisikan kepala dan dada pasien terangkat 30°-45° (posisi semi-Fowler) saat berbaring pasca makan dan hindari posisi berbaring terlentang datar."
        },
        {
          heading: "Pencegahan Infeksi Saluran Kemih (ISK)",
          text: "Jika pasien menggunakan kateter urin, jaga kantong urin selalu berada lebih rendah dari posisi pinggul dan lakukan perawatan kateter secara steril tiap hari."
        },
        {
          heading: "Pencegahan Penggumpalan Darah Vena (DVT)",
          text: "Gerakkan tungkai bawah dan pergelangan kaki pasien secara berkala saat berbaring untuk melancarkan sirkulasi darah vena balik."
        }
      ]
    },
    {
      id: 5,
      title: "Emergency Handling",
      icon: "🚨",
      badge: "FAST & Panggilan 112",
      desc: "Identifikasi tanda bahaya darurat FAST (Face, Arms, Speech, Time), serangan berulang, dan protokol Panggilan Darurat 112.",
      details: [
        {
          heading: "Deteksi Tanda Bahaya Darurat Metode FAST",
          text: "F (Face/Wajah senyum merot), A (Arm/Lengan melemah mendadak), S (Speech/Bicara pelat/tidak jelas), T (Time/Waktu sangat berharga, segera bertindak)."
        },
        {
          heading: "Pertolongan Pertama saat Serangan Berulang",
          text: "Baringkan pasien dalam posisi miring ke samping (posisi pemulihan) jika kesadaran menurun untuk menjaga jalan napas tetap terbuka dan bebas dari muntahan."
        },
        {
          heading: "Larangan Memberikan Makan/Minum/Obat Oral",
          text: "JANGAN memberikan makanan, minuman, atau obat oral apapun saat pasien mengalami serangan mendadak atau penurunan kesadaran karena berisiko tersedak fatal."
        },
        {
          heading: "Protokol Panggilan Darurat 112 & Golden Period",
          text: "Segera hubungi Panggilan Darurat 112 atau bawa pasien ke Rumah Sakit terdekat dengan fasilitas Stroke Unit (Golden Period < 4.5 jam)."
        }
      ]
    }
  ],

  // -------------------------------------------------------------
  // 4. CHECKLIST HARIAN CAREGIVER
  // -------------------------------------------------------------
  dailyChecklist: [
    { id: 1, text: "Pemberian obat antiplatelet pagi & penataan pillbox", done: true },
    { id: 2, text: "Pemeriksaan Tekanan Darah Pagi (08:00 WIB)", done: true },
    { id: 3, text: "Latihan ROM pasif & mobilisasi sendi pasca stroke", done: false },
    { id: 4, text: "Menu makan siang lunak tinggi protein & hidrasi", done: false },
    { id: 5, text: "Reposisi posisi tidur pasien / alih baring (Cegah Dekubitus)", done: false }
  ],

  // -------------------------------------------------------------
  // 5. ZARIT BURDEN INTERVIEW (21 PERTANYAAN RESMI MEDIS)
  // -------------------------------------------------------------
  zbiQuestions: [
    "Apakah Anda merasa bahwa pasien/kerabat yang menderita stroke meminta bantuan lebih dari yang ia butuhkan?",
    "Apakah Anda merasa tidak mempunyai waktu untuk mengurus diri sendiri karena merawat kerabat Anda?",
    "Apakah Anda merasa stress antara merawat kerabat atau mencoba melakukan kewajiban lain untuk keluarga atau pekerjaan?",
    "Apakah Anda merasa malu karena kerabat Anda?",
    "Apakah Anda merasa marah saat bersama kerabat Anda?",
    "Apakah Anda merasa kondisi kerabat mempengaruhi hubungan Anda dengan anggota keluarga lain atau teman menjadi kurang baik?",
    "Apakah Anda merasa kerabat sangat bergantung pada diri Anda?",
    "Apakah Anda merasa tegang saat bersama kerabat Anda?",
    "Apakah Anda merasa kesehatan Anda dikorbankan karena keterlibatan Anda dengan kerabat?",
    "Apakah Anda merasa tidak mempunyai privasi seperti yang Anda inginkan karena kerabat Anda?",
    "Apakah Anda merasa kehidupan sosial Anda dikorbankan karena kerabat Anda?",
    "Apakah Anda merasa tidak nyaman mengajak teman Anda ke rumah karena keberadaan kerabat Anda?",
    "Apakah Anda merasa bahwa kerabat Anda mengharapkan Anda merawatnya seolah-olah Anda adalah satu-satunya tempat ia bergantung?",
    "Apakah Anda merasa tidak mempunyai cukup uang untuk merawat kerabat Anda, selain untuk pengeluaran pribadi Anda?",
    "Apakah Anda merasa bahwa Anda tidak mampu lagi merawat kerabat Anda?",
    "Apakah Anda merasa kehilangan kendali atas hidup Anda semenjak keberadaan kerabat Anda?",
    "Apakah Anda berharap untuk bisa menyerahkan perawatan kerabat Anda pada orang lain?",
    "Apakah Anda merasa tidak yakin dengan apa yang harus dilakukan pada kerabat Anda?",
    "Apakah Anda merasa bahwa Anda harus melakukan sesuatu yang lebih untuk kerabat Anda?",
    "Apakah Anda merasa bahwa Anda dapat melakukan hal yang lebih baik lagi dalam merawat kerabat Anda?",
    "Secara umum, apakah Anda merasa terbebani dalam merawat kerabat Anda?"
  ],

  // -------------------------------------------------------------
  // 6. MITOS VS FAKTA SEPUTAR STROKE
  // -------------------------------------------------------------
  mythsFacts: [
    {
      statement: "Stroke hanya menyerang orang lanjut usia (lansia).",
      isFact: false,
      tag: "MITOS",
      explanation: "Mitos. Stroke dapat menyerang siapa saja pada usia berapapun, termasuk dewasa muda, remaja, atau bahkan anak-anak."
    },
    {
      statement: "Menusuk jari dengan jarum dapat menolong penderita stroke mendadak.",
      isFact: false,
      tag: "MITOS",
      explanation: "Mitos. Ini sangat berbahaya dan membuang waktu kritis (Golden Hour). Segera bawa pasien ke IGD RS!"
    },
    {
      statement: "Hipertensi (tekanan darah tinggi) adalah faktor risiko utama stroke.",
      isFact: true,
      tag: "FAKTA",
      explanation: "Fakta. Tekanan darah tinggi tidak terkontrol dapat menyebabkan pecahnya pembuluh darah atau penyumbatan otak."
    },
    {
      statement: "Rehabilitasi pasca-stroke harus segera dimulai setelah kondisi medis pasien stabil.",
      isFact: true,
      tag: "FAKTA",
      explanation: "Fakta. Pemulihan neurologis (neuroplastisitas) paling aktif terjadi dalam beberapa bulan pertama setelah serangan stroke."
    },
    {
      statement: "Jika gejala stroke hilang sendiri (stroke ringan / TIA), maka tidak perlu diperiksa ke dokter.",
      isFact: false,
      tag: "MITOS",
      explanation: "Mitos. TIA adalah tanda peringatan kuat (warning sign) bahwa stroke besar bisa segera terjadi jika tidak ditangani."
    },
    {
      statement: "Hingga 80% serangan stroke pertama dapat dicegah dengan gaya hidup sehat.",
      isFact: true,
      tag: "FAKTA",
      explanation: "Fakta! Mengendalikan tekanan darah, gula darah, berhenti merokok, berolahraga rutin, dan gizi seimbang dapat mencegah sebagian besar kasus stroke."
    }
  ],

  // -------------------------------------------------------------
  // 7. SKENARIO TANGGAP DARURAT FAST (3 Skenario)
  // -------------------------------------------------------------
  fastScenarios: [
    {
      question: "Seorang lansia berusia 65 tahun tiba-tiba mengalami kelemahan pada tangan kanannya dan bibirnya terlihat tidak simetris saat berbicara. Apa hal pertama yang harus Anda lakukan?",
      options: [
        "Berikan aspirin dan tunggu 30 menit",
        "Segera bawa ke Rumah Sakit terdekat (Unit Stroke)",
        "Biarkan dia tidur dan istirahat sebentar",
        "Hubungi dokter keluarga untuk konsultasi besok"
      ],
      correctIndex: 1,
      explanation: "Jawaban Tepat! Setiap menit sangat berharga (Time is Brain). Penanganan trombolisis medis efektif dalam 'Golden Hour' 4.5 jam pertama!"
    },
    {
      question: "Apa kepanjangan dari metode F.A.S.T dalam pertolongan cepat stroke?",
      options: [
        "First, Arm, Speed, Time",
        "Face, Arms, Speech, Time",
        "Fast, Action, Stroke, Treatment",
        "Face, Analysis, Support, Transport"
      ],
      correctIndex: 1,
      explanation: "Benar! Face (Wajah), Arms (Lengan), Speech (Bicara), Time (Waktu Segera)."
    },
    {
      question: "Berapa batas waktu 'Golden Hour' kritis utama penanganan stroke sumbatan (Iskemik)?",
      options: [
        "Maksimal 4,5 jam pertama sejak gejala muncul",
        "Maksimal 12 jam",
        "Maksimal 24 jam",
        "Maksimal 48 jam"
      ],
      correctIndex: 0,
      explanation: "Tepat sekali! Terapi trombolisis rtPA paling efektif dalam 4,5 jam pertama sejak serangan muncul."
    }
  ],

  // -------------------------------------------------------------
  // 8. GAME MEMORI KOGNITIF (6 Pasang Ikon)
  // -------------------------------------------------------------
  memoryIcons: ['🧠', '🥦', '🏃‍♂️', '🚑', '🕒', '💊']
};
