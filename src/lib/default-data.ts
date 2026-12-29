import type {
  BankAccount,
  ContactMessage,
  DonationRecord,
  GalleryItem,
  ProgramItem,
  SiteSettings,
} from "@/types/database";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  foundation_name: "Yayasan Bina Madura Mandiri",
  short_name: "YABIMA",
  tagline: "Membangun Madura yang Berdaya, Mandiri, dan Bermartabat",
  hero_badge: "YAYASAN RESMI · MADURA, JAWA TIMUR",
  hero_title: "Membangun Madura yang Berdaya, Mandiri, dan Bermartabat.",
  hero_description:
    "Yayasan Bina Madura Mandiri hadir untuk memberdayakan masyarakat Madura melalui pendidikan, pemberdayaan ekonomi, pengembangan sosial budaya, dan kesehatan masyarakat yang berkelanjutan.",
  focus_title:
    "Fokus Pengabdian Saat Ini: Beasiswa Pendidikan, Pemberdayaan UMKM, Santunan Lansia (LKS-LU) & Layanan Kesehatan Desa",
  focus_description:
    "Meliputi beasiswa pelajar SD–Perguruan Tinggi & pembinaan PAUD/MDTA, pelatihan kewirausahaan UMKM serta koperasi nelayan & petani, penyaluran sembako lansia dhuafa, dan posyandu serta penyuluhan gizi di Madura.",
  about_title: "Berdiri untuk Mengabdi kepada Masyarakat Madura",
  about_p1:
    "Yayasan Bina Madura Mandiri didirikan dengan semangat pengabdian tulus kepada masyarakat Pulau Madura. Kami percaya bahwa setiap individu berhak mendapatkan akses pendidikan, ekonomi yang layak, dan kehidupan sosial yang bermartabat.",
  about_p2:
    "Dengan pendekatan berbasis komunitas yang berakar kuat pada nilai-nilai budaya dan keislaman lokal, kami membangun program yang relevan, berkelanjutan, dan berdampak nyata bagi ribuan keluarga di seluruh Madura.",
  vision:
    "Mewujudkan masyarakat Madura yang berdaya, mandiri, dan bermartabat dalam bingkai nilai Islam dan budaya lokal.",
  mission:
    "Menyelenggarakan program pendidikan, pemberdayaan ekonomi, dan pengembangan sosial yang berkelanjutan dan inklusif.",
  leader_name: "Pengurus Yayasan Bina Madura Mandiri (Dapat diperbarui di Portal Pengurus)",
  akta_pendirian:
    "Akta Notaris Pendirian Yayasan Bina Madura Mandiri (Sesuaikan Nomor & Tanggal di Portal Pengurus)",
  sk_kemenkumham: "AHU-XXXXX.AH.01.04.Tahun 2018 (Sesuaikan di Portal Pengurus)",
  accreditation_info:
    "LKS-LU Bina Madura Mandiri Terakreditasi · Piagam Penghargaan Juara 1 Lomba LKS Prestasi Kab. Sampang (2022) · PAUD & MDTA",
  address: "Jl. Raya Caggunong, Sampang, Madura, Jawa Timur 69273",
  whatsapp_number: "62818513537",
  whatsapp_display: "+62 8185-1353-7",
  email: "tajulmafachir008@gmail.com",
  secondary_email: "info@binamaduramandiri.org",
  operational_hours: "Senin – Jumat, 08.00 – 16.00 WIB",
  instagram_url: "#",
  facebook_url: "#",
  youtube_url: "#",
  stat_beneficiaries: "1.200+",
  stat_programs: "15+",
  stat_years: "8+",
};

export const DEFAULT_BANK_ACCOUNTS: BankAccount[] = [
  {
    id: "bank-jatim-1",
    bank_name: "BANK JATIM",
    bank_label: "Bank Daerah Jawa Timur",
    account_number: "0000-0000-00",
    account_holder: "Yayasan Bina Madura Mandiri",
    is_active: true,
    sort_order: 1,
  },
  {
    id: "bank-bri-2",
    bank_name: "BANK BRI",
    bank_label: "Bank Transfer Nasional",
    account_number: "0000-01-000000-53-0",
    account_holder: "Yayasan Bina Madura Mandiri",
    is_active: true,
    sort_order: 2,
  },
];

