export const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Currently Trending', href: '#trending' },
  { label: 'Latest Posts', href: '#artikel' },
  { label: 'Peneliti', href: '#peneliti' },
  { label: 'Tentang IRC', href: '#tentang' },
];

export const categories = [
  'Semua Topik',
  'Behind the Paper',
  'Spotlight',
  'SDG Spotlight',
  'Di Balik Makalah',
  'Kesehatan Masyarakat',
  'Ilmu Lingkungan',
  'Kecerdasan Buatan',
  'Humaniora Digital',
];

export const submitTags = [
  'Behind the Paper',
  'Spotlight',
  'SDG Spotlight',
  'Di Balik Makalah',
  'Kesehatan Masyarakat',
  'Ilmu Lingkungan',
  'Kecerdasan Buatan',
  'Humaniora Digital',
];

export const defaultThumbnailByCategory = {
  'Behind the Paper': '/thumbnails/di-balik-makalah.svg',
  Spotlight: '/thumbnails/ilmu-lingkungan.svg',
  'SDG Spotlight': '/thumbnails/kesehatan-masyarakat.svg',
  'Di Balik Makalah': '/thumbnails/di-balik-makalah.svg',
  'Kesehatan Masyarakat': '/thumbnails/kesehatan-masyarakat.svg',
  'Ilmu Lingkungan': '/thumbnails/ilmu-lingkungan.svg',
  'Kecerdasan Buatan': '/thumbnails/kecerdasan-buatan.svg',
  'Humaniora Digital': '/thumbnails/humaniora-digital.svg',
};

export const demoResearcherUser = {
  id: 'demo-user',
  name: 'Dr. Raka Pradipta',
  initials: 'RP',
  affiliation: 'Universitas Indonesia',
  role: 'Peneliti Tamu (Demo)',
  email: 'raka.pradipta@demo-irc.ac.id',
};

export const heroData = {
  eyebrow: 'Platform Komunitas Riset Ilmiah',
  title: 'Menghubungkan Peneliti, Gagasan, dan Temuan Lintas Disiplin',
  description:
    'Ruang editorial terbuka bagi akademisi dan peneliti untuk berbagi catatan di balik publikasi, mendiskusikan metodologi, serta membangun kolaborasi ilmiah yang kredibel.',
  primaryCta: 'Jelajahi Komunitas',
  secondaryCta: 'Kirim Tulisan',
  featuredLabel: 'Sorotan Editorial',
  featuredArticle: {
    id: 'featured-1',
    category: 'SDG Spotlight',
    journal: 'Jurnal Konservasi & Kebijakan Tropis',
    thumbnail: '/thumbnails/ilmu-lingkungan.svg',
    thumbnailAlt: 'Ilustrasi kurva pemantauan ekologi tropis',
    title: 'Menjembatani Data Ekologi Tropis dengan Kebijakan Konservasi Berbasis Bukti',
    excerpt:
      'Bagaimana kolaborasi konsorsium peneliti lapangan dan pembuat kebijakan daerah mempercepat pemanfaatan data biodiversitas terbuka.',
    author: 'Dr. Ratna Sari Dewi',
    affiliation: 'Institut Teknologi Bandung',
    date: '14 Desember 2026',
    readTime: '6 menit baca',
    likesCount: 47,
    content: [
      'Selama satu dekade terakhir, ribuan set data pengamatan keanekaragaman hayati di kawasan hutan hujan tropis sering kali berhenti sebagai lampiran jurnal akademik tanpa pernah masuk ke meja perumusan tata ruang daerah.',
      'Melalui konsorsium lintas universitas yang dimulai pada 2024, tim kami menyusun ringkasan bukti ekologis dalam format standar yang dapat langsung dibaca oleh perencana wilayah. Kunci utamanya bukan sekadar membuka data mentah, melainkan menyertakan catatan ketidakpastian dan batas interpretasi secara jujur.',
      'Hasil awal di tiga kabupaten percontohan menunjukkan bahwa dialog rutin antara peneliti lapangan dan dinas lingkungan hidup mampu memangkas kesenjangan waktu adopsi temuan riset dari rata-rata empat tahun menjadi kurang dari enam bulan.',
    ],
    comments: [
      {
        id: 'fc-1',
        author: 'Prof. Hendra Wijaya',
        affiliation: 'Universitas Gadjah Mada',
        date: '15 Desember 2026',
        text: 'Pendekatan menyertakan batas ketidakpastian data sangat membantu pengambil kebijakan agar tidak salah menafsirkan tren lokal.',
      },
    ],
  },
  quickAccessCards: [
    {
      id: 'activity-feed',
      title: 'Activity Feed',
      subtitle: 'Pembaruan Terkini',
      description:
        'Pantau artikel terbaru, catatan di balik makalah, dan diskusi riset lintas disiplin.',
      ctaLabel: 'Buka linimasa',
      href: '#artikel',
      icon: 'activity',
    },
    {
      id: 'profile',
      title: 'Profile',
      subtitle: 'Direktori & Jejaring',
      description:
        'Kelola profil akademik Anda, publikasi terkait, dan daftar peneliti yang diikuti.',
      ctaLabel: 'Lihat profil peneliti',
      href: '#peneliti',
      icon: 'user',
    },
    {
      id: 'help-support',
      title: 'Help & Support',
      subtitle: 'Panduan Editorial',
      description:
        'Pelajari panduan penulisan kontributor, etika publikasi, serta bantuan teknis platform.',
      ctaLabel: 'Pusat bantuan',
      href: '#tentang',
      icon: 'help',
    },
  ],
};

