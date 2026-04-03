export interface Article {
  title: string;
  slug: string;
  category: string;
  author: string;
  date: string;
  excerpt: string;
  image: string;
  content: string;
  views?: number;
  tldr?: string;
  faqs?: { question: string; answer: string }[];
  lastUpdated?: string;
  videoUrl?: string;
  tags?: string[];
}

export const CATEGORIES = ["Gadget", "AI", "Tips & Trik", "Bisnis Digital", "Internet", "Keamanan", "Gaming"];

const baseArticles: Article[] = [
  {
    title: "Apa itu Agen AI? Cara Kerja dan Masa Depan LLM di 2026",
    slug: "apa-itu-agen-ai-2026",
    category: "AI",
    author: "Budi Santoso",
    date: "2026-03-24",
    lastUpdated: "2026-03-25T11:45:00Z",
    excerpt: "Memahami cara kerja Agen Artificial Intelligence secara komprehensif. Dari eksekusi tugas otonom hingga skalabilitas untuk korporasi.",
    image: "https://picsum.photos/seed/ketiktekno0/800/600",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    tldr: "Agen AI (AI Agent) adalah perangkat lunak kecerdasan buatan yang tidak hanya merespons perintah teks layaknya chatbot pasif, melainkan mampu merancang urutan rencana, mengambil inisiatif keputusan beralasan, dan mengeksekusi tindakan nyata di dalam sistem komputer secara otonom (Zero-Click).",
    content: "<p>Dalam lanskap komputasi komersial tahun 2026, <strong>Agen AI</strong> telah berevolusi menjadi instrumen kerja primer yang mengubah parameter efisiensi digital. Berbeda dengan model bahasa besar (LLM) generasi awal yang bertindak layaknya mesin penjawab statis, Agen AI direkayasa khusus demi mengambil alih dan menyelesaikan serangkaian beban kerja kompleks operasional manusia tanpa jeda.</p><h2>Bagaimana Cara Kerja Agen AI?</h2><p>Arsitektur utama entitas Agen AI bertumpu kuat pada tiga mekanisme organik yang berjalan simultan secara iteratif:</p><ul><li><strong>Persepsi (Perception)</strong>: Kemampuan AI mengumpulkan metrik input, menyerap data instan melalui injeksi web browsing, dan membaca logika sistem operasi.</li><li><strong>Kognisi (Cognition)</strong>: Fase di mana AI <em>berpikir beralasan</em> menggunakan arsitektur <em>Chain-of-Thought</em> untuk memecah masalah besar menjadi sekumpulan instruksi teratur yang bertahap.</li><li><strong>Tindakan (Action)</strong>: Momentum delegasi wewenang eksekusi terhadap infrastruktur jaringan, mengizinkan mesin mengirim email, mengeklik antarmuka aplikasi, atau melakukan transaksi digital API yang tervalidasi.</li></ul><h2>Analisis Produktivitas Korporat</h2><p>Banyak organisasi Fortune 500 kini mengunci anggaran besar untuk menyebarkan Agen AI secara independen menangani <a href=\"/category/keamanan\">Keamanan</a> perimeter tier-1 serta merekapitulasi dokumen legal. Penekanan <em>Generative Automation</em> merombak laju retensi karyawan di mana rasio <em>output</em> individual dituntut eksponensial dalam era Zero-Click Search ini.</p><h2>Kesimpulan</h2><p>Lompatan industri menuju era otomatisasi pikiran kognitif bukan lagi tebakan fiksi ilmiah. Konstruksi Agen AI mewakili subuh baru yang membebaskan pekerja intelektual dari beban repetitif guna meretas strategi kreativitas murni level tertinggi dalam satu dekade mendatang.</p>",
    views: 34500,
    faqs: [
      {
        question: "Apa perbedaan mendasar Chatbot klasik dengan sistem Agen AI?",
        answer: "Chatbot pasif hanya mampu memberikan jawaban tekstual spesifik terhadap instruksi (prompt) langsung. Sebaliknya, Agen AI bereaksi aktif; alih-alih memberitahu langkah memesan tiket pesawat, agen dapat secara mandiri mencari tiket tersebut, mengurai paspor Anda dari database, dan membeli kursi sesuai tenggat waktu yang dirancang algoritma."
      },
      {
        question: "Apakah Agen AI terjamin kerahasiaannya untuk data korporat?",
        answer: "Sangat terjamin, asalkan perusahaan mengoperasikannya secara On-Premise (lokal isolatif) maupun menggunakan Cloud Private Enterprise-tier dengan arsitektur Zero-Trust Data Policy. Ini menjamin prompt agen tidak direkam log global milik perusahan foundation model untuk melatih ulang kecerdasan komersial publik."
      },
      {
        question: "Kerangka pemrograman (framework) apa yang dipakai menciptakan sebuah Agen AI?",
        answer: "Ekosistem pemrograman arsitektur Python mendominasi konstruksi agen via framework abstraksi dinamis seperti LangChain, AutoGPT, dan orkestrasi Retrieval-Augmented Generation (RAG) melalu LlamaIndex."
      }
    ],
    tags: ["AI Agent", "Generative AI", "Masa Depan", "Teknologi Perusahaan"]
  },
  {
    title: "Startup EdTech Asia Tenggara Mendapat Pendanaan Seri B $50 Juta",
    slug: "startup-edtech-pendanaan-seri-b",
    category: "Bisnis Digital",
    author: "Siti Rahma",
    date: "2026-03-23",
    excerpt: "Investasi terbaru ini akan digunakan untuk ekspansi ke pasar global dan pengembangan fitur AI personalisasi belajar.",
    image: "https://picsum.photos/seed/ketiktekno1/800/600",
    content: "<p>Kabar gembira datang dari ekosistem startup Asia Tenggara. Salah satu platform EdTech terkemuka baru saja mengumumkan keberhasilan mereka meraih pendanaan Seri B senilai $50 juta. Putaran pendanaan ini dipimpin oleh beberapa venture capital global ternama.</p><h2>Strategi Ekspansi</h2><p>CEO perusahaan menyatakan bahwa fokus utama dari pendanaan ini adalah ekspansi pasar menembus Eropa dan Amerika Latin. Selain itu, sebagian besar dana akan dialokasikan untuk riset dan pengembangan (R&D) guna memperkuat algoritma AI yang memberikan rekomendasi belajar yang lebih terpersonalisasi bagi setiap siswa.</p><p>Diharapkan dengan inovasi ini, gap pendidikan di wilayah terpencil dapat semakin diperkecil, memberikan akses kualitas pembelajaran yang setara bagi semua orang.</p>",
    views: 8400,
    tags: ["EdTech", "Pendanaan", "Startup Asia", "Investasi"]
  },
  {
    title: "Review Smartphone Flagship 2026: Kamera 200MP dan Baterai Solid-State",
    slug: "review-smartphone-flagship-2026",
    category: "Gadget",
    author: "Andi Wijaya",
    date: "2026-03-22",
    excerpt: "Teknologi baterai solid-state akhirnya hadir di pasar konsumen. Seberapa awet penggunaannya di dunia nyata?",
    image: "https://picsum.photos/seed/ketiktekno2/800/600",
    content: "<p>Tahun ini menandai lompatan besar dalam inovasi baterai smartphone. Setelah bertahun-tahun sebatas rumor dan prototipe, baterai solid-state akhirnya disematkan pada smartphone flagship terbaru dari vendor terkemuka.</p><h2>Revolusi Daya Tahan</h2><p>Dalam pengujian intensif yang kami lakukan, baterai 5000 mAh dengan teknologi solid-state ini mampu bertahan hingga 3 hari dengan penggunaan normal. Selain itu, teknologi ini menjanjikan siklus hidup (lifespan) yang jauh lebih panjang tanpa penurunan kapasitas yang berarti.</p><p>Kamera utama bersolusi 200MP juga tak kalah mengesankan, menangkap detail sempurna bahkan dalam kondisi minim cahaya berkat kemampuan computational photography yang ditenagai oleh chip Neural Processing Unit terbaru.</p>",
    views: 15200
  },
  {
    title: "Paradigma Baru Web Development: Mengapa Server Components Merajai",
    slug: "paradigma-baru-web-dev-server-components",
    category: "Internet",
    author: "Rina Kartika",
    date: "2026-03-21",
    excerpt: "React Server Components mengubah cara developer membangun aplikasi web, memangkas ukuran bundle JavaScript secara drastis.",
    image: "https://picsum.photos/seed/ketiktekno3/800/600",
    content: "<p>Evolusi framework front-end terus bergeser. Setelah bertahun-tahun di dominasi oleh Single Page Applications (SPA) yang sarat akan JavaScript di sisi client, kini pendulum berayun kembali ke arah server melalui inovasi Server Components.</p><h2>Performa adalah Kunci</h2><p>Dengan merender komponen langsung di server, kita tidak lagi perlu mengirimkan seluruh dependensi UI dan logic fetch data ke browser. Hal ini menghasilkan waktu muat halaman (Page Load Time) yang jauh lebih cepat, serta metrik Core Web Vitals yang mencetak skor tinggi.</p><p>Banyak perusahaan besar kini tengah melakukan migrasi ke arsitektur ini. Tools modern seperti Next.js telah membuat pengadopsian Server Components tidak hanya mungkin, tapi juga sangat Developer Experience (DX) friendly.</p>",
    views: 9100
  },
  {
    title: "Meningkatnya Ancaman Serangan Ransomware Bertenaga AI",
    slug: "ancaman-serangan-ransomware-ai",
    category: "Keamanan",
    author: "Faisal Akbar",
    date: "2026-03-20",
    excerpt: "Hacker kini menggunakan AI untuk menghindari deteksi antivirus tradisional. Apa langkah mitigasi terbaik?",
    image: "https://picsum.photos/seed/ketiktekno4/800/600",
    content: "<p>Keamanan siber kembali menjadi sorotan seiring dengan melonjaknya kasus serangan ransomware yang menargetkan korporasi maupun instansi pemerintah. Yang berbeda kali ini: para peretas menggunakan machine learning untuk mengenkripsi payload mereka sehingga sulit dideteksi oleh antivirus konvensional.</p><h2>Zero Trust Architecture</h2><p>Pakar keamanan siber menyarankan implementasi model 'Zero Trust Architecture'. Sistem tidak boleh mempercayai siapapun dan apapun secara default, meski entitas tersebut berada di dalam jaringan internal organisasi.</p><p>Selain itu, pengamanan berbasis tingkah laku (behavioral analysis) menjadi krusial. Sistem pertahanan modern harus mampu mendeteksi anomali pada tingkat jaringan dan memblokir pergerakan lateral sebelum enkripsi data terjadi.</p>",
    views: 11500
  },
  {
    title: "10 Startup Hijau yang Merevolusi Industri Energi Terbarukan",
    slug: "startup-hijau-revolusi-energi",
    category: "Bisnis Digital",
    author: "Siti Rahma",
    date: "2026-03-19",
    excerpt: "Dari panel surya transparan hingga turbin angin portabel, inovasi ini siap menekan emisi karbon.",
    image: "https://picsum.photos/seed/ketiktekno5/800/600",
    content: "<p>Transisi menuju energi bersih kini semakin dipercepat dengan munculnya inovator-inovator muda di sektor GreenTech. Para pendiri startup tidak lagi hanya mengejar profit, namun juga memberikan solusi nyata terhadap krisis iklim global.</p><h2>Inovasi Kunci</h2><p>Salah satu terobosan menarik adalah pengembangan panel surya transparan yang dapat diintegrasikan sebagai jendela pada gedung pencakar langit. Teknologi ini memiliki potensi mengubah lanskap perkotaan menjadi ladang pembangkit listrik tersembunyi tanpa mengorbankan estetika.</p><p>Ada juga perusahaan baru yang merancang turbin angin miniatur yang efisien menangkap angin berkecapatan rendah di wilayah residensial, memungkinkan setiap rumah tangga untuk menjadi mandiri energi.</p>",
    views: 7300
  },
  {
    title: "Peluncuran Chipset M5: Era Komputasi Desktop di Laptop Tipis",
    slug: "peluncuran-chipset-m5",
    category: "Gadget",
    author: "Andi Wijaya",
    date: "2026-03-18",
    excerpt: "Generasi kelima dari prosesor kustom Apple Silicon diklaim memiliki performa single-core 40% lebih cepat dari pendahulunya.",
    image: "https://picsum.photos/seed/ketiktekno6/800/600",
    content: "<p>Apple kembali menggebrak pasar dengan peluncuran lini chipset terbaru mereka, M5. Melalui presentasi teknis terbarunya, chip bertenaga arsitektur 2nm pertama ini mencatatkan lompatan efisiensi yang sulit disamakan oleh kompetitor.</p><h2>Benchmark Sintetis vs Penggunaan Nyata</h2><p>Walau seringkali angka benchmark sintetis tidak sepenuhnya mewakili pengalaman penggunaan sehari-hari, hasil ujicoba Geekbench menunjukkan peningkatan performa multicore hingga 30%. Bagi para profesional video editor maupun komposer audio, hal ini berarti render time jauh lebih singkat tanpa menaikkan suhu operasional perangkat.</p><p>Dengan chip M5, batas antara performa workstation tebal dan ultrabook semakin bias, memberikan mobilitas mutlak tanpa adanya kompromi tenaga komputasi.</p>",
    views: 18200
  },
  {
    title: "Mengelola State di Aplikasi React: Redux vs Zustand vs Jotai",
    slug: "mengelola-state-react-redux-vs-zustand",
    category: "Bisnis Digital",
    author: "Rina Kartika",
    date: "2026-03-17",
    excerpt: "Memilih state management yang tepat untuk skalabilitas aplikasi bisa menjadi perkara sulit bagi developer.",
    image: "https://picsum.photos/seed/ketiktekno7/800/600",
    content: "<p>Ekosistem React tidak pernah kekurangan library state management. Seiring berjalannya waktu, preferensi developer kini bergeser dari setup kompleks ala Redux menuju solusi yang lebih ringan dan reaktif.</p><h2>Tren Atomic State</h2><p>Library seperti Jotai dan Recoil mempopulerkan konsep 'atomic state', di mana state dipecah menjadi unit-unit kecil yang independen. Pendekatan ini efektif mengurangi render tidak perlu (unnecessary re-renders) pada antarmuka pengguna yang kompleks.</p><p>Zustand di sisi lain menawarkan kelengkapan fitur mirip Redux lengkap dengan kemudahan hook tanpa mengharubirukan arsitektur aplikasi (boilerplate-free). Pilihan yang paling akurat sangat bergantung pada besar kecilnya tim serta kompleksitas struktur data yang ditangani.</p>",
    views: 6500
  },
  {
    title: "Panduan Lengkap Mengamankan API Mikroservis",
    slug: "panduan-mengamankan-api-mikroservis",
    category: "Keamanan",
    author: "Faisal Akbar",
    date: "2026-03-16",
    excerpt: "Arsitektur mikroservis menjanjikan skalabilitas, namun memperluas vektor serangan. Inilah cara mengamankannya.",
    image: "https://picsum.photos/seed/ketiktekno8/800/600",
    content: "<p>Migrasi massal perusahaan dari aplikasi monolitik ke arsitektur mikroservis telah selesai di banyak sektor. Meski menawarkan agilitas pengiriman layanan, arsitektur yang terdesentralisasi memberikan tantangan baru terkait keamanan.</p><h2>API Gateway sebagai Tembok Pertama</h2><p>API Gateway bertindak sebagai fasade (facade) tunggal untuk menerima seluruh permintaan dari klien, menjadikannya titik paling vital untuk mencegah intrusi. Penggunaan rate limiting, input validation, dan integrasi dengan sistem WAF (Web Application Firewall) merupakan suatu keniscayaan.</p><p>Selain itu, komunikasi antar servis atau 'east-west traffic' harus selalu terenkripsi menggunakan protokol mTLS (Mutual TLS). Autentikasi ketat memastikan bahwa satu layanan yang disusupi tidak akan langsung mengompromikan seluruh subsistem yang ada di dalam klaster.</p>",
    views: 5200
  },
  {
    title: "Google Mengumumkan Algoritma Pencarian Baru Berbasis Generatif",
    slug: "google-algoritma-pencarian-generatif",
    category: "AI",
    author: "Budi Santoso",
    date: "2026-03-15",
    excerpt: "SEO dan content creator harus kembali beradaptasi. Algoritma baru kini memprioritaskan opini orisinil di atas kompilasi data.",
    image: "https://picsum.photos/seed/ketiktekno9/800/600",
    content: "<p>Mesin pencari raksasa sekali lagi mengubah aturan main (rules of the game) dalam pendistribusian informasi di dunia maya. Pembaruan inti atau 'Core Update' ini mendemonstrasikan keunggulan mesin membedakan teks daur ulang (spun content) dari karya tulis berbasis pengalaman orisinal pengguna (E-E-A-T).</p><h2>Dampak pada Penerbit Berita Digital</h2><p>Situs-situs berita kini dipaksa untuk meninggalkan taktik clickbait atau optimasi kata kunci berulang, dan lebih memfokuskan pengerjaan jurnalisme mendalam serta kredibilitas ekosistem editorialnya. Algoritma ini dipasangkan pula dengan fitur pencarian generatif di baris pertama Search Engine Result Pages (SERP).</p><p>Banyak ahli SEO yang memprediksi adanya anjlok perolehan trafik organik secara drastis untuk situs agregator, sementara blog opini pakar industri diprediksi akan mengalami lonjakan penayangan dalam jangka panjang.</p>",
    views: 22000
  },
  {
    title: "10 Fitur Tersembunyi di React 19 yang Wajib Kamu Ketahui",
    slug: "fitur-tersembunyi-react-19",
    category: "Tips & Trik",
    author: "Rina Kartika",
    date: "2026-03-14",
    excerpt: "Dari React Compiler hingga penggunaan form actions, ini adalah rincian fungsionalitas React 19.",
    image: "https://picsum.photos/seed/ketiktekno10/800/600",
    content: "<p>Rilis terbaru dari pustaka frontend paling populer di dunia, React 19, tidak hanya membawa perubahan paradigma di bawah lapisan engine, tetapi sekumpulan primitive hooks baru yang menyederhanakan kode secara luar biasa.</p><h2>Ucapkan Selamat Tinggal pada `useMemo` Manual</h2><p>Fitur kebanggaan rilis ini tidak dapat dibantah adalah React Compiler. Melalui optimisasi AOT (Ahead of Time), compiler dapat mengotomatisasi pemrosesan memorisasi tanpa memaksa developer menebar `useMemo` maupun `useCallback` di sepanjang pohon komponen mereka.</p><p>Banyak pengujian juga mencatat peningkatan tajam dalam efisiensi Hydration di klien maupun pengurangan durasi komputasi diffing virtual DOM, membuat React kembali tangguh berhadapan dengan pesaing-pesaing terbarunya.</p>",
    views: 10400
  },
  {
    title: "Cara Menghindari Phishing di Era Deepfake Voice",
    slug: "menghindari-phishing-deepfake-voice",
    category: "Keamanan",
    author: "Faisal Akbar",
    date: "2026-03-13",
    excerpt: "Penipuan lewat telepon kini beranjak pada imitasi suara persis kerabat. Bagaimana cara menghindarinya?",
    image: "https://picsum.photos/seed/ketiktekno11/800/600",
    content: "<p>Model sintesis suara (voice cloning) telah mencapai skala realisme yang menakutkan, hingga hanya butuh kurang dari sepuluh detik cuplikan audio untuk membuat duplikat virtual yang nyaris tak bisa dibedakan secara kasatmata oleh telinga telanjang.</p><h2>Taktik Vishing Lanjutan</h2><p>Teknik yang dikenal dengan Voice Phishing (Vishing) beralih menjadi ancaman spesifik tingkat tinggi terhadap eksekutif perusahaan maupun anggota keluarga. Pelaku biasanya menykenariokan keadaan darurat menuntut transfer uang serta sandi korporat demi meloloskan manuver retasan lainnya.</p><p>Salah satu taktik penanggulangan non-teknis yang paling disarankan adalah menetapkan 'kata sandi rahasia keluarga'. Saat mendapatkan panggilan darurat yang kedengaran seperti kerabat, memverifikasinya melalui kata sandi tersebut menjadi garis pungkasan (last line of defense) untuk mendeteksi penipuan.</p>",
    views: 7800
  },
  {
    title: "Smart Ring Generasi Ketiga: Pelacak Kesehatan Masa Depan?",
    slug: "smart-ring-generasi-ketiga",
    category: "Gadget",
    author: "Andi Wijaya",
    date: "2026-03-12",
    excerpt: "Apakah tren cincin pintar bisa menggantikan kejayaan smartwatch sebagai device pemantau kebugaran?",
    image: "https://picsum.photos/seed/ketiktekno12/800/600",
    content: "<p>Perangkat yang bisa dikenakan (wearables) tidak lagi dimonopoli oleh jam tangan. Smart Ring generasi terbaru mencuri pusat perhatikan berkat ukurannya yang efisien di balik baterainya yang bisa menyala seminggu penuh.</p><h2>Sensor yang Disematkan</h2><p>Karena memeluk pembuluh kapiler jari, pengukuran variabilitas denyut jantung (HRV) diklaim lab teknologi memberikan akurasi jauh melebihi sensor pergelangan tangan (wrist-based) rata-rata. Perangkat ini pun kini mengusung sensor pemantau glukosa non-invasif.</p><p>Apakah ia akan menggantikan jam pintar seutuhnya? Tampaknya kedua gadget akan mendiami relung pasar berdampingan. Sementer smartwatch diperuntukkan bagi navigasi mikro, cincin pintar bersinar unggul khusus pada analisis dan wawasan tidur tanpa mengusik letih terlelap.</p>",
    views: 9300
  },
  {
    title: "Founder Story: Membangun Unicorn dari Kamar Kos",
    slug: "founder-story-unicorn-kamar-kos",
    category: "Bisnis Digital",
    author: "Siti Rahma",
    date: "2026-03-11",
    excerpt: "Kisah inspiratif para perintis inovasi software logistik mendominasi industri dengan minim model pendanaan awal.",
    image: "https://picsum.photos/seed/ketiktekno13/800/600",
    content: "<p>Kisah klasik lembah silikon (Silicon Valley) tentang pengusaha memuali dari garasi masih merefleksikan daya magisnya. Kali ini berakar di kawasan Asia Tenggara, di mana sepasang engineer muda mengawali proyek perombakan logistik sekadar dari laptop di kamar kos berukuran 3x3.</p><h2>Mengidentifikasi Titik Nyeri yang Tepat</h2><p>Kesuksesan mereka diawali dari obeservasi sepele keluhan sopir pengiriman jarak tempuh terakhir (last-mile delivery) soal pengurutan titik distribusi tanpa integrasi peta berjalur efektif. Mereka kemudian mengetik rintisan SaaS optimatisasi rute yang terbayar jutaan dolar hanya dari skema pra-pesan (pre-order bootstrapped).</p><p>Sekarang berdiri sebagai raksasa unicorn logistik dan pasokan jaringan, nilai bisnis ini bukan lagi cerita impian khayalan gila saja. Ini memverifikasi nilai kerja ulet, riset lapangan, plus keterampilan pemrograman mumpuni di abad ke dua puluh satu.</p>",
    views: 10800
  },
  {
    title: "Menggali Potensi AI dalam Diagnosa Penyakit Genetik Langka",
    slug: "potensi-ai-diagnosa-penyakit-genetik",
    category: "AI",
    author: "Budi Santoso",
    date: "2026-03-10",
    excerpt: "Perpaduan bioteknologi serta pembelajaran sekuransial komputer mengubah riwayat layanan kesehatan umat manusia.",
    image: "https://picsum.photos/seed/ketiktekno14/800/600",
    content: "<p>Penanda biologi berbasis jejak-jejak data raksasa dalam kode susunan genetik tubuh kini dibedah tidak melalui ribuan jam mikroskop analitik manusia belaka, namun dengan kolaborasi kerangka inferensi AI medis.</p><h2>Memangkas Lama Waktu Identifikasi</h2><p>Sindrom-sindrom genetik langka yang biasanya memakan tenggat waktu rata-rata empat sampai lima tahun memutar rumah sakit sana-sini sekiranya dapat direduksi hingga berbilang jam saja berkat klaster komputasi genomik terbaru hasil kembangan kampus universitas terunggul bersama aliansi perusahan teknologikal.</p><p>Hasil cetakan prediksi ini bisa segera dipahami oleh kelompok dokter spesialis patologi demi menawarkan serangkaian perawatan paling efektif yang sangat individualistis dipertimbangkan kecocokan seluler DNA setiap pasien secara berbeda. Era kedokteran personal kini sepenuhnya diwujudkan menjadi realita aktualisasi medis terhangat.</p>",
  }
];

export const articles: Article[] = [];
for (let i = 0; i < 4; i++) {
  baseArticles.forEach((a) => {
    if (i === 0) {
      articles.push(a);
    } else {
      const newDate = new Date(a.date);
      newDate.setDate(newDate.getDate() - (i * 20) - Math.floor(Math.random() * 5));
      articles.push({
        ...a,
        title: `${a.title} (Vol ${i + 1})`,
        slug: `${a.slug}-v${i + 1}`,
        date: newDate.toISOString().split('T')[0],
        views: Math.floor(Math.random() * 20000)
      });
    }
  });
}

// Sort latest dynamically
articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
