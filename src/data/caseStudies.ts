import type { CaseStudy } from "../types/portfolio";
import { DECK_SLIDES_DATA } from "./deckSlides";

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    id: "case-mabims",
    number: "01",
    group: "MABIMS",
    tabTitle: "MABIMS 2026",
    tabSub: "Forum empat negara",
    title: "Identitas visual forum MABIMS ke-50",
    summary:
      "Saya merancang identitas visual untuk pertemuan Brunei Darussalam, Indonesia, Malaysia, dan Singapura.",
    meta: {
      client: "Pusat Informasi & Humas UIN Jakarta · Kemenag RI",
      role: "Desainer grafis",
      year: "November 2026",
      deliverables: "Dua pilihan desain acara"
    },
    challenge:
      "Judul seminar yang panjang harus berbagi ruang dengan dua logo, empat bendera, dan kaligrafi Khaira Ummah.",
    approach:
      "Saya menempatkan logo Kementerian Agama dan UIN Jakarta sejajar di atas judul. Keempat bendera saya buat sama besar.",
    outcome:
      "Saya menyiapkan dua pilihan warna untuk panitia, satu dominan biru dan satu lagi memadukan biru, hijau, dan emas.",
    notesTitle: "Tata letak forum",
    designNotes: [
      "Urutan bendera mengikuti urutan resmi negara anggota.",
      "Saya memakai komponen Figma agar susunan elemen bisa disesuaikan dengan ukuran media."
    ],
    galleryLayout: "comparison",
    assets: [
      {
        src: "/media/mabims/figma-proses.webp",
        thumb: "/media/mabims/figma-proses-sm.webp",
        alt: "Tangkapan layar ruang kerja Figma sistem multi-format MABIMS 2026",
        caption: "Susunan desain MABIMS di Figma",
        kind: "image",
        ratioLabel: "Proses Figma"
      },
      {
        src: "/media/mabims/kv-utama.webp",
        thumb: "/media/mabims/kv-utama-sm.webp",
        alt: "Key Visual Utama Seminar Kertas Tema MABIMS 2026 eksplorasi biru-hijau",
        caption: "Desain dengan aksen hijau dan emas",
        kind: "image",
        ratioLabel: "Poster 4:5"
      },
      {
        src: "/media/mabims/kv-varian-biru.webp",
        thumb: "/media/mabims/kv-varian-biru-sm.webp",
        alt: "Key Visual varian biru formal Seminar Kertas Tema MABIMS 2026",
        caption: "Alternatif biru",
        kind: "image",
        ratioLabel: "Varian 4:5"
      }
    ],
    metrics: [
      { value: "4 Negara", label: "Delegasi Brunei, Indonesia, Malaysia & Singapura" },
      { value: "Figma", label: "Penyesuaian ukuran desain" },
      { value: "2 versi", label: "Pilihan warna untuk panitia" }
    ]
  },
  {
    id: "case-deck",
    number: "02",
    group: "Presentation Deck",
    tabTitle: "AMH 2026",
    tabSub: "Presentasi resmi",
    title: "Presentasi resmi UIN Jakarta untuk AMH 2026",
    summary:
      "Saya menyusun presentasi UIN Jakarta untuk Anugerah Media Humas (AMH) 2026.",
    meta: {
      client: "UIN Syarif Hidayatullah Jakarta · KOMDIGI AMH 2026",
      role: "Desainer presentasi",
      year: "Oktober 2026",
      deliverables: "Presentasi 11 slide (PDF)"
    },
    challenge:
      "Juri perlu memahami isi liputan di Baduy sekaligus melihat data penonton YouTube.",
    approach:
      "Saya membuka presentasi dengan latar liputan dan kode QR menuju video. Setelah foto kegiatan warga, saya menampilkan data dari YouTube Studio.",
    outcome:
      "UIN Jakarta menggunakan 11 slide ini untuk penilaian kategori Media Audiovisual.",
    notesTitle: "Sumber data",
    designNotes: [
      "Tangkapan layar YouTube Studio memperlihatkan data kanal dan video.",
      "Angka 4,2 juta penayangan merujuk pada seluruh kanal UIN Jakarta."
    ],
    pillars: [
      {
        number: "01",
        title: "Ekoteologi",
        detail: "Keselarasan antara keyakinan spiritual dan tanggung jawab nyata dalam merawat kelestarian alam."
      },
      {
        number: "02",
        title: "Kearifan & Budaya Lokal",
        detail: "Dokumentasi seni kendang, angklung bambu, pencak silat padepokan, serta kegiatan budaya warga desa."
      },
      {
        number: "03",
        title: "Kontribusi Nyata & Refleksi",
        detail: "Pendampingan belajar anak, kebersihan lingkungan, perbaikan saluran air, serta kejujuran terhadap tantangan lapangan."
      }
    ],
    quote: {
      text: "Lojor teu wenang dipotong, pendek teu wenang disambung.",
      source: "Falsafah lokal tanah Baduy mengenai menjaga keseimbangan alam dan tidak bersikap serakah"
    },
    youtubeEmbedId: "dWYFZmt0c4M",
    deckSlides: DECK_SLIDES_DATA,
    galleryLayout: "grid",
    assets: [],
    metrics: [
      { value: "11 Slide", label: "Presentasi AMH 2026" },
      { value: "4,2 Jt", label: "Total Penayangan Kanal (@uinjktofficial)" },
      { value: "66 Rb+", label: "Pelanggan Kanal YouTube Resmi" },
      { value: "35,1%", label: "Trafik Eksternal Video KKN" }
    ],
    ctas: [
      {
        label: "Unduh presentasi (PDF)",
        href: "/media/docs/deck-amh-2026.pdf",
        external: true
      },
      {
        label: "Tonton Video di YouTube",
        href: "https://youtu.be/dWYFZmt0c4M?si=Rg83YtxNrdTommIj",
        external: true
      }
    ]
  },
  {
    id: "case-daily",
    number: "03",
    group: "Konten Harian",
    tabTitle: "Humas UIN",
    tabSub: "Komunikasi publik",
    title: "Informasi harian untuk sivitas akademika",
    summary:
      "Saya membuat materi harian untuk kanal resmi UIN Jakarta.",
    meta: {
      client: "Pusat Informasi & Humas UIN Jakarta",
      role: "Desainer grafis",
      year: "2026",
      deliverables: "Berita, pengumuman, dan materi edukasi"
    },
    challenge:
      "Berita, ucapan belasungkawa, dan informasi fakultas perlu disampaikan dengan nada yang berbeda.",
    approach:
      "Saya menonjolkan judul pada berita, memakai tata letak sederhana untuk ucapan duka, dan meniru tampilan percakapan untuk materi edukasi.",
    outcome:
      "Tim humas memiliki beberapa format yang bisa dipilih sesuai jenis pengumuman.",
    notesTitle: "Identitas kampus",
    designNotes: [
      "Logo kampus berada di atas dan informasi kontak di bawah.",
      "Untuk poster organisasi mahasiswa, saya menambahkan bingkai tanpa mengubah isi poster."
    ],
    galleryLayout: "grid",
    assets: [
      {
        src: "/media/daily/uinjkt-news.webp",
        thumb: "/media/daily/uinjkt-news-sm.webp",
        alt: "#UINJKTNews Pembaruan Informasi Sepekan",
        caption: "#UINJKTNews — Berita Mingguan KIP Kuliah",
        kind: "image",
        ratioLabel: "Berita"
      },
      {
        src: "/media/daily/pray-for-ntt.webp",
        thumb: "/media/daily/pray-for-ntt-sm.webp",
        alt: "Publikasi Belasungkawa Pray For NTT",
        caption: "Ucapan duka untuk NTT",
        kind: "image",
        ratioLabel: "Resmi"
      },
      {
        src: "/media/daily/uinjkt-insight.webp",
        thumb: "/media/daily/uinjkt-insight-sm.webp",
        alt: "#UINJKTInsight edukasi kebiasaan harian",
        caption: "#UINJKTInsight — Edukasi Harian",
        kind: "image",
        ratioLabel: "Edukasi"
      },
      {
        src: "/media/daily/faktanya-fdikom.webp",
        thumb: "/media/daily/faktanya-fdikom-sm.webp",
        alt: "Konten pengenalan FDIKOM",
        caption: "Faktanya! Anak FDIKOM",
        kind: "image",
        ratioLabel: "Edukasi"
      },
      {
        src: "/media/daily/jaga-sikap.webp",
        thumb: "/media/daily/jaga-sikap-sm.webp",
        alt: "Sosialisasi Kode Etik Mahasiswa UIN Jakarta",
        caption: "Sosialisasi Kode Etik Mahasiswa",
        kind: "image",
        ratioLabel: "Carousel"
      },
      {
        src: "/media/daily/alumni-joey.webp",
        thumb: "/media/daily/alumni-joey-sm.webp",
        alt: "Konten aktual sorotan alumni dan mahasiswa",
        caption: "Sorotan Aktual — Konten Interaktif",
        kind: "image",
        ratioLabel: "Aktual"
      },
      {
        src: "/media/daily/medpart-cover.webp",
        thumb: "/media/daily/medpart-cover-sm.webp",
        alt: "Sampul Media Partner Kegiatan Mahasiswa",
        caption: "Sampul Media Partner — Kegiatan Mahasiswa",
        kind: "image",
        ratioLabel: "Slide 1"
      },
      {
        src: "/media/daily/medpart-imanity.webp",
        thumb: "/media/daily/medpart-imanity-sm.webp",
        alt: "Bingkai Media Partner IMANITY #2",
        caption: "Bingkai Media Partner — IMANITY #2",
        kind: "image",
        ratioLabel: "Slide 2"
      }
    ],
    metrics: [
      { value: "Berita", label: "#UINJKTNews" },
      { value: "Edukasi", label: "#UINJKTInsight" },
      { value: "Acara", label: "Poster kegiatan mahasiswa" }
    ]
  },
  {
    id: "case-event-wisuda",
    number: "04",
    group: "Wisuda & Acara",
    tabTitle: "Wisuda & acara",
    tabSub: "Layar dan digital",
    title: "Dari layar wisuda ke liputan digital",
    summary:
      "Saya merancang materi Wisuda ke-141 dan Hari Guru untuk layar panggung dan media sosial.",
    meta: {
      client: "Pusat Informasi & Humas UIN Jakarta",
      role: "Desainer grafis acara",
      year: "Sep – Nov 2026",
      deliverables: "Layar panggung, bingkai liputan, dan poster"
    },
    challenge:
      "Susunan teks yang cocok untuk layar lebar sulit dibaca jika langsung diperkecil ke layar ponsel.",
    approach:
      "Saya menata ulang judul, logo, dan bingkai foto di Figma untuk tiap ukuran layar.",
    outcome:
      "Desain wisuda tampil di videotron 7 × 3,5 meter, unggahan berseri, dan bingkai liputan vertikal.",
    notesTitle: "Penyesuaian untuk ponsel",
    designNotes: [
      "Pada Instagram Story, saya menyisakan ruang agar tombol aplikasi tidak menutupi foto.",
      "Untuk unggahan Wisudawan Terbaik, saya memakai format potret 4:5."
    ],
    galleryLayout: "grid",
    assets: [
      {
        src: "/media/wisuda/videotron.webp",
        thumb: "/media/wisuda/videotron-sm.webp",
        alt: "Videotron Wisuda ke-141 ukuran 7x3,5 meter",
        caption: "Videotron 7×3,5 m — Wisuda ke-141",
        kind: "image",
        ratioLabel: "Panggung 2:1"
      },
      {
        src: "/media/wisuda/live-report.webp",
        thumb: "/media/wisuda/live-report-sm.webp",
        alt: "Bingkai liputan langsung Wisuda ke-141",
        caption: "Bingkai Liputan Langsung 9:16",
        kind: "image",
        ratioLabel: "Story 9:16"
      },
      {
        src: "/media/wisuda/wisudawan-terbaik-cover.webp",
        thumb: "/media/wisuda/wisudawan-terbaik-cover-sm.webp",
        alt: "Sampul Wisudawan Terbaik Wisuda ke-141",
        caption: "Sampul Wisudawan Terbaik 4:5",
        kind: "image",
        ratioLabel: "Carousel 4:5"
      },
      {
        src: "/media/wisuda/figma-proses.webp",
        thumb: "/media/wisuda/figma-proses-sm.webp",
        alt: "Ruang kerja Figma sistem visual Wisuda ke-141",
        caption: "Ruang Kerja Figma — Wisuda ke-141",
        kind: "image",
        ratioLabel: "Proses Figma"
      },
      {
        src: "/media/event/hari-guru.webp",
        thumb: "/media/event/hari-guru-sm.webp",
        alt: "Key Visual Hari Guru 25 November 2026",
        caption: "Poster Hari Guru — 25 November 2026",
        kind: "image",
        ratioLabel: "KV 4:5"
      },
      {
        src: "/media/event/figma-proses.webp",
        thumb: "/media/event/figma-proses-sm.webp",
        alt: "Ruang kerja Figma penyesuaian format Hari Guru 2026",
        caption: "Proses Figma — Adaptasi Hari Guru 2026",
        kind: "image",
        ratioLabel: "Proses Figma"
      },
      {
        src: "/media/event/sumpah-pemuda.webp",
        thumb: "/media/event/sumpah-pemuda-sm.webp",
        alt: "Peringatan 98 Tahun Hari Sumpah Pemuda",
        caption: "98 Tahun Sumpah Pemuda — 28 Okt 2026",
        kind: "image",
        ratioLabel: "Vertikal 9:16"
      },
      {
        src: "/media/event/doa-bersama.webp",
        thumb: "/media/event/doa-bersama-sm.webp",
        alt: "Doa Bersama untuk Kemaslahatan Bangsa",
        caption: "Sejuta Doa untuk Negeri — 12 Nov 2026",
        kind: "image",
        ratioLabel: "Prioritas 4:5"
      }
    ],
    metrics: [
      { value: "7×3,5 m", label: "Dimensi Layar Videotron Panggung" },
      { value: "2:1 → 9:16", label: "Rentang Penyesuaian Rasio Media" },
      { value: "5 Agenda", label: "Wisuda, Hari Guru, Sumpah Pemuda, Doa & AKIP" }
    ]
  },
  {
    id: "case-rdkfm",
    number: "05",
    group: "RDKFM",
    tabTitle: "RDKFM",
    tabSub: "Radio kampus",
    title: "Identitas visual 107.9 RDKFM",
    summary:
      "Saya ikut menyusun panduan visual radio kampus 107.9 RDKFM.",
    meta: {
      client: "107.9 RDKFM — UIN Syarif Hidayatullah Jakarta",
      role: "Desainer grafis, tim kreatif",
      year: "2025 – Sekarang",
      deliverables: "Panduan visual, promosi siaran, dan sertifikat"
    },
    challenge:
      "Promosi siaran perlu menarik perhatian di ponsel, sedangkan sertifikat harus mudah dibaca saat dicetak.",
    approach:
      "Untuk siaran, saya memadukan foto dan warna cerah. Pada sertifikat, saya memberi lebih banyak ruang untuk nama penerima dan tanda tangan.",
    outcome:
      "Saya menerapkan panduan itu pada promosi siaran serta sertifikat ROFFAIR dan SAOS.",
    notesTitle: "Persiapan publikasi",
    designNotes: [
      "Logo dan informasi kanal siaran menempati posisi yang sama pada setiap promosi.",
      "Berkas cetak memuat ruang untuk nomor surat dan pengesahan."
    ],
    galleryLayout: "grid",
    assets: [
      {
        src: "/media/rdkfm/sertifikat-roffair.webp",
        thumb: "/media/rdkfm/sertifikat-roffair-sm.webp",
        alt: "Sertifikat Penghargaan ROFFAIR 2026 RDKFM",
        caption: "Materi Cetak — Sertifikat ROFFAIR 2026",
        kind: "image",
        ratioLabel: "Cetak A4"
      },
      {
        src: "/media/rdkfm/sertifikat-saos.webp",
        thumb: "/media/rdkfm/sertifikat-saos-sm.webp",
        alt: "Sertifikat Sansor Open House RDKFM",
        caption: "Materi Cetak — Sertifikat SAOS (Radio Mercu Buana)",
        kind: "image",
        ratioLabel: "Cetak A4"
      },
      {
        src: "/media/rdkfm/pdd-revisi.webp",
        thumb: "/media/rdkfm/pdd-revisi-sm.webp",
        alt: "Konten media sosial RDKFM PDD Revisi",
        caption: "Publikasi 9:16 — PDD Revisi",
        kind: "image",
        ratioLabel: "9:16"
      },
      {
        src: "/media/rdkfm/kebiasaan-sebelum-pergi.webp",
        thumb: "/media/rdkfm/kebiasaan-sebelum-pergi-sm.webp",
        alt: "Konten RDKFM Kebiasaan Sebelum Pergi",
        caption: "Publikasi 9:16 — Kebiasaan Sebelum Pergi",
        kind: "image",
        ratioLabel: "9:16"
      },
      {
        src: "/media/rdkfm/earth-day.webp",
        thumb: "/media/rdkfm/earth-day-sm.webp",
        alt: "Kampanye Hari Bumi 22 April 2026 RDKFM",
        caption: "Kampanye — Hari Bumi (22 April 2026)",
        kind: "image",
        ratioLabel: "9:16"
      },
      {
        src: "/media/rdkfm/ekspektasi-maba.webp",
        thumb: "/media/rdkfm/ekspektasi-maba-sm.webp",
        alt: "Konten RDKFM Ekspektasi Mahasiswa Baru",
        caption: "Publikasi 9:16 — Ekspektasi Hari Pertama Kuliah",
        kind: "image",
        ratioLabel: "9:16"
      }
    ],
    metrics: [
      { value: "2025 – Kini", label: "Aktif di Creative Department RDKFM" },
      { value: "Digital & Cetak", label: "Konten 9:16 hingga Sertifikat Resmi" },
      { value: "Sertifikat", label: "ROFFAIR dan SAOS" }
    ]
  },
  {
    id: "case-personal",
    number: "06",
    group: "Proyek Personal",
    tabTitle: "@parisGFX",
    tabSub: "Pinterest",
    title: "6,6 juta tayangan organik di Pinterest",
    summary:
      "Di luar kegiatan kampus, saya membuat poster dan gambar latar yang saya bagikan lewat akun pribadi @parisGFX.",
    meta: {
      client: "Proyek Personal · @parisGFX (Pinterest)",
      role: "Desainer grafis",
      year: "Jul 2025 – Des 2026",
      deliverables: "Poster tipografi dan gambar latar"
    },
    challenge:
      "Saat gambar tampil kecil di Pinterest, tulisan dan objek utama mudah tenggelam di antara detail lain.",
    approach:
      "Saya mencoba siluet dan warna kontras. Untuk poster “Cuman Temen?”, saya menyusun teks seperti panel percakapan.",
    outcome:
      "Dari 1 Juli 2025 hingga 12 Desember 2026, akun ini mencatat 6,6 juta tayangan organik dan 42 ribu penyimpanan.",
    notesTitle: "Cara saya membaca statistik",
    designNotes: [
      "Saya melihat seberapa sering orang menyimpan setiap pin.",
      "Angka di sini mencakup seluruh akun, bukan hanya karya yang ditampilkan."
    ],
    galleryLayout: "grid",
    assets: [
      {
        src: "/media/personal/persona-study.webp",
        thumb: "/media/personal/persona-study-sm.webp",
        alt: "Studi grafis kontras tinggi oleh parisGFX",
        caption: "Studi Komposisi Kontras Tinggi",
        kind: "image",
        ratioLabel: "Studi"
      },
      {
        src: "/media/personal/cuman-temen.webp",
        thumb: "/media/personal/cuman-temen-sm.webp",
        alt: "Poster tipografi panel dialog Cuman Temen oleh parisGFX",
        caption: "\"Cuman Temen?\" — Panel percakapan",
        kind: "image",
        ratioLabel: "4:5"
      },
      {
        src: "/media/personal/sakura-wallpaper.webp",
        thumb: "/media/personal/sakura-wallpaper-sm.webp",
        alt: "Wallpaper atmosfer sakura dengan lapisan antarmuka HUD",
        caption: "Warna pastel dan elemen antarmuka",
        kind: "image",
        ratioLabel: "9:16"
      },
      {
        src: "/media/personal/blocky-portrait.webp",
        thumb: "/media/personal/blocky-portrait-sm.webp",
        alt: "Studi pencahayaan dan komposit vertikal oleh parisGFX",
        caption: "Studi Pencahayaan & Komposit",
        kind: "image",
        ratioLabel: "9:16"
      },
      {
        src: "/media/personal/sky-landscape.webp",
        thumb: "/media/personal/sky-landscape-sm.webp",
        alt: "Studi lanskap atmosfer langit rasio layar lebar",
        caption: "Studi Atmosfer Lanskap 16:9",
        kind: "image",
        ratioLabel: "16:9"
      },
      {
        src: "/media/pinterest/stat-overview.webp",
        thumb: "/media/pinterest/stat-overview-sm.webp",
        alt: "Tangkapan layar analitik Pinterest @parisGFX 6,6 juta tayangan",
        caption: "Bukti Analitik — 6,6 Juta Tayangan Organik",
        kind: "image",
        ratioLabel: "Analitik"
      }
    ],
    metrics: [
      { value: "6,6 Jt", label: "Total Tayangan Organik" },
      { value: "2,6 Jt", label: "Total Audiens Terjangkau" },
      { value: "42 Rb", label: "Penyimpanan" }
    ],
    ctas: [
      {
        label: "Kunjungi Pinterest @parisGFX",
        href: "https://www.pinterest.com/parisGFX/",
        external: true
      }
    ]
  }
];
