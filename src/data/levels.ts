import { RoomLevel } from '../types/game';

export const GAME_LEVELS: RoomLevel[] = [
  {
    levelNumber: 1,
    id: 'level-1-gudang',
    roomName: 'Ruang Gudang Kedelai',
    tofuStage: 'Tahap 1: Pemilihan & Perendaman Kedelai',
    difficulty: 'Dasar',
    learningObjective:
      'Mengidentifikasi sifat benda padat dan cair serta perubahan bentuk awal saat kedelai direndam.',
    atmosphereDescription:
      'Ruang kelas paling tua di sayap barat sekolah. Karung-karung kedelai berjajar di dekat bak perendaman yang masih terisi air dingin.',
    chalkboardTitle: 'TAHAP 1: PERENDAMAN KEDELAI',
    chalkboardSteps: [
      '1. Biji kedelai = Benda Padat',
      '2. Air rendaman = Benda Cair',
      '3. Direndam 4-6 jam -> mengembang',
    ],
    accentColor: '#F59E0B',
    wallColor: 0x262f3b,
    floorColor: 0x3b2c20,
    clues: [
      {
        id: 'clue-1a',
        title: 'Buku Catatan Pak Tani',
        subtitle: 'Wujud Benda Padat & Benda Cair',
        diagramId: 'solid_vs_liquid',
        locationHint: 'Tergeletak di atas rak kayu sebelah kiri dekat karung kedelai.',
        scienceSummary:
          'Dalam pembuatan tahu, bahan utama yang digunakan adalah biji kedelai (benda padat) dan air bersih (benda cair).',
        keyPoints: [
          'Benda padat seperti biji kedelai memiliki bentuk dan ukuran yang tetap meski dipindahkan ke wadah berbeda.',
          'Benda cair seperti air memiliki bentuk yang berubah-ubah mengikuti bentuk wadahnya (baskom, ember, atau bak).',
        ],
        mysteryNote:
          'Catatan terselip: "Malam itu bel sekolah berbunyi sendiri, Pak Ardi buru-buru menyimpan kedelai ke dalam bak rendaman..."',
        position: [-3.8, 1.08, -1.6],
        propType: 'notebook',
      },
      {
        id: 'clue-1b',
        title: 'Toples Kedelai Basah',
        subtitle: 'Perubahan Ukuran & Kelunakan Benda',
        diagramId: 'soybean_soaking',
        locationHint: 'Tersimpan di dekat bak kayu perendaman di sisi kanan ruangan.',
        scienceSummary:
          'Merendam kedelai selama beberapa jam membuat biji kedelai menyerap air ke dalam pori-porinya.',
        keyPoints: [
          'Biji kedelai yang tadinya kering, kecil, dan keras berubah menjadi lebih besar (mengembang) dan lunak.',
          'Perubahan ini hanya mengubah ukuran dan kelunakan benda, wujud kedelai tetap padat.',
        ],
        mysteryNote:
          'Label toples bertuliskan: "Sampel Perendaman #01 — Harus cukup lunak sebelum masuk ke ruang penggilingan!"',
        position: [3.6, 0.92, 1.2],
        propType: 'jar',
      },
    ],
    questions: [
      {
        id: 'q-1a',
        relatedClueId: 'clue-1a',
        conceptTag: 'Sifat Wujud Benda',
        prompt:
          'Saat biji kedelai kering dan air dimasukkan ke dalam baskom perendaman, air mengikuti bentuk baskom sedangkan bentuk biji kedelai tetap. Mengapa hal itu terjadi?',
        options: [
          'Karena air adalah benda cair yang bentuknya mengikuti wadah, sedangkan kedelai adalah benda padat yang bentuknya tetap',
          'Karena biji kedelai lebih berat daripada air sehingga tidak bisa berubah',
          'Karena air dapat menguap seketika saat menyentuh baskom kayu',
          'Karena kedelai dan air sama-sama berwujud gas di dalam ruangan',
        ],
        correctIndex: 0,
        explanation:
          'Tepat sekali! Benda cair selalu menyesuaikan bentuk wadahnya, sedangkan benda padat mempertahankan bentuk aslinya.',
        hintIfWrong:
          'Ingat kembali Buku Catatan Pak Tani tentang perbedaan sifat benda padat dan benda cair.',
      },
      {
        id: 'q-1b',
        relatedClueId: 'clue-1b',
        conceptTag: 'Perubahan Bentuk Awal',
        prompt:
          'Setelah direndam dalam air bersih selama 4 jam di bak gudang, perubahan apa yang terjadi pada biji kedelai?',
        options: [
          'Biji kedelai membeku menjadi es batu',
          'Biji kedelai menyerap air sehingga ukurannya mengembang lebih besar dan menjadi lunak',
          'Biji kedelai berubah langsung menjadi uap air',
          'Biji kedelai menyusut dan menjadi lebih keras dari sebelumnya',
        ],
        correctIndex: 1,
        explanation:
          'Hebat! Air meresap ke dalam biji kedelai sehingga ukurannya mengembang dan teksturnya menjadi lunak untuk digiling.',
        hintIfWrong:
          'Periksa kembali catatan pada Toples Kedelai Basah mengenai reaksi kedelai saat menyerap air.',
      },
    ],
    unlockStoryFragment:
      'Kunci tua berbunyi klik! Di balik pintu pertama, terdengar samar suara roda batu yang pernah berputar di ruang sebelah.',
  },
  {
    levelNumber: 2,
    id: 'level-2-penggilingan',
    roomName: 'Ruang Penggilingan Tua',
    tofuStage: 'Tahap 2: Penggilingan Kedelai Menjadi Bubur',
    difficulty: 'Dasar-Menengah',
    learningObjective:
      'Memahami perubahan bentuk benda akibat gaya tekan/gesek serta perubahan energi pada mesin penggiling.',
    atmosphereDescription:
      'Meja batu penggilingan besar berdiri di tengah ruangan, dikelilingi serbuk kedelai kering dan roda engkol berkarat.',
    chalkboardTitle: 'TAHAP 2: PENGGILINGAN KEDELAI',
    chalkboardSteps: [
      '1. Biji kedelai -> Bubur kedelai',
      '2. Terjadi PERUBAHAN BENTUK benda',
      '3. Energi Listrik -> Energi Gerak',
    ],
    accentColor: '#38BDF8',
    wallColor: 0x24303c,
    floorColor: 0x332b26,
    clues: [
      {
        id: 'clue-2a',
        title: 'Batu Gilingan Mini',
        subtitle: 'Perubahan Bentuk Benda oleh Gaya',
        diagramId: 'grinding_shape',
        locationHint: 'Berada di sudut meja kerja bagian belakang sebelah kiri.',
        scienceSummary:
          'Biji kedelai yang sudah lunak digiling bersama sedikit air hingga hancur menjadi bubur kedelai yang lembut.',
        keyPoints: [
          'Gaya gesek dan gaya tekan antara dua permukaan batu giling menghancurkan butiran kedelai.',
          'Peristiwa ini merupakan contoh perubahan bentuk benda: dari biji padat utuh menjadi bubur halus.',
        ],
        mysteryNote:
          'Di bagian bawah batu tertulis: "Semakin halus bubur kedelai, semakin banyak sari tahu yang bisa dihasilkan!"',
        position: [-3.9, 0.95, -2.5],
        propType: 'millstone',
      },
      {
        id: 'clue-2b',
        title: 'Roda Engkol Berkarat',
        subtitle: 'Perubahan Energi Gerak & Listrik',
        diagramId: 'grinder_energy',
        locationHint: 'Tersembunyi di dekat tiang sudut kanan dekat papan tulis.',
        scienceSummary:
          'Untuk memutar batu gilingan yang berat, pengrajin menggunakan tenaga manusia atau mesin penggiling listrik.',
        keyPoints: [
          'Pada mesin giling listrik, energi listrik diubah menjadi energi gerak untuk memutar roda penggiling.',
          'Jika menggunakan engkol tangan, energi kimia dari makanan di tubuh berubah menjadi energi gerak.',
        ],
        mysteryNote:
          'Ada goresan kapur di roda: "Listrik sekolah padam pukul 21.00, mesin berhenti tepat saat bubur hampir selesai!"',
        position: [3.7, 0.78, -2.6],
        propType: 'crank',
      },
    ],
    questions: [
      {
        id: 'q-2a',
        relatedClueId: 'clue-2a',
        conceptTag: 'Perubahan Bentuk Benda',
        prompt:
          'Ketika biji kedelai digiling dengan batu penggiling hingga berubah menjadi bubur kedelai yang halus, peristiwa IPA apakah yang terjadi pada kedelai?',
        options: [
          'Perubahan bentuk benda karena gaya tekan dan gesekan',
          'Perubahan wujud dari benda gas menjadi benda padat',
          'Perubahan warna benda akibat pendinginan ekstrem',
          'Perubahan wujud menguap karena sinar matahari',
        ],
        correctIndex: 0,
        explanation:
          'Benar! Batu giling memberi gaya tekan dan gesek sehingga mengubah bentuk biji kedelai menjadi bubur halus.',
        hintIfWrong:
          'Baca lagi petunjuk Batu Gilingan Mini tentang akibat gaya gesek dan tekan pada biji kedelai.',
      },
      {
        id: 'q-2b',
        relatedClueId: 'clue-2b',
        conceptTag: 'Perubahan Bentuk Energi',
        prompt:
          'Pabrik tahu modern memakai mesin penggiling listrik agar roda penggiling berputar cepat. Perubahan bentuk energi yang terjadi pada mesin tersebut adalah...',
        options: [
          'Energi panas menjadi energi bunyi',
          'Energi listrik menjadi energi gerak',
          'Energi cahaya menjadi energi kimia',
          'Energi gerak menjadi energi nuklir',
        ],
        correctIndex: 1,
        explanation:
          'Tepat! Motor listrik mengubah energi listrik menjadi energi gerak untuk memutar batu gilingan.',
        hintIfWrong:
          'Cek kembali catatan Roda Engkol Berkarat mengenai sumber tenaga mesin penggiling listrik.',
      },
    ],
    unlockStoryFragment:
      'Pintu ruang penggilingan terbuka perlahan! Aroma hangat uap kedelai tercium dari balik ruangan berikutnya.',
  },
  {
    levelNumber: 3,
    id: 'level-3-dapur',
    roomName: 'Dapur Tungku Berkabut',
    tofuStage: 'Tahap 3: Perebusan Bubur Kedelai',
    difficulty: 'Menengah',
    learningObjective:
      'Menganalisis perubahan energi kimia menjadi energi panas serta perubahan wujud menguap dan mengembun saat merebus.',
    atmosphereDescription:
      'Kabut tipis menyelimuti tungku bata merah dengan kuali besi raksasa. Bara api redup masih berpendar di bawah tungku.',
    chalkboardTitle: 'TAHAP 3: PEREBUSAN & UAP AIR',
    chalkboardSteps: [
      '1. Kayu bakar: Energi Kimia -> Panas',
      '2. Air mendidih: Cair -> Gas (Menguap)',
      '3. Di tutup panci: Gas -> Cair (Mengembun)',
    ],
    accentColor: '#FB7185',
    wallColor: 0x2d2428,
    floorColor: 0x2a2422,
    clues: [
      {
        id: 'clue-3a',
        title: 'Termometer Tembaga Retak',
        subtitle: 'Perubahan Energi Kimia Menjadi Panas',
        diagramId: 'stove_heat_energy',
        locationHint: 'Terletak di rak dekat tumpukan kayu bakar di sisi kiri dapur.',
        scienceSummary:
          'Bubur kedelai harus direbus hingga mendidih di atas tungku kayu bakar atau kompor gas untuk menghilangkan bau langu.',
        keyPoints: [
          'Kayu bakar dan gas elpiji menyimpan energi kimia.',
          'Saat dibakar di dalam tungku, energi kimia berubah menjadi energi panas (kalor) dan energi cahaya dari nyala api.',
        ],
        mysteryNote:
          'Jarum termometer berhenti di angka 100°C: "Suhu tepat untuk merebus sari kedelai agar matang merata!"',
        position: [-3.9, 1.0, 1.4],
        propType: 'thermometer',
      },
      {
        id: 'clue-3b',
        title: 'Tutup Panci Berembun',
        subtitle: 'Menguap (Cair ke Gas) & Mengembun',
        diagramId: 'boiling_evaporation',
        locationHint: 'Tersandar di meja dapur sebelah kanan kuali besar.',
        scienceSummary:
          'Energi panas dari tungku membuat air di dalam kuali mendidih dan berubah menjadi uap air yang membumbung ke udara.',
        keyPoints: [
          'Perubahan wujud dari benda cair menjadi benda gas karena dipanaskan disebut MENGUAP.',
          'Ketika uap panas menyentuh tutup panci yang lebih dingin, uap berubah kembali menjadi tetesan air (MENGEMBUN).',
        ],
        mysteryNote:
          'Pada tutup panci ada catatan: "Hati-hati uap panas! Uap ini membuktikan proses perebusan baru saja dilakukan."',
        position: [3.8, 0.96, 0.4],
        propType: 'potlid',
      },
    ],
    questions: [
      {
        id: 'q-3a',
        relatedClueId: 'clue-3a',
        conceptTag: 'Transformasi Energi Panas',
        prompt:
          'Untuk mendidihkan kuali besar berisi bubur kedelai, tungku membakar kayu bakar hingga menyala. Perubahan bentuk energi yang terjadi saat kayu dibakar adalah...',
        options: [
          'Energi kimia pada kayu berubah menjadi energi panas dan cahaya',
          'Energi listrik pada kayu berubah menjadi energi magnet',
          'Energi gerak pada api berubah menjadi energi bunyi saja',
          'Energi panas pada air berubah menjadi energi dingin',
        ],
        correctIndex: 0,
        explanation:
          'Cerdas! Bahan bakar seperti kayu menyimpan energi kimia yang dilepaskan menjadi energi panas dan cahaya ketika terbakar.',
        hintIfWrong:
          'Lihat kembali Termometer Tembaga Retak tentang jenis energi yang tersimpan di dalam kayu bakar.',
      },
      {
        id: 'q-3b',
        relatedClueId: 'clue-3b',
        conceptTag: 'Menguap & Mengembun',
        prompt:
          'Saat bubur kedelai mendidih, terlihat kepulan uap naik ke atas. Ketika menyentuh tutup panci yang dingin, muncul titik-titik air. Dua perubahan wujud yang terjadi berurutan adalah...',
        options: [
          'Membeku lalu mencair',
          'Menguap (cair ke gas) lalu mengembun (gas ke cair)',
          'Menyublim lalu membeku',
          'Mencair lalu mengkristal',
        ],
        correctIndex: 1,
        explanation:
          'Luar biasa! Air panas menguap menjadi gas, lalu uap tersebut mendingin di tutup panci sehingga mengembun kembali menjadi air.',
        hintIfWrong:
          'Pelajari ulang gambar proses di Tutup Panci Berembun sebelum menjawab.',
      },
    ],
    unlockStoryFragment:
      'Tungku meredup dan pintu dapur terbuka! Kita semakin dekat ke ruang laboratorium IPA tempat eksperimen tahu dilakukan.',
  },
  {
    levelNumber: 4,
    id: 'level-4-laboratorium',
    roomName: 'Laboratorium Koagulasi',
    tofuStage: 'Tahap 4: Penyaringan & Penggumpalan Sari Tahu',
    difficulty: 'Menengah-Sulit',
    learningObjective:
      'Membedakan pemisahan wujud padat-cair saat penyaringan serta perubahan cair menjadi gumpalan padat lunak saat koagulasi.',
    atmosphereDescription:
      'Bekas ruang praktikum IPA sekolah. Tabung kaca, penyaring kain putih, dan botol larutan cuka tertata di meja laboratorium.',
    chalkboardTitle: 'TAHAP 4: SARING & GUMPAL',
    chalkboardSteps: [
      '1. Kain saring pisahkan sari (cair) & ampas (padat)',
      '2. Sari kedelai + cuka/biang = Menggumpal',
      '3. Cairan berubah menjadi dadih padat lunak',
    ],
    accentColor: '#A78BFA',
    wallColor: 0x22263a,
    floorColor: 0x242836,
    clues: [
      {
        id: 'clue-4a',
        title: 'Saringan Kain & Ampas',
        subtitle: 'Pemisahan Wujud Cair dan Padat',
        diagramId: 'filtering_separation',
        locationHint: 'Tergantung di rangka kayu sebelah kanan meja laboratorium.',
        scienceSummary:
          'Bubur kedelai yang sudah direbus dituang ke atas kain saring berpori halus untuk memisahkan sari kedelai dan ampasnya.',
        keyPoints: [
          'Sari kedelai yang berwujud CAIR mengalir lolos menembus pori-pori kain menuju tong penampungan.',
          'Ampas kedelai yang berwujud PADAT berukuran lebih besar sehingga tertahan di atas kain saring.',
        ],
        mysteryNote:
          'Catatan Lab: "Ampas padat tidak dibuang—biasanya diolah menjadi tempe gembus atau pakan ternak yang bermanfaat!"',
        position: [3.8, 1.1, -1.8],
        propType: 'strainer',
      },
      {
        id: 'clue-4b',
        title: 'Botol Cuka Biang Tahu',
        subtitle: 'Penggumpalan (Cair Menjadi Padat Lunak)',
        diagramId: 'coagulation_curd',
        locationHint: 'Tersembunyi di bawah sudut meja praktikum sebelah kiri.',
        scienceSummary:
          'Sari kedelai cair yang masih hangat dicampur dengan larutan asam cuka atau air biang tahu (sioko).',
        keyPoints: [
          'Penambahan zat asam menyebabkan protein sari kedelai menggumpal (koagulasi).',
          'Wujudnya berubah dari cairan putih menjadi gumpalan padat lunak bernama DADIH TAHU yang terpisah dari air bening.',
        ],
        mysteryNote:
          'Di label botol tertulis: "Teteskan biang perlahan sambil diaduk searah—inilah rahasia tekstur tahu yang lembut!"',
        position: [-3.7, 0.92, 1.8],
        propType: 'vinegar',
      },
    ],
    questions: [
      {
        id: 'q-4a',
        relatedClueId: 'clue-4a',
        conceptTag: 'Pemisahan Wujud Benda',
        prompt:
          'Mengapa kain saring mampu memisahkan sari kedelai dan ampas tahu dengan tepat setelah bubur kedelai direbus?',
        options: [
          'Karena sari kedelai berwujud cair sehingga bisa melewati pori kain, sedangkan ampas berwujud padat tertahan di atas kain',
          'Karena ampas kedelai menguap ke udara saat terkena kain saring',
          'Karena kain saring mengubah ampas padat menjadi benda gas',
          'Karena sari kedelai memiliki ukuran butiran lebih besar dari ampas',
        ],
        correctIndex: 0,
        explanation:
          'Tepat sekali! Perbedaan wujud dan ukuran partikel memungkinkan cairan lolos melewati pori kain sementara padatan tertahan.',
        hintIfWrong:
          'Ingat kembali penjelasan Saringan Kain & Ampas mengenai perbedaan sifat cair dan padat saat disaring.',
      },
      {
        id: 'q-4b',
        relatedClueId: 'clue-4b',
        conceptTag: 'Penggumpalan (Koagulasi)',
        prompt:
          'Sari kedelai hasil penyaringan awalnya berbentuk cair. Setelah diberi air cuka (biang tahu), perubahan apakah yang terjadi?',
        options: [
          'Sari kedelai tetap cair selamanya tanpa ada perubahan apa pun',
          'Sari kedelai langsung berubah menjadi gas berwarna putih',
          'Sari kedelai menggumpal membentuk dadih padat lunak dan terpisah dari air bening',
          'Sari kedelai berubah kembali menjadi biji kedelai utuh',
        ],
        correctIndex: 2,
        explanation:
          'Hebat! Reaksi dengan cuka menggumpalkan sari kedelai cair menjadi padatan lunak (dadih tahu).',
        hintIfWrong:
          'Cek kembali materi pada Botol Cuka Biang Tahu tentang proses koagulasi.',
      },
    ],
    unlockStoryFragment:
      'Gembok laboratorium terbuka! Hanya tersisa satu ruangan lagi: Ruang Rahasia Kepala Sekolah tempat jawaban seluruh misteri berada.',
  },
  {
    levelNumber: 5,
    id: 'level-5-kepsek',
    roomName: 'Ruang Rahasia Kepala Sekolah',
    tofuStage: 'Tahap 5: Pencetakan Tahu & Sintesis Energi',
    difficulty: 'Tantangan Akhir',
    learningObjective:
      'Menghubungkan gaya tekan dengan perubahan bentuk pada pencetakan tahu serta merangkai seluruh perubahan energi dan wujud benda.',
    atmosphereDescription:
      'Ruangan paling rahasia yang ternyata adalah pabrik mini percontohan sains sekolah. Rak cetakan kayu, batu pemberat, dan jurnal utama tertata rapi.',
    chalkboardTitle: 'TAHAP 5: CETAK & RANTAI IPA',
    chalkboardSteps: [
      '1. Dadih ditekan batu -> Air keluar, jadi balok',
      '2. Gaya tekan mengubah BENTUK dadih',
      '3. Energi lengkap: Gerak -> Panas -> Kimia',
    ],
    accentColor: '#10B981',
    wallColor: 0x1f2d2a,
    floorColor: 0x38281c,
    clues: [
      {
        id: 'clue-5a',
        title: 'Cetakan Kayu & Batu Pemberat',
        subtitle: 'Gaya Tekan Mengubah Bentuk Benda',
        diagramId: 'pressing_molding',
        locationHint: 'Berada di atas meja cetakan di sebelah kanan lemari buku.',
        scienceSummary:
          'Dadih tahu yang lunak dituangkan ke dalam kotak cetakan kayu berlubang yang dilapisi kain, lalu ditindih batu pemberat.',
        keyPoints: [
          'Gaya tekan dari batu pemberat memeras sisa air (benda cair) keluar melalui celah lubang cetakan.',
          'Dadih padat lunak memadat dan BERUBAH BENTUK mengikuti bentuk kotak cetakan menjadi balok tahu yang rapi.',
        ],
        mysteryNote:
          'Ukiran di sisi cetakan: "Sabar menunggu air menetes habis, maka tahu padat yang sempurna akan terbentuk."',
        position: [3.6, 0.96, 1.5],
        propType: 'mold',
      },
      {
        id: 'clue-5b',
        title: 'Jurnal Rahasia Pak Ardi',
        subtitle: 'Rangkuman Rantai Perubahan Wujud & Energi',
        diagramId: 'full_tofu_chain',
        locationHint: 'Tersimpan di samping meja kerja utama Kepala Sekolah di sisi kiri.',
        scienceSummary:
          'Seluruh proses pembuatan tahu—dari kedelai hingga tahu goreng—menggabungkan berbagai konsep perubahan wujud, bentuk, dan energi.',
        keyPoints: [
          'Perubahan Energi: Energi listrik → gerak (menggiling); Energi kimia kayu/gas → panas (merebus & menggoreng).',
          'Perubahan Bentuk & Wujud: Biji padat → bubur halus (bentuk); Air → uap (menguap); Sari cair → dadih padat lunak (menggumpal) → balok tahu (bentuk).',
        ],
        mysteryNote:
          'Surat terakhir Pak Ardi: "Siapa pun murid yang membaca jurnal ini dan berhasil menjawab teka-teki terakhir, dialah Peneliti Sains Muda sejati!"',
        position: [-3.7, 1.0, -1.2],
        propType: 'journal',
      },
    ],
    questions: [
      {
        id: 'q-5a',
        relatedClueId: 'clue-5a',
        conceptTag: 'HOTS: Gaya, Bentuk & Wujud',
        prompt:
          'Pada tahap akhir, dadih tahu diletakkan di kotak kayu berlubang lalu ditindih batu berat. Mengapa batu pemberat diperlukan pada tahap ini?',
        options: [
          'Untuk memanaskan tahu agar air di dalamnya mendidih menjadi gas',
          'Untuk memberi gaya tekan sehingga sisa air cair keluar dari celah dan dadih berubah bentuk menjadi balok tahu yang padat',
          'Untuk mencairkan kembali tahu menjadi susu kedelai',
          'Untuk mengubah energi cahaya lampu menjadi energi listrik',
        ],
        correctIndex: 1,
        explanation:
          'Sempurna! Gaya tekan batu memeras sisa cairan keluar sekaligus mencetak bentuk balok tahu padat.',
        hintIfWrong:
          'Periksa kembali diagram pada Cetakan Kayu & Batu Pemberat tentang dua fungsi utama penekanan.',
      },
      {
        id: 'q-5b',
        relatedClueId: 'clue-5b',
        conceptTag: 'HOTS: Rantai Perubahan Energi',
        prompt:
          'Urutan perubahan bentuk energi yang PALING TEPAT dari tahap menggiling kedelai memakai mesin listrik hingga merebus bubur kedelai di tungku kayu bakar adalah...',
        options: [
          'Energi panas → energi listrik, lalu energi gerak → energi bunyi',
          'Energi cahaya → energi kimia, lalu energi listrik → energi dingin',
          'Energi listrik → energi gerak (mesin giling), lalu energi kimia → energi panas (tungku kayu bakar)',
          'Energi bunyi → energi gerak, lalu energi panas → energi listrik',
        ],
        correctIndex: 2,
        explanation:
          'Brilian! Mesin giling mengubah listrik menjadi gerak, sedangkan pembakaran kayu mengubah energi kimia menjadi energi panas.',
        hintIfWrong:
          'Buka Jurnal Rahasia Pak Ardi untuk meninjau ulang rantai lengkap perubahan energi!',
      },
    ],
    unlockStoryFragment:
      'Semua pintu telah terbuka! Misteri sekolah terbengkalai akhirnya terungkap sepenuhnya.',
  },
];
