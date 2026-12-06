// -----------------------------------------------------------------------------
// SEMUA KONTEN WEBSITE ADA DI FILE INI.
// Ganti nama, email, link sosial, pengalaman, tech stack, dan project di sini.
// Setelah edit, jalankan `npm run build` lalu upload folder `dist`.
// -----------------------------------------------------------------------------

export const site = {
  name: 'Heru Setyiawan',
  credential: 'S.Kom',
  fullName: 'Heru Setyiawan, S.Kom',
  initials: 'HS',
  role: 'Fullstack Web Developer',
  company: 'PT. Tri Cipta International',
  startYear: 2015,
  location: 'Indonesia',
  timezone: 'GMT+7 (WIB)',
  email: 'hello@herusetyiawan.dev', // ganti dengan email asli
  availability: 'Fullstack Web Developer • Sejak 2015',
  tagline: 'Mengubah kebutuhan kompleks menjadi produk web yang rapi dan andal.',
  heroIntro:
    'Berpengalaman membangun dan memelihara aplikasi web skala perusahaan sejak tahun 2016 hingga sekarang di PT. Tri Cipta International. Menggabungkan ketangguhan backend dengan antarmuka frontend yang modern, cepat, dan responsif.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/', icon: 'github' }, // ganti username
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' }, // ganti username
    { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' }, // ganti username
  ],
}

export const navLinks = [
  { label: 'Pengalaman', href: '#career' },
  { label: 'Tech Stack', href: '#stack' },
  { label: 'Proyek', href: '#projects' },
  { label: 'Kontak', href: '#contact' },
]

// Trust signal — instansi/organisasi yang menggunakan sistem yang dibangun.
export const trustedBy = [
  {
    name: 'Kementerian Perhubungan RI',
    initials: 'KP',
    sector: 'Perizinan & sertifikasi transportasi',
  },
  {
    name: 'Dinas Perhubungan Jawa Timur',
    initials: 'DP',
    sector: 'Pelayaran & angkutan penyeberangan',
  },
  {
    name: 'Balai Pengujian Perkeretaapian',
    initials: 'BP',
    sector: 'Uji sarana & pembayaran',
  },
  {
    name: 'PT. Tri Cipta International',
    initials: 'TC',
    sector: 'Mitra pengembangan',
  },
]

// Urutan dari yang terbaru. `current: true` menandai pekerjaan yang masih aktif.
export const career = [
  {
    period: '2016 – Sekarang',
    title: 'Fullstack Web Developer',
    company: 'PT. Tri Cipta International',
    current: true,
    description:
      'Merancang arsitektur aplikasi web terutama untuk perizinan instansi pemerintahan, mengembangkan REST API, mengelola basis data, serta membangun antarmuka pengguna yang responsif dan andal untuk mendukung operasional bisnis perusahaan.',
  },
  {
    period: 'Februari 2015 – Februari 2016',
    title: 'Web Developer',
    company: 'CV. Adisatya IT Consultant',
    current: false,
    description:
      'Mengembangkan website perizinan instansi pemerintahan, pemasangan hardware untuk kebutuhan aplikasi, serta melakukan pemeliharaan dan optimalisasi performa aplikasi web sesuai kebutuhan konsultasi TI.',
  },
]

// Bento grid tech stack. `accent` dipetakan ke class Tailwind di Skills.jsx.
export const techStack = {
  core: [
    {
      id: 'laravel',
      name: 'Laravel',
      badge: 'Core Backend',
      icon: 'layers',
      accent: 'red',
      featured: true,
      description:
        'Framework utama untuk arsitektur MVC, RESTful API, autentikasi aman, manajemen antrean, dan Eloquent ORM berskala enterprise.',
      tags: ['MVC Architecture', 'RESTful APIs', 'Eloquent ORM'],
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      badge: 'Middle',
      icon: 'js',
      accent: 'amber',
      description:
        'ES6+, asynchronous Fetch API, manipulasi DOM, dan interaktivitas sisi klien yang responsif.',
    },
    {
      id: 'html-css',
      name: 'HTML5 & CSS3',
      badge: 'UI Core',
      icon: 'markup',
      accent: 'sky',
      description:
        'Markup semantik ramah SEO, tata letak Grid/Flexbox responsif, dan styling modern berbasis Tailwind CSS.',
    },
  ],
  growing: [
    {
      id: 'express',
      name: 'ExpressJS',
      subtitle: 'Node.js Backend',
      badge: 'Early to Mid',
      icon: 'server',
      accent: 'emerald',
      description:
        'Membangun layanan API ringan, middleware routing, dan microservice asynchronous untuk integrasi sistem yang cepat.',
    },
    {
      id: 'react',
      name: 'ReactJS',
      subtitle: 'Component UI',
      badge: 'Early',
      icon: 'atom',
      accent: 'cyan',
      description:
        'Pengembangan antarmuka SPA berbasis komponen modular, hooks dasar, serta pengelolaan state yang terstruktur.',
    },
  ],
}

