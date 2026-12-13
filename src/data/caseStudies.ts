import type { CaseStudy } from "../types/portfolio";
import { DECK_SLIDES_DATA } from "./deckSlides";

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    id: "case-mabims",
    number: "01",
    group: "MABIMS",
    tabTitle: "MABIMS 2026",
    tabSub: "Komunikasi Forum 4 Negara",
    eyebrow: "STUDI KASUS 01 · MABIMS — KOMUNIKASI FORUM INTERNASIONAL",
    title: "Sistem Key Visual Senior Officials Meeting (SOM) ke-50 MABIMS 2026",
    summary:
      "Merancang identitas visual utama serta sistem penyesuaian format di Figma untuk forum antarnegara MABIMS (Brunei Darussalam, Indonesia, Malaysia, dan Singapura) bersama Kementerian Agama RI serta UIN Syarif Hidayatullah Jakarta.",
    meta: {
      client: "Pusat Informasi & Humas UIN Jakarta · Kemenag RI",
      role: "Desainer Grafis & Pengelola Protokol Visual",
      year: "November 2026",
      deliverables: "Key Visual Utama (2 Eksplorasi) & Sistem Figma"
    },
    challenge:
      "Forum diplomatik lintas negara menuntut presisi protokol komunikasi korporat yang tinggi. Desain harus menyatukan dua identitas instansi besar (Kementerian Agama RI dan UIN Jakarta), kaligrafi Arab \"Khaira Ummah\", judul seminar yang panjang, serta empat bendera negara anggota tanpa membuat tata letak terlihat penuh.",
    approach:
      "Saya menyusun struktur tata letak simetris dan modular di Figma agar setiap elemen mudah disesuaikan ke berbagai ukuran media. Dua arah warna disiapkan — palet biru-hijau-emas yang segar serta varian biru formal — agar pimpinan dan panitia memiliki pilihan yang selaras dengan karakter ruang acara.",
    outcome:
      "Menghasilkan satu bahasa visual yang konsisten mulai dari papan kerja Figma hingga aset publikasi akhir, sepenuhnya mematuhi aturan tata letak logo kementerian, kesetaraan proporsi bendera empat negara, dan bilah kontak resmi universitas.",
    protocolPoints: [
      "Penempatan sejajar logo Kementerian Agama RI dan UIN Syarif Hidayatullah Jakarta pada area aman bagian atas.",
      "Kesetaraan ukuran dan urutan resmi bendera Brunei Darussalam, Indonesia, Malaysia, dan Singapura.",
      "Sistem komponen di Figma mempercepat penyesuaian format tanpa mengurangi ketajaman hierarki tipografi."
    ],
    galleryLayout: "comparison",
    assets: [
      {
        src: "/media/mabims/figma-proses.webp",
        thumb: "/media/mabims/figma-proses-sm.webp",
        alt: "Tangkapan layar ruang kerja Figma sistem multi-format MABIMS 2026",
        caption: "01 · Ruang Kerja Figma — Arsitektur Multi-Format & Eksplorasi MABIMS 2026",
        kind: "image",
        ratioLabel: "Proses Figma"
      },
      {
        src: "/media/mabims/kv-utama.webp",
        thumb: "/media/mabims/kv-utama-sm.webp",
        alt: "Key Visual Utama Seminar Kertas Tema MABIMS 2026 eksplorasi biru-hijau",
        caption: "02 · Key Visual Utama (Eksplorasi Aksen Hijau & Emas)",
        kind: "image",
        ratioLabel: "Poster 4:5"
      },
      {
        src: "/media/mabims/kv-varian-biru.webp",
        thumb: "/media/mabims/kv-varian-biru-sm.webp",
        alt: "Key Visual varian biru formal Seminar Kertas Tema MABIMS 2026",
        caption: "03 · Key Visual Varian Formal (Monokrom Biru Korporat)",
        kind: "image",
        ratioLabel: "Varian 4:5"
      }
    ],
    metrics: [
      { value: "4 Negara", label: "Delegasi Brunei, Indonesia, Malaysia & Singapura" },
      { value: "Figma", label: "Sistem Modular & Penyesuaian Lintas Format" },
      { value: "100%", label: "Patuh Protokol Kemenag RI & UIN Jakarta" }
    ]
  },
  {
    id: "case-personal",
    number: "02",
    group: "Proyek Personal",
    tabTitle: "Proyek Personal",
    tabSub: "@parisGFX · 6,6 Jt Organik",
    eyebrow: "STUDI KASUS 02 · PROYEK PERSONAL — @parisGFX",
    title: "Eksplorasi Desain Personal & Jangkauan Organik 6,6 Juta Tayangan",
    summary:
      "Ruang eksplorasi kreatif pribadi untuk melatih kepekaan komposisi, tipografi ekspresif, pewarnaan, dan pemahaman perilaku audiens digital hingga mencapai 6,6 juta tayangan organik di Pinterest.",
    meta: {
      client: "Proyek Personal · @parisGFX (Pinterest)",
      role: "Desainer Grafis & Pengarah Visual",
      year: "Jul 2025 – Des 2026",
      deliverables: "Studi Komposisi, Poster Tipografi & Seri Wallpaper"
    },
    challenge:
      "Di tengah rutinitas desain kelembagaan yang serba terikat aturan, penting untuk memiliki ruang eksperimen guna mengasah insting visual dan membaca pola daya tarik konten digital. Pada platform visual seperti Pinterest, karya harus langsung memikat perhatian dalam hitungan detik agar disimpan oleh audiens.",
    approach:
      "Saya mengeksplorasi beragam pendekatan visual: kontras tajam hitam-putih-merah, tata letak panel dialog bernuansa editorial (\"Cuman Temen?\"), hingga komposit pencahayaan dan elemen antarmuka tipis pada rasio 9:16 maupun 16:9. Kinerja tiap karya dipantau dari tingkat keterlibatan dan frekuensi simpan.",
    outcome:
      "Selama periode 1 Juli 2025 hingga 12 Desember 2026, kanal @parisGFX mencatat 6,6 juta tayangan organik, 2,6 juta total audiens, 299 ribu keterlibatan, dan 42 ribu frekuensi simpan tanpa dukungan iklan berbayar.",
    protocolPoints: [
      "Menekankan kekuatan siluet, kontras warna, dan fokus utama agar pesan visual langsung terbaca pada pratinjau kecil.",
      "Menjaga konsistensi kualitas pewarnaan serta eksperimen tata letak di berbagai rasio layar.",
      "Wawasan mengenai daya tarik audiens digital dari proyek personal diterapkan kembali pada strategi konten publik."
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
        caption: "\"Cuman Temen?\" — Tipografi Panel Editorial",
        kind: "image",
        ratioLabel: "4:5"
      },
      {
        src: "/media/personal/sakura-wallpaper.webp",
        thumb: "/media/personal/sakura-wallpaper-sm.webp",
        alt: "Wallpaper atmosfer sakura dengan lapisan antarmuka HUD",
        caption: "Pewarnaan Atmosfer & Lapisan HUD",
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
      { value: "42 Rb", label: "Frekuensi Disimpan Audiens" }
    ],
    ctas: [
      {
        label: "Kunjungi Pinterest @parisGFX",
        href: "https://www.pinterest.com/parisGFX/",
        external: true
      }
    ]
  },
  {
    id: "case-rdkfm",
    number: "03",
    group: "RDKFM",
    tabTitle: "RDKFM",
    tabSub: "Tata Kelola Brand & Cetak",
    eyebrow: "STUDI KASUS 03 · RDKFM — DEPARTEMEN KREATIF",
    title: "Pengelolaan Identitas Digital & Materi Cetak 107.9 RDKFM",
    summary:
      "Menjaga keseragaman identitas visual organisasi penyiaran 107.9 RDKFM melalui penyusunan panduan merek (brand guideline), produksi konten vertikal 9:16, hingga desain sertifikat cetak resmi untuk acara tahunan.",
    meta: {
      client: "107.9 RDKFM — UIN Syarif Hidayatullah Jakarta",
      role: "Creative Department (Digital & Cetak)",
      year: "2025 – Sekarang",
      deliverables: "Panduan Merek, Konten 9:16 & Sertifikat Cetak"
    },
    challenge:
      "Sebagai media penyiaran mahasiswa, RDKFM memerlukan komunikasi visual yang segar dan dekat dengan audiens muda di media sosial, namun tetap tertib, formal, dan kredibel ketika menerbitkan dokumen cetak seperti sertifikat lomba maupun apresiasi mitra radio.",
    approach:
      "Pada kanal media sosial, saya menerapkan warna cerah kontras tinggi, olahan foto ekspresif, serta elemen antarmuka klasik agar identitas siaran cepat dikenali. Sebaliknya, pada materi cetak (Sertifikat ROFFAIR 2026 dan SAOS), struktur dibuat lapang, tegas, dan beresolusi tinggi agar nyaman dibaca dan siap naik cetak.",
    outcome:
      "Seluruh kebutuhan publikasi rutin dan agenda besar RDKFM dapat dipenuhi tepat waktu di bawah tenggat acara dengan konsistensi penuh terhadap panduan identitas visual organisasi.",
    protocolPoints: [
      "Penempatan konsisten logo 107.9 RDKFM dan informasi kanal siaran pada seluruh format vertikal 9:16.",
      "Pemisahan karakter yang jelas antara nada komunikatif media sosial dan tata letak resmi sertifikat cetak.",
      "Penyediaan berkas siap cetak beresolusi tinggi dengan ruang aman untuk nomor surat dan pengesahan tanda tangan."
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
      { value: "Konsisten", label: "Berpedoman pada Brand Guideline" }
    ]
  },
  {
    id: "case-daily",
    number: "04",
    group: "Konten Harian",
    tabTitle: "Konten Harian PIH",
    tabSub: "Informasi Publik, Edukasi & Media Partner",
    eyebrow: "STUDI KASUS 04 · KOMUNIKASI PUBLIK HARIAN — PIH UIN JAKARTA",
    title: "Menjaga Keseimbangan Protokol Kelembagaan & Keterlibatan Publik Harian",
    summary:
      "Mengelola arus publikasi harian Pusat Informasi dan Humas UIN Jakarta agar tetap kredibel saat menyampaikan berita dan pernyataan belasungkawa, sekaligus komunikatif dalam konten edukasi dan Media Partner.",
    meta: {
      client: "Pusat Informasi & Humas UIN Jakarta",
      role: "Desainer Konten Harian & Komunikasi Publik",
      year: "2026",
      deliverables: "Kartu Berita, Konten Edukasi, Belasungkawa & Media Partner"
    },
    challenge:
      "Kanal resmi institusi pendidikan tinggi menjangkau pemangku kepentingan yang beragam, mulai dari pimpinan kementerian hingga mahasiswa. Komunikasi publik harian menuntut kecepatan produksi yang tinggi tanpa pernah mengabaikan ketepatan pesan, etika publikasi, dan standar identitas universitas.",
    approach:
      "Saya mengunci identitas lembaga melalui dua jangkar visual wajib (deretan logo instansi di atas dan bilah kontak resmi di bawah), lalu menyesuaikan nada desain di bidang utama: gaya editorial bersih untuk #UINJKTNews, nuansa khidmat untuk publikasi belasungkawa (Pray For NTT), antarmuka pesan untuk edukasi fakultas, serta bingkai kolase terstandar untuk Media Partner.",
    outcome:
      "Mendukung ritme penyebaran informasi universitas yang responsif, rapi, dan mudah dikenali publik, sekaligus menjaga kedekatan komunikasi dengan sivitas akademika.",
    protocolPoints: [
      "Deretan logo instansi dan bilah informasi kontak resmi menjadi jangkar konsistensi pada seluruh kategori harian.",
      "Bingkai standar Media Partner menjaga keselarasan visual saat memuat poster acara eksternal organisasi mahasiswa.",
      "Alur kerja terpadu di Figma dan Adobe Photoshop mempercepat publikasi responsif pada hari yang sama."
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
        caption: "Komunikasi Empati — Pray For NTT",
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
      { value: "9 Aset", label: "Berita, Edukasi, Empati & Media Partner" },
      { value: "Responsif", label: "Alur Produksi Harian Tepat Waktu" },
      { value: "Terstandar", label: "Patuh Panduan Identitas UIN Jakarta" }
    ]
  },
  {
    id: "case-event-wisuda",
    number: "05",
    group: "Wisuda & Acara",
    tabTitle: "Wisuda & Acara",
    tabSub: "Videotron, Hari Guru & Hari Besar",
    eyebrow: "STUDI KASUS 05 · AGENDA SEREMONIAL & HARI BESAR NASIONAL",
    title: "Penyesuaian Lintas Format: Wisuda ke-141, KV Hari Guru 2026 & Agenda Nasional",
    summary:
      "Mengelola identitas visual agenda berskala besar — dari layar Videotron 7×3,5 m dan bingkai liputan langsung 9:16 hingga Key Visual Hari Guru 2026, Sumpah Pemuda, Doa Bersama Nasional, serta capaian AKIP Informatif.",
    meta: {
      client: "Pusat Informasi & Humas UIN Jakarta",
      role: "Desainer Visual Acara & Spesialis Penyesuaian Format",
      year: "Sep – Nov 2026",
      deliverables: "Videotron 7×3,5 m, Liputan 9:16, KV Hari Guru & Hari Besar"
    },
    challenge:
      "Agenda seremonial seperti Wisuda ke-141 dan peringatan Hari Guru membutuhkan keseragaman visual di berbagai dimensi ekstrem: layar panggung auditorium berasio 2:1 (7×3,5 meter), bingkai foto liputan langsung 9:16, publikasi Wisudawan Terbaik 4:5, hingga spanduk situs web.",
    approach:
      "Seluruh komponen visual (tipografi utama, ornamen bingkai, deretan 5 logo resmi, dan bilah kontak bawah) dibangun secara modular di Figma. Pendekatan ini menjaga proporsi, jarak aman teks, dan keterbacaan pada setiap rasio sekaligus mempercepat penyesuaian revisi menjelang pelaksanaan.",
    outcome:
      "Menghadirkan pengalaman visual yang megah dan selaras di ruang fisik maupun kanal digital pada seluruh agenda utama universitas sepanjang semester kedua tahun 2026.",
    protocolPoints: [
      "Integrasi presisi hingga 5 logo kelembagaan (Kemenag, UIN, BLU, Unggul, dan 69 Tahun UIN Jakarta).",
      "Area aman vertikal 9:16 memperhitungkan tata letak antarmuka Instagram Story agar foto dokumentasi tetap bersih.",
      "Pengorganisasian papan kerja Figma per rasio memudahkan koordinasi cepat dengan tim protokol dan peliputan."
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
        caption: "KV Hari Guru — 25 November 2026",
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
    id: "case-deck",
    number: "06",
    group: "Presentation Deck",
    tabTitle: "Presentation Deck",
    tabSub: "AMH 2026 · 11 Slide & Data",
    eyebrow: "STUDI KASUS 06 · PRESENTATION DECK & KOMUNIKASI KORPORAT",
    title: "Deck Presentasi 11 Slide — Anugerah Media Humas 2026 (Tanah Baduy)",
    summary:
      "Penyusunan presentation deck 11 slide untuk kategori Media Audiovisual Anugerah Media Humas 2026 — memaparkan pengabdian KKN Nusantara 2026 UIN Jakarta di Desa Bojong Menteng, Kabupaten Lebak, secara runtut bersama bukti data kinerja YouTube.",
    meta: {
      client: "UIN Syarif Hidayatullah Jakarta · KOMDIGI AMH 2026",
      role: "Perancang Presentation Deck & Struktur Narasi",
      year: "Oktober 2026",
      deliverables: "Deck Presentasi 11 Slide (PDF) & Video Dokumenter (5:13)"
    },
    challenge:
      "Materi penilaian Anugerah Media Humas tingkat nasional harus memadukan kedalaman cerita kemanusiaan di gerbang tanah Baduy dengan bukti kinerja kanal digital yang terukur — disajikan secara ringkas, bersih, dan meyakinkan di hadapan dewan juri.",
    approach:
      "Saya menyusun alur 11 slide layaknya laporan eksekutif visual: sampul mockup perangkat → latar belakang Tridarma & kode QR video → tiga pilar ekoteologi serta falsafah Baduy → dokumentasi seni tradisional warga → data analitik YouTube Studio kanal dan video → kontribusi lapangan → refleksi penutup dan kontak resmi.",
    outcome:
      "Menghasilkan deck presentasi yang utuh dan siap tayang — dapat ditelusuri langsung per slide melalui penampil interaktif di bawah ini maupun diunduh dalam format PDF ringan.",
    protocolPoints: [
      "Keselarasan penempatan identitas KOMDIGI dan UIN Syarif Hidayatullah Jakarta pada slide pembuka dan penutup.",
      "Penyajian tangkapan layar asli YouTube Studio sebagai bukti transparansi 4,2 juta penayangan kanal dan 35,1% trafik eksternal.",
      "Menjaga etika representasi masyarakat lokal dengan sudut pandang hadir untuk belajar, mendengar, dan menyaksikan."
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
      { value: "11 Slide", label: "Deck Presentasi Lengkap AMH 2026" },
      { value: "4,2 Jt", label: "Total Penayangan Kanal (@uinjktofficial)" },
      { value: "66 Rb+", label: "Pelanggan Kanal YouTube Resmi" },
      { value: "35,1%", label: "Trafik Eksternal Video KKN" }
    ],
    ctas: [
      {
        label: "Unduh Deck Lengkap (11 Slide PDF)",
        href: "/media/docs/deck-amh-2026.pdf",
        external: true
      },
      {
        label: "Tonton Video di YouTube",
        href: "https://youtu.be/dWYFZmt0c4M?si=Rg83YtxNrdTommIj",
        external: true
      }
    ]
  }
];