export const trendingPosts = [
  {
    id: 'trend-1',
    rank: 1,
    category: 'Behind the Paper',
    journal: 'IRC Metodologi & Uji Klinis',
    thumbnail: '/thumbnails/di-balik-makalah.svg',
    thumbnailAlt: 'Ilustrasi protokol uji klinis multisentra',
    title: 'Mengapa Replikasi Uji Klinis Multisentra Membutuhkan Protokol Terbuka',
    excerpt:
      'Refleksi tim peneliti mengenai harmonisasi data pasien lintas rumah sakit rujukan untuk menekan bias pelaporan.',
    author: 'Prof. Hendra Wijaya',
    affiliation: 'Universitas Gadjah Mada',
    date: '15 Desember 2026',
    readTime: '6 menit baca',
    likesCount: 62,
    viewsCount: '2.410 pembaca',
    content: [
      'Ketika sebuah studi klinis melibatkan delapan rumah sakit rujukan di provinsi yang berbeda, tantangan terbesar bukanlah analisis statistik di tahap akhir, melainkan konsistensi pencatatan variabel dasar di lapangan.',
      'Dalam tulisan Behind the Paper ini, kami membagikan catatan harian saat menyelaraskan definisi operasional antar-tim perawat peneliti, termasuk revisi formulir pelaporan elektronik yang sempat tertunda tiga bulan.',
      'Dengan mempublikasikan protokol operasional lengkap sebelum rekrutmen pasien selesai, kelompok riset independen lain kini dapat mengevaluasi validitas eksternal studi kami secara transparan.',
    ],
    comments: [
      {
        id: 'tc-1',
        author: 'dr. Maya Puspita, Ph.D.',
        affiliation: 'Universitas Airlangga',
        date: '16 Desember 2026',
        text: 'Dokumentasi revisi formulir lapangan seperti ini jarang sekali diceritakan di makalah utama, padahal sangat krusial.',
      },
    ],
  },
  {
    id: 'trend-2',
    rank: 2,
    category: 'Kecerdasan Buatan',
    journal: 'Jurnal Komputasi Klinis Nusantara',
    thumbnail: '/thumbnails/kecerdasan-buatan.svg',
    thumbnailAlt: 'Diagram evaluasi model triase klinis',
    title: 'Audit Bias Algoritmik pada Sistem Triase Medis Berbahasa Indonesia',
    excerpt:
      'Temuan awal evaluasi keadilan model klasifikasi klinis di fasilitas layanan kesehatan primer daerah.',
    author: 'Dr. Aditya Pratama',
    affiliation: 'Universitas Indonesia',
    date: '14 Desember 2026',
    readTime: '7 menit baca',
    likesCount: 54,
    viewsCount: '1.980 pembaca',
    content: [
      'Sebagian besar model triase otomatis dilatih menggunakan catatan medis berbahasa Inggris yang memiliki struktur terminologi berbeda dengan catatan klinis di puskesmas Indonesia.',
      'Dalam audit terhadap 12.000 ringkasan keluhan pasien berbahasa Indonesia dan campuran bahasa daerah, kami menemukan penurunan akurasi signifikan pada kelompok usia lanjut akibat variasi penulisan singkatan lokal.',
      'Kami merilis daftar padanan istilah klinis terbuka agar pengembang sistem pendukung keputusan medis dapat melakukan uji kalibrasi sebelum implementasi.',
    ],
    comments: [],
  },
  {
    id: 'trend-3',
    rank: 3,
    category: 'Spotlight',
    journal: 'Buletin Ekologi Laut Tropis',
    thumbnail: '/thumbnails/ilmu-lingkungan.svg',
    thumbnailAlt: 'Grafik suhu permukaan laut dan terumbu karang',
    title: 'Peta Kerentanan Terumbu Karang Terhadap Anomali Suhu Laut 2026',
    excerpt:
      'Integrasi citra satelit resolusi tinggi dan pemantauan penyelam sukarelawan di segitiga karang timur.',
    author: 'Dr. Ratna Sari Dewi',
    affiliation: 'Institut Teknologi Bandung',
    date: '13 Desember 2026',
    readTime: '5 menit baca',
    likesCount: 41,
    viewsCount: '1.740 pembaca',
    content: [
      'Gelombang panas laut yang terjadi pada kuartal kedua tahun ini memicu pemutihan karang tidak merata di perairan Indonesia timur.',
      'Menggabungkan penginderaan jauh dengan observasi transek bawah air dari komunitas penyelam ilmiah memungkinkan pembaruan peta risiko mingguan yang jauh lebih presisi.',
      'Data terbuka ini kini digunakan pengelola kawasan konservasi perairan untuk memprioritaskan penutupan sementara lokasi wisata selam yang paling rentan.',
    ],
    comments: [],
  },
  {
    id: 'trend-4',
    rank: 4,
    category: 'SDG Spotlight',
    journal: 'Arsip Gizi & Kesehatan Populasi',
    thumbnail: '/thumbnails/kesehatan-masyarakat.svg',
    thumbnailAlt: 'Grafik indikator gizi anak usia sekolah',
    title: 'Ketahanan Pangan Perkotaan dan Pola Gizi Anak Usia Sekolah',
    excerpt:
      'Studi kohort dua tahun di tiga kota besar menunjukkan peran intervensi kantin sehat berbasis bahan lokal.',
    author: 'dr. Maya Puspita, Ph.D.',
    affiliation: 'Universitas Airlangga',
    date: '11 Desember 2026',
    readTime: '6 menit baca',
    likesCount: 38,
    viewsCount: '1.520 pembaca',
    content: [
      'Pencapaian target SDG 2 mengenai pengentasan malnutrisi di kawasan perkotaan padat penduduk memerlukan intervensi yang menyentuh ekosistem pangan sekolah.',
      'Studi kohort kami memantau 1.400 siswa sekolah dasar selama 24 bulan dan mencatat peningkatan asupan mikronutrien yang konsisten setelah sekolah bermitra dengan koperasi petani setempat.',
      'Ringkasan kebijakan dari temuan ini disusun untuk mendukung pengadaan pangan sekolah berkelanjutan di tingkat pemerintah kota.',
    ],
    comments: [],
  },
  {
    id: 'trend-5',
    rank: 5,
    category: 'Humaniora Digital',
    journal: 'Seri Kajian Epigrafi & Arsip',
    thumbnail: '/thumbnails/humaniora-digital.svg',
    thumbnailAlt: 'Ilustrasi rekonstruksi manuskrip dan prasasti digital',
    title: 'Pelestarian Prasasti Kuno Melalui Fotogrametri dan Repositori Terbuka',
    excerpt:
      'Kolaborasi arkeolog dan ilmuwan komputer dalam merekonstruksi teks epigrafi yang mengalami pelapukan.',
    author: 'Siti Aminah, M.Hum.',
    affiliation: 'Universitas Padjadjaran',
    date: '10 Desember 2026',
    readTime: '5 menit baca',
    likesCount: 29,
    viewsCount: '1.290 pembaca',
    content: [
      'Banyak prasasti batu di ruang terbuka menghadapi erosi alami yang mengancam keterbacaan aksara kuno dalam hitungan dekade.',
      'Dengan pemindaian fotogrametri multikamera berbiaya terjangkau, tim kami menghasilkan model permukaan tiga dimensi beresolusi sub-milimeter tanpa menyentuh permukaan batu.',
      'Seluruh berkas pembacaan awal diunggah dengan lisensi terbuka agar para filolog dari berbagai negara dapat mengajukan koreksi transkripsi secara kolaboratif.',
    ],
    comments: [],
  },
  {
    id: 'trend-6',
    rank: 6,
    category: 'Di Balik Makalah',
    journal: 'Jurnal Hidrologi Terapan',
    thumbnail: '/thumbnails/di-balik-makalah.svg',
    thumbnailAlt: 'Ilustrasi pemodelan hidrologi daerah aliran sungai',
    title: 'Pelajaran dari Revisi Sejawat: Memperjelas Asumsi Model Hidrologi DAS',
    excerpt:
      'Bagaimana komentar penelaah sejawat mendorong kami memvalidasi ulang skenario curah hujan ekstrem.',
    author: 'Dr. Nadia Kusuma',
    affiliation: 'Badan Riset dan Inovasi Nasional',
    date: '8 Desember 2026',
    readTime: '7 menit baca',
    likesCount: 33,
    viewsCount: '1.180 pembaca',
    content: [
      'Pada draf pertama makalah kami, proyeksi debit puncak sungai hanya mengandalkan rata-rata historis 20 tahun terakhir.',
      'Masukan tajam dari dua penelaah sejawat membuat kami menguji ulang model terhadap skenario curah hujan ekstrem lima tahun terakhir dan menemukan sensitivitas tinggi pada perubahan tutupan lahan hulu.',
      'Proses revisi selama empat bulan tersebut memang berat, tetapi justru menghasilkan rekomendasi mitigasi banjir yang jauh lebih kokoh.',
    ],
    comments: [],
  },
];