// Slot project dummy — ganti data, gambar, dan link sesuai project asli.
// `category` = label utama di kartu. `categories` opsional, dipakai untuk filter
// jika satu project memakai lebih dari satu teknologi (mis. ExpressJS + ReactJS).
export const projects = [
  {
    id: 'spionam',
    title: 'SPIONAM (Sistem Perizinan Online Angkutan Darat dan Multimoda)',
    category: 'Laravel',
    year: '2019',
    role: 'Fullstack Developer',
    image: 'spionam.webp',
    description:
      'SPIONAM (Sistem Perizinan Online Angkutan Darat dan Multimoda) adalah aplikasi daring milik Direktorat Jenderal Perhubungan Darat, Kementerian Perhubungan RI, untuk mengurus perizinan angkutan umum serta mengecek legalitas dan uji KIR kendaraan secara online melalui Portal SPIONAM Kementerian Perhubungan.',
    tech: ['Laravel', 'MySQL', 'Javascript', 'Bootstrap', 'JQuery'],
    metrics: [
      'Perizinan angkutan umum daring',
      'Cek legalitas & uji KIR kendaraan',
      'Terintegrasi Portal Kemenhub',
    ],
    links: { live: 'https://spionam.dephub.go.id', source: 'https://spionam.dephub.go.id' }, // isi link asli nanti
  },
  {
    id: 'siprajab',
    title: 'SIPRAJAB (Perizinan Angkutan Jalan)',
    category: 'Laravel',
    year: '2020',
    role: 'Fullstack Developer',
    image: 'siprajab.webp',
    description:
      'SIPRAJAB (Sistem Perizinan Angkutan Jalan) adalah portal resmi SIPRAJAB Kemenhub milik Direktorat Jenderal Perhubungan Darat, Kementerian Perhubungan (Kemenhub), untuk mengajukan perizinan angkutan jalan secara daring dan mengecek keabsahan izin angkutan umum.',
    tech: ['Laravel', 'JavaScript', 'MySQL', 'Bootstrap', 'JQuery'],
    metrics: [
      'Pengajuan izin angkutan jalan daring',
      'Verifikasi keabsahan izin',
      'Layanan lintas daerah',
    ],
    links: { live: 'https://siprajab.dephub.go.id', source: 'https://siprajab.dephub.go.id' },
  },
  {
    id: 'sisaka',
    title: 'SISAKA (Sistem Sertifikasi Sarana Perkeretaapian)',
    category: 'Laravel',
    year: '2021',
    role: 'Fullstack Developer',
    image: 'sisaka.webp',
    description:
      'Pengujian Sarana Perkeretaapian adalah kegiatan yang dilakukan untuk mengetahui kesesuaian antara persyaratan teknis dan kondisi dan fungsi sarana perkeretaapian. Dan adapun output dari Sertifikasi Pengujian Sarana Perkeretaapian adalah Sertifikat Uji Pertama adalah tanda bukti ditetapkannya kelaikan operasi sarana perkeretaapian dan Sertifikat Uji Berkala adalah tanda bukti ditetapkannya kelaikan operasi sarana perkeretaapian setelah memiliki Sertifikat Uji Pertama.',
    tech: ['Laravel', 'HTML', 'JavaScript', 'Bootstrap', 'JQuery'],
    metrics: [
      'Sertifikasi uji pertama & berkala',
      'Penerbitan sertifikat digital',
      'Mendukung kelaikan operasi sarana',
    ],
    links: { live: 'https://sisaka.djka.kemenhub.go.id', source: 'https://sisaka.djka.kemenhub.go.id' },
  },
  {
    id: 'uji-sarana-perkerataapian-blu',
    title: 'Sistem Uji Sarana Perkeretaapian BLU',
    category: 'Laravel',
    year: '2023',
    role: 'Fullstack Developer',
    image: 'ujisarana.webp',
    description:
      'Sistem untuk melakukan pengecekan dan verifikasi persyaratan pengajuan Uji Kelayakan Sarana Perkeretaapian oleh Badan Layanan Umum (BLU).',
    tech: ['Laravel', 'HTML', 'JavaScript', 'Bootstrap', 'JQuery'],
    metrics: [
      'Verifikasi persyaratan uji',
      'Alur layanan BLU terpusat',
      'Pengecekan dokumen digital',
    ],
    links: { live: 'https://ujidjka.kemenhub.go.id/ujisarana/public', source: 'https://ujidjka.kemenhub.go.id/ujisarana/public' },
  },
  {
    id: 'hub-payment-blu',
    title: 'HUB PAYMENT BLU (Payment Gateway)',
    category: 'Laravel',
    year: '2023',
    role: 'Fullstack Developer',
    image: 'hubpayment.webp',
    description:
      'Sistem yang digunakan sebagai pengelola keuangan/pembayaran yang terpusat untuk sistem pengujian sarana perkeretaapian BLU.',
    tech: ['Laravel', 'HTML', 'JavaScript', 'Bootstrap', 'JQuery'],
    metrics: [
      'Pembayaran terpusat',
      'Rekonsiliasi transaksi',
      'Integrasi dengan sistem uji',
    ],
    links: { live: 'https://ujidjka.kemenhub.go.id/paymentbalaiuji/public', source: 'https://ujidjka.kemenhub.go.id/paymentbalaiuji/public' },
  },
  {
    id: 'sipantas',
    title: 'SIPANTAS (Sistem perizinan penomoran sarana perkeretaapian)',
    category: 'Laravel',
    year: '2023',
    role: 'Fullstack Developer',
    image: 'sipantas.webp',
    description:
      'Sistem perizinan untuk melakukan pengajuan penomoran terhadap sarana perkeretaapian.',
    tech: ['Laravel', 'HTML', 'JavaScript', 'Bootstrap', 'JQuery'],
    metrics: [
      'Pengajuan penomoran sarana',
      'Verifikasi data sarana',
      'Proses perizinan daring',
    ],
    links: { live: 'https://sarana.djka.kemenhub.go.id/sipantas/public', source: 'https://sarana.djka.kemenhub.go.id/sipantas/public' },
  },
  {
    id: 'non-core',
    title: 'SEWA ASET NON CORE (Sistem Sewa Aset Balai Pengujian Perkeretaapian)',
    category: 'Laravel',
    year: '2026',
    role: 'Fullstack Developer',
    image: 'noncore.webp',
    description:
      'Sistem perizinan untuk melakukan pengajuan sewa aset sarana yang ada di Balai Pengujian Perkeretaapian.',
    tech: ['Laravel', 'HTML', 'JavaScript', 'Bootstrap', 'JQuery'],
    metrics: [
      'Pengajuan sewa aset',
      'Katalog aset Balai Pengujian',
      'Alur persetujuan terstruktur',
    ],
    links: { live: 'https://ujidjka.kemenhub.go.id/noncore/public', source: 'https://ujidjka.kemenhub.go.id/noncore/public' },
  },
  {
    id: 'siapol',
    title: 'SIAPOL (Perizinan dan Pelaporan Bidang Pelayaran)',
    category: 'Laravel',
    year: '2025',
    role: 'Fullstack Developer',
    image: 'siapol.webp',
    description:
      'SIAPOL adalah layanan perizinan dan pelaporan usaha bidang pelayaran milik Dinas Perhubungan Provinsi Jawa Timur',
    tech: ['Laravel', 'HTML', 'JavaScript', 'Bootstrap', 'JQuery'],
    metrics: [
      'Perizinan usaha pelayaran',
      'Pelaporan berkala daring',
      'Layanan Dishub Jawa Timur',
    ],
    links: { live: 'https://siapol.dishub.jatimprov.go.id', source: 'https://siapol.dishub.jatimprov.go.id' },
  },
  {
    id: 'pms',
    title: 'PMS (Sistem Informasi Ruang Kapal)',
    category: 'Laravel + ReactJS',
    categories: ['Laravel', 'ReactJS'],
    year: '2026',
    role: 'Fullstack Developer',
    image: 'pms.webp',
    description:
      'PMS adalah sistem informasi yang menampilkan ketersediaan ruang kapal pada setiap angkutan penyeberangan (kapal) yang terdaftar pada wilayah Dinas Perhubungan Provinsi Jawa Timur.',
    tech: ['Laravel', 'InertiaJS', 'ReactJS', 'HTML', 'TypeScript', 'TailwindCSS'],
    metrics: [
      'Informasi ketersediaan ruang kapal',
      'Data angkutan penyeberangan',
      'Pemantauan ruang kapal',
    ],
    links: { live: 'https://pms.tricipta.com', source: 'https://pms.tricipta.com' },
  },
  {
    id: 'cbtv2',
    title: 'CBT v.2 (Computer Based Test)',
    category: 'ExpressJS + ReactJS',
    categories: ['ExpressJS', 'ReactJS'],
    year: '2026',
    role: 'Fullstack Developer',
    image: 'cbt-v2.webp',
    description:
      'CBT v.2 (Computer Based Test) adalah sistem ujian berbasis komputer untuk membuat, menjadwalkan, dan menilai ujian secara otomatis, lengkap dengan manajemen bank soal dan hasil ujian.',
    tech: ['ExpressJS', 'ReactJS', 'HTML', 'TypeScript', 'TailwindCSS'],
    metrics: [
      'Ujian berbasis komputer',
      'Manajemen bank soal',
      'Penilaian otomatis',
    ],
    links: { live: 'https://cbtv2.tricipta.com', source: 'https://cbtv2.tricipta.com' },
  },
]

export const projectFilters = ['All', 'Laravel', 'ReactJS', 'ExpressJS']