export const DEFAULT_PROGRAMS: ProgramItem[] = [
  {
    id: "prog-pendidikan",
    slug: "pendidikan",
    category_badge: "Pendidikan",
    title: "Beasiswa & Pendidikan",
    subtitle: "Akses Pendidikan Berkualitas & Pembinaan PAUD–MDTA",
    description:
      "Menyediakan beasiswa bagi pelajar berprestasi dari keluarga kurang mampu, serta mendirikan taman baca dan pusat belajar di desa-desa terpencil di Madura.",
    highlights: [
      "Beasiswa SD – Perguruan Tinggi",
      "Taman Baca Masyarakat",
      "Pelatihan Guru Pesantren & Pembinaan PAUD–MDTA",
    ],
    location_note: "Wilayah Sampang, Bangkalan, Pamekasan & Sumenep",
    is_featured: false,
    is_active: true,
    sort_order: 1,
  },
  {
    id: "prog-ekonomi",
    slug: "ekonomi",
    category_badge: "Ekonomi · Unggulan",
    title: "Pemberdayaan Ekonomi",
    subtitle: "Penguatan UMKM Lokal, Nelayan & Petani Madura",
    description:
      "Mendampingi UMKM lokal, nelayan, dan petani Madura dengan pelatihan kewirausahaan, akses permodalan, dan pengembangan pasar untuk meningkatkan kesejahteraan.",
    highlights: [
      "Pelatihan Kewirausahaan UMKM",
      "Koperasi Nelayan & Petani",
      "Pendampingan Usaha Mikro & Akses Permodalan",
    ],
    location_note: "Pendopo Kecamatan & Sekretariat Pemberdayaan Sampang",
    is_featured: true,
    is_active: true,
    sort_order: 2,
  },
  {
    id: "prog-sosial",
    slug: "sosial",
    category_badge: "Sosial Budaya",
    title: "Sosial & Budaya",
    subtitle: "Ketahanan Sosial Komunitas & Santunan LKS-LU",
    description:
      "Melestarikan seni budaya Madura, memberdayakan perempuan dan pemuda, serta memperkuat ketahanan sosial komunitas melalui kegiatan gotong royong, keagamaan, dan santunan lanjut usia (LKS-LU).",
    highlights: [
      "Pelestarian Seni Budaya Madura",
      "Pemberdayaan Perempuan & Pemuda",
      "Kegiatan Gotong Royong & Bantuan Sembako Lansia (LKS-LU)",
    ],
    location_note: "Sekretariat LKS-LU Bina Madura Mandiri, Sampang",
    is_featured: false,
    is_active: true,
    sort_order: 3,
  },
  {
    id: "prog-kesehatan",
    slug: "kesehatan",
    category_badge: "Kesehatan",
    title: "Kesehatan Masyarakat",
    subtitle: "Posyandu, Layanan Gratis & Home-Care Lansia",
    description:
      "Meningkatkan derajat kesehatan warga Madura melalui posyandu, layanan kesehatan gratis, penyuluhan gizi, dan pemberdayaan kader kesehatan di tingkat desa.",
    highlights: [
      "Posyandu & Klinik Gratis",
      "Penyuluhan Gizi & Sanitasi",
      "Pelatihan Kader Kesehatan & Pendampingan Lansia",
    ],
    location_note: "Desa-desa Binaan di Wilayah Madura",
    is_featured: false,
    is_active: true,
    sort_order: 4,
  },
];

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Penyaluran Bantuan Sembako Kemensos RI & LKS-LU YABIMA",
    category: "sosial",
    category_label: "Sosial & Budaya",
    description:
      "Penyerahan paket bantuan sosial sembako bagi warga lanjut usia melalui Lembaga Kesejahteraan Sosial Lanjut Usia (LKS-LU) Yayasan Bina Madura Mandiri.",
    image_url: "/images/dokumentasi/bansos-6.jpg",
    badge_text: "LKS-LU Kemensos RI",
    is_featured: false,
    sort_order: 1,
  },
  {
    id: "gal-2",
    title: "Visitasi Akreditasi BAN PAUD-PDM Provinsi Jawa Timur",
    category: "pendidikan",
    category_label: "Pendidikan",
    description:
      "Pendampingan mutu pendidikan anak usia dini bersama Tim Asesor BAN PAUD-PDM Provinsi Jawa Timur Tahun Pelajaran 2024–2025.",
    image_url: "/images/dokumentasi/pendidikan-1.jpg",
    badge_text: "Akreditasi PAUD-PDM",
    is_featured: true,
    sort_order: 2,
  },
  {
    id: "gal-3",
    title: "Sosialisasi & Musyawarah Pemberdayaan Ekonomi Warga",
    category: "ekonomi",
    category_label: "Ekonomi",
    description:
      "Pertemuan pendampingan usaha mikro dan penguatan ekonomi keluarga bersama pengurus yayasan dan aparat setempat di pendopo kecamatan.",
    image_url: "/images/dokumentasi/ekonomi-usaha-1.jpg",
    badge_text: "Pemberdayaan Ekonomi",
    is_featured: true,
    sort_order: 3,
  },
  {
    id: "gal-4",
    title: "Kunjungan Layanan Kesehatan & Pendampingan Lansia Desa",
    category: "kesehatan",
    category_label: "Kesehatan",
    description:
      "Pemeriksaan kondisi kesehatan dan pendampingan home-care warga lanjut usia di desa bersama kader sosial dan tim ATENSI.",
    image_url: "/images/dokumentasi/kesehatan-1.jpg",
    badge_text: "Layanan Kesehatan",
    is_featured: true,
    sort_order: 4,
  },
  {
    id: "gal-5",
    title: "Penyaluran Paket Kebutuhan Pokok Lansia Dhuafa",
    category: "sosial",
    category_label: "Sosial & Budaya",
    description:
      "Kunjungan rumah dan penyerahan paket sembako lengkap (beras, minyak goreng, sarden, madu, dan kebutuhan harian) bagi warga lansia.",
    image_url: "/images/dokumentasi/bansos-1.jpg",
    badge_text: "Bansos Lansia",
    is_featured: true,
    sort_order: 5,
  },
  {
    id: "gal-6",
    title: "Penyerahan Paket Pangan & Sembako di Sekretariat YABIMA",
    category: "sosial",
    category_label: "Sosial & Budaya",
    description:
      "Penyaluran beras dan paket kebutuhan pokok lengkap kepada warga penerima manfaat di ruang sekretariat LKS-LU Bina Madura Mandiri.",
    image_url: "/images/dokumentasi/bansos-2.jpg",
    badge_text: "Sekretariat YABIMA",
    is_featured: false,
    sort_order: 6,
  },
  {
    id: "gal-7",
    title: "Penyaluran Sembako & Pendampingan Warga Lanjut Usia",
    category: "sosial",
    category_label: "Sosial & Budaya",
    description:
      "Penyerahan bantuan pangan bergizi dan perlengkapan kebersihan harian bagi lansia binaan di kantor Yayasan Bina Madura Mandiri.",
    image_url: "/images/dokumentasi/bansos-3.jpg",
    badge_text: "LKS-LU Terakreditasi",
    is_featured: false,
    sort_order: 7,
  },
  {
    id: "gal-8",
    title: "Serah Terima Bantuan Sosial Bersama Pengurus Yayasan",
    category: "sosial",
    category_label: "Sosial & Budaya",
    description:
      "Pendampingan langsung pengurus Yayasan Bina Madura Mandiri saat menyerahkan paket sembako kepada ibu penerima manfaat.",
    image_url: "/images/dokumentasi/bansos-4.jpg",
    badge_text: "Bansos Sembako",
    is_featured: false,
    sort_order: 8,
  },
  {
    id: "gal-9",
    title: "Asesmen Lapangan & Silaturahmi Keluarga Penerima Manfaat",
    category: "sosial",
    category_label: "Sosial & Budaya",
    description:
      "Tim relawan YABIMA (Peduli dan Melayani) mengunjungi kediaman warga untuk asesmen kebutuhan sosial dan kesehatan.",
    image_url: "/images/dokumentasi/bansos-5.jpg",
    badge_text: "Relawan YABIMA",
    is_featured: false,
    sort_order: 9,
  },
  {
    id: "gal-10",
    title: "Pendampingan Sosial & Kunjungan Rumah Lansia Binaan",
    category: "sosial",
    category_label: "Sosial & Budaya",
    description:
      "Kunjungan silaturahmi pengurus yayasan dan pendamping sosial ke rumah pasangan lansia untuk menyalurkan bantuan langsung.",
    image_url: "/images/dokumentasi/bansos-7.jpg",
    badge_text: "Home Visit Lansia",
    is_featured: false,
    sort_order: 10,
  },
  {
    id: "gal-11",
    title: "Asesmen Kebutuhan Dasar Warga Lanjut Usia",
    category: "sosial",
    category_label: "Sosial & Budaya",
    description:
      "Dialog langsung tim lapangan LKS-LU Bina Madura Mandiri dengan keluarga penerima manfaat terkait kebutuhan pangan dan perawatan.",
    image_url: "/images/dokumentasi/bansos-8.jpg",
    badge_text: "Asesmen Sosial",
    is_featured: false,
    sort_order: 11,
  },
  {
    id: "gal-12",
    title: "Penyaluran Akses Permodalan & Buku Tabungan Usaha",
    category: "ekonomi",
    category_label: "Ekonomi",
    description:
      "Penyerahan buku rekening tabungan bantuan permodalan dan pemberdayaan ekonomi produktif bersama mitra perbankan.",
    image_url: "/images/dokumentasi/ekonomi-usaha-2.jpg",
    badge_text: "Akses Permodalan",
    is_featured: false,
    sort_order: 12,
  },
  {
    id: "gal-13",
    title: "Kunjungan Kesehatan & Dukungan Kesejahteraan Lansia",
    category: "kesehatan",
    category_label: "Kesehatan",
    description:
      "Pendampingan kesehatan dan pemberian dukungan kebutuhan dasar bagi warga lanjut usia di pemukiman pedesaan Madura.",
    image_url: "/images/dokumentasi/kesehatan-2.jpg",
    badge_text: "Home-Care Lansia",
    is_featured: false,
    sort_order: 13,
  },
  {
    id: "gal-14",
    title: "Haflah Akhirussanah & Maulid Nabi PAUD–MDTA YABIMA",
    category: "pendidikan",
    category_label: "Pendidikan",
    description:
      "Pemberian apresiasi bagi santri berprestasi dalam peringatan Maulid Nabi Muhammad SAW dan Haflah Akhirussanah PAUD–MDTA Bina Madura Mandiri.",
    image_url: "/images/dokumentasi/pendidikan-2.jpg",
    badge_text: "PAUD & MDTA",
    is_featured: false,
    sort_order: 14,
  },
  {
    id: "gal-15",
    title: "Praktik Ibadah & Fardhu Kifayah Santri Putra",
    category: "pendidikan",
    category_label: "Pendidikan",
    description:
      "Pembinaan keterampilan praktik keagamaan dan perawatan jenazah bagi santri putra di lingkungan madrasah binaan yayasan.",
    image_url: "/images/dokumentasi/pendidikan-3.jpg",
    badge_text: "Pendidikan Santri",
    is_featured: false,
    sort_order: 15,
  },
  {
    id: "gal-16",
    title: "Praktik Fardhu Kifayah & Keterampilan Ibadah Santri Putri",
    category: "pendidikan",
    category_label: "Pendidikan",
    description:
      "Kegiatan praktik pembelajaran fikih ibadah dan fardhu kifayah bagi santri putri bersama ustadz pembimbing.",
    image_url: "/images/dokumentasi/pendidikan-4.jpg",
    badge_text: "Pendidikan Santri",
    is_featured: false,
    sort_order: 16,
  },
  {
    id: "gal-17",
    title: "Pelatihan Praktik Keagamaan Berkelompok Santri Putri",
    category: "pendidikan",
    category_label: "Pendidikan",
    description:
      "Pembinaan karakter keislaman dan kerja sama tim santri putri dalam praktik ibadah harian di kelas madrasah.",
    image_url: "/images/dokumentasi/pendidikan-5.jpg",
    badge_text: "Madrasah Binaan",
    is_featured: false,
    sort_order: 17,
  },
];

export const DEFAULT_DONATIONS: DonationRecord[] = [];
export const DEFAULT_MESSAGES: ContactMessage[] = [];