export const posts = [
  {
    id: 'post-1',
    category: 'Di Balik Makalah',
    journal: 'Jurnal Epidemiologi Pesisir',
    thumbnail: '/thumbnails/di-balik-makalah.svg',
    thumbnailAlt: 'Ilustrasi editorial grafik protokol data klinis',
    title: 'Transparansi Data Klinis dalam Studi Epidemiologi Daerah Pesisir',
    excerpt:
      'Bagaimana tim kami merancang protokol pengumpulan data lapangan yang etis dan dapat direplikasi bersama puskesmas setempat selama tiga tahun.',
    author: 'Prof. Hendra Wijaya',
    affiliation: 'Universitas Gadjah Mada',
    date: '12 Desember 2026',
    readTime: '7 menit baca',
    likesCount: 31,
    commentsCount: 1,
    content: [
      'Penelitian epidemiologi di wilayah kepulauan dan pesisir sering menghadapi kendala kontinuitas pencatatan pasien karena mobilitas penduduk yang tinggi.',
      'Selama tiga tahun bermitra dengan dua belas puskesmas, kami menerapkan prosedur anonimisasi berlapis sehingga data agregat dapat dibagikan kepada peneliti lain tanpa membuka identitas individu.',
      'Artikel ini merangkum daftar periksa etika dan skrip pembersihan data yang kami gunakan sebelum publikasi resmi di jurnal.',
    ],
    comments: [
      {
        id: 'pc-1',
        author: 'Dr. Ratna Sari Dewi',
        affiliation: 'Institut Teknologi Bandung',
        date: '13 Desember 2026',
        text: 'Skrip pembersihan data dengan dokumentasi anonimisasi seperti ini sangat relevan untuk diadaptasi pada survei ekologi sosial.',
      },
    ],
  },
  {
    id: 'post-2',
    category: 'Kecerdasan Buatan',
    journal: 'Prosiding Pemrosesan Bahasa Nusantara',
    thumbnail: '/thumbnails/kecerdasan-buatan.svg',
    thumbnailAlt: 'Diagram jejaring model bahasa daerah',
    title: 'Evaluasi Model Bahasa untuk Korpus Bahasa Daerah di Nusantara',
    excerpt:
      'Tantangan kurasi korpus berdaya sumber rendah dan pentingnya keterlibatan penutur asli dalam proses anotasi serta validasi semantik.',
    author: 'Dr. Aditya Pratama',
    affiliation: 'Universitas Indonesia',
    date: '9 Desember 2026',
    readTime: '5 menit baca',
    likesCount: 44,
    commentsCount: 1,
    content: [
      'Sebagian besar tolok ukur model bahasa modern belum mencakup keragaman sintaksis dan ragam tutur bahasa daerah di Indonesia.',
      'Bersama peneliti linguistik daerah, kami menyusun dataset uji untuk lima bahasa daerah dengan prinsip atribusi kontributor yang jelas bagi komunitas penutur asli.',
      'Hasil evaluasi menunjukkan bahwa pemangkasan ukuran model yang disertai kurasi data berkualitas jauh lebih efektif daripada sekadar menambah jumlah parameter.',
    ],
    comments: [
      {
        id: 'pc-2',
        author: 'Siti Aminah, M.Hum.',
        affiliation: 'Universitas Padjadjaran',
        date: '10 Desember 2026',
        text: 'Prinsip atribusi untuk penutur asli merupakan langkah penting dalam etika riset korpus bahasa daerah.',
      },
    ],
  },
  {
    id: 'post-3',
    category: 'Ilmu Lingkungan',
    journal: 'Jurnal Konservasi & Karbon Biru',
    thumbnail: '/thumbnails/ilmu-lingkungan.svg',
    thumbnailAlt: 'Kurva pengukuran ekosistem pesisir dan karbon biru',
    title: 'Pemulihan Ekosistem Mangrove: Pelajaran dari Pengukuran Karbon Biru',
    excerpt:
      'Catatan metodologis mengenai kalibrasi sensor lapangan dan konsistensi pengukuran sedimen di wilayah muara Sumatera dan Kalimantan.',
    author: 'Dr. Nadia Kusuma',
    affiliation: 'Badan Riset dan Inovasi Nasional',
    date: '5 Desember 2026',
    readTime: '8 menit baca',
    likesCount: 27,
    commentsCount: 0,
    content: [
      'Pengukuran cadangan karbon biru pada ekosistem mangrove membutuhkan ketelitian tinggi dalam pengambilan sampel inti sedimen di zona pasang surut.',
      'Kami membandingkan tiga metode kalibrasi lapangan selama musim penghujan dan kemarau untuk memastikan angka serapan karbon tidak bias oleh fluktuasi salinitas musiman.',
      'Seluruh tabel kalibrasi telah kami lampirkan dalam repositori komunitas agar dapat diuji oleh kelompok riset pesisir lainnya.',
    ],
    comments: [],
  },
  {
    id: 'post-4',
    category: 'Humaniora Digital',
    journal: 'Kajian Filologi & Metadata Terbuka',
    thumbnail: '/thumbnails/humaniora-digital.svg',
    thumbnailAlt: 'Ilustrasi halaman manuskrip digital terbuka',
    title: 'Digitalisasi Manuskrip Klasik dengan Standar Metadata Terbuka',
    excerpt:
      'Membangun repositori arsip sejarah yang dapat diakses lintas institusi tanpa mengorbankan konteks filologis naskah asli.',
    author: 'Siti Aminah, M.Hum.',
    affiliation: 'Universitas Padjadjaran',
    date: '2 Desember 2026',
    readTime: '6 menit baca',
    likesCount: 19,
    commentsCount: 0,
    content: [
      'Upaya digitalisasi naskah kuno di berbagai perpustakaan daerah kerap terhambat oleh perbedaan format penamaan berkas dan skema katalogisasi.',
      'Mengadopsi standar IIIF dan metadata terbuka memungkinkan peneliti membandingkan varian halaman naskah dari dua museum yang berbeda dalam satu jendela telaah.',
      'Tulisan ini menguraikan panduan teknis ringkas bagi pengelola koleksi naskah kampus yang ingin membuka akses arsip secara bertahap.',
    ],
    comments: [],
  },
  {
    id: 'post-5',
    category: 'Kesehatan Masyarakat',
    journal: 'Buletin Kesehatan Lingkungan Indonesia',
    thumbnail: '/thumbnails/kesehatan-masyarakat.svg',
    thumbnailAlt: 'Grafik batang pemantauan kualitas udara berbasis komunitas',
    title: 'Efektivitas Surveilans Kualitas Udara Berbasis Komunitas di Kawasan Industri',
    excerpt:
      'Evaluasi jaringan sensor berbiaya terjangkau bersama kader kesehatan warga untuk deteksi dini risiko gangguan pernapasan.',
    author: 'dr. Maya Puspita, Ph.D.',
    affiliation: 'Universitas Airlangga',
    date: '29 November 2026',
    readTime: '6 menit baca',
    likesCount: 36,
    commentsCount: 0,
    content: [
      'Keterbatasan stasiun pemantauan kualitas udara resmi di tingkat kelurahan membuat data paparan partikulat halus sering kali terlambat dianalisis.',
      'Selama dua belas bulan, kami melatih 40 kader kesehatan lingkungan untuk mengoperasikan sensor partikulat berbiaya rendah yang dikalibrasi berkala dengan alat rujukan laboratorium.',
      'Keterlibatan warga tidak hanya memperkaya resolusi spasial data kesehatan lingkungan, tetapi juga memperkuat kesadaran pencegahan di tingkat rumah tangga.',
    ],
    comments: [],
  },
  {
    id: 'post-6',
    category: 'Behind the Paper',
    journal: 'Sains Terbuka & Reproduksibilitas',
    thumbnail: '/thumbnails/di-balik-makalah.svg',
    thumbnailAlt: 'Ilustrasi dokumentasi kode analisis terbuka',
    title: 'Berbagi Skrip Analisis R dan Python sebagai Lampiran Jurnal Ilmiah',
    excerpt:
      'Panduan praktis merapikan lingkungan komputasi agar penelaah sejawat dan pembaca dapat memverifikasi setiap grafik publikasi.',
    author: 'Dr. Aditya Pratama',
    affiliation: 'Universitas Indonesia',
    date: '25 November 2026',
    readTime: '4 menit baca',
    likesCount: 51,
    commentsCount: 0,
    content: [
      'Banyak kode analisis yang dilampirkan pada makalah ilmiah gagal dijalankan ulang enam bulan setelah terbit karena ketergantungan versi pustaka yang tidak tercatat.',
      'Langkah sederhana seperti membekukan daftar versi paket, memisahkan berkas konfigurasi jalur direktori, serta menyediakan data sintetis kecil untuk pengujian sudah sangat meningkatkan reproduksibilitas.',
      'Komunitas kami menyediakan templat struktur repositori siap pakai bagi penulis yang bersiap mengirimkan naskah.',
    ],
    comments: [],
  },
];

export const researchers = [
  {
    id: 'res-1',
    name: 'Dr. Ratna Sari Dewi',
    initials: 'RD',
    role: 'Peneliti Utama Ekologi Tropis',
    affiliation: 'Institut Teknologi Bandung',
    field: 'Konservasi & Keanekaragaman Hayati',
    publicationsCount: 38,
    followersCount: 412,
  },
  {
    id: 'res-2',
    name: 'Prof. Hendra Wijaya',
    initials: 'HW',
    role: 'Guru Besar Epidemiologi',
    affiliation: 'Universitas Gadjah Mada',
    field: 'Kesehatan Masyarakat & Biostatistik',
    publicationsCount: 64,
    followersCount: 685,
  },
  {
    id: 'res-3',
    name: 'Dr. Aditya Pratama',
    initials: 'AP',
    role: 'Lektor Kepala Ilmu Komputer',
    affiliation: 'Universitas Indonesia',
    field: 'Pemrosesan Bahasa Alami',
    publicationsCount: 29,
    followersCount: 530,
  },
  {
    id: 'res-4',
    name: 'dr. Maya Puspita, Ph.D.',
    initials: 'MP',
    role: 'Peneliti Kesehatan Lingkungan',
    affiliation: 'Universitas Airlangga',
    field: 'Epidemiologi & Gizi Masyarakat',
    publicationsCount: 42,
    followersCount: 348,
  },
];

export const communities = [
  {
    id: 'com-1',
    name: 'Komunitas Sains Terbuka & Reproduksibilitas',
    discipline: 'Metodologi Riset',
    description:
      'Forum diskusi mengenai praregistrasi studi, berbagi kode analisis, dan praktik penelaahan sejawat yang transparan.',
    membersCount: 1240,
    postsThisMonth: 34,
  },
  {
    id: 'com-2',
    name: 'Jaringan Riset Iklim & Ekologi Tropis',
    discipline: 'Ilmu Lingkungan',
    description:
      'Ruang kolaborasi peneliti klimatologi, ekologi, dan kebijakan publik untuk memantau perubahan ekosistem tropis.',
    membersCount: 980,
    postsThisMonth: 27,
  },
  {
    id: 'com-3',
    name: 'Forum Kesehatan Global & Epidemiologi',
    discipline: 'Kedokteran & Kesehatan',
    description:
      'Pertukaran temuan lapangan, surveilans penyakit menular, serta penguatan sistem kesehatan berbasis bukti.',
    membersCount: 1520,
    postsThisMonth: 41,
  },
  {
    id: 'com-4',
    name: 'Konsorsium Kecerdasan Buatan Bertanggung Jawab',
    discipline: 'Ilmu Komputer & Etika',
    description:
      'Diskusi mengenai evaluasi keadilan model, tata kelola dataset terbuka, dan penerapan AI pada layanan publik.',
    membersCount: 1105,
    postsThisMonth: 32,
  },
  {
    id: 'com-5',
    name: 'Komunitas Humaniora Digital & Arsip Terbuka',
    discipline: 'Humaniora & Sejarah',
    description:
      'Jejaring peneliti filologi, sejarah, dan ilmu perpustakaan dalam standardisasi pelestarian naskah nusantara.',
    membersCount: 645,
    postsThisMonth: 19,
  },
  {
    id: 'com-6',
    name: 'Lingkar Riset Energi Terbarukan & Material Maju',
    discipline: 'Teknik & Sains Material',
    description:
      'Pertukaran hasil uji laboratorium baterai, fotovoltaik, dan teknologi dekarbonisasi industri nasional.',
    membersCount: 890,
    postsThisMonth: 24,
  },
];

export const footerData = {
  brandDescription:
    'IRC (Research Communities Platform) adalah ruang komunikasi ilmiah terbuka yang mempertemukan peneliti, penulis jurnal, dan komunitas disiplin ilmu.',
  columns: [
    {
      title: 'Platform',
      links: [
        { label: 'Currently Trending', href: '#trending' },
        { label: 'Latest Posts', href: '#artikel' },
        { label: 'Direktori Komunitas', href: '#komunitas' },
        { label: 'Connect with Researchers', href: '#peneliti' },
      ],
    },
    {
      title: 'Tata Kelola Editorial',
      links: [
        { label: 'Pedoman Komunitas', href: '#pedoman' },
        { label: 'Etika Publikasi', href: '#etika' },
        { label: 'Kebijakan Sains Terbuka', href: '#sains-terbuka' },
        { label: 'Pusat Bantuan', href: '#bantuan' },
      ],
    },
  ],
  disclaimer:
    'Penyangkalan Editorial: Seluruh opini, catatan riset, dan komentar yang dipublikasikan pada platform ini merupakan pandangan pribadi masing-masing penulis serta tidak mewakili pernyataan resmi institusi afiliasi maupun dewan editorial IRC.',
  legalLinks: [
    { label: 'Kebijakan Privasi', href: '#privasi' },
    { label: 'Ketentuan Layanan', href: '#ketentuan' },
    { label: 'Kebijakan Kuki', href: '#kuki' },
    { label: 'Aksesibilitas', href: '#aksesibilitas' },
  ],
  reportButtonLabel: 'Report content',
  reportSuccessMessage:
    'Terima kasih. Tim moderasi editorial telah menerima pemberitahuan peninjauan konten Anda.',
  copyright: '© 2026 IRC — Research Communities Platform. Seluruh hak cipta dilindungi.',
};
