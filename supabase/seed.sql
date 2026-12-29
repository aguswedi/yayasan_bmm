-- ============================================================================
-- Seed Data Awal — Yayasan Bina Madura Mandiri (YABIMA)
-- Konten diselaraskan 100% dari https://yayasan-bmm.vercel.app/ & folder fotoyayasan
-- ============================================================================

INSERT INTO public.site_settings (
  id,
  foundation_name,
  short_name,
  tagline,
  hero_badge,
  hero_title,
  hero_description,
  focus_title,
  focus_description,
  about_title,
  about_p1,
  about_p2,
  vision,
  mission,
  leader_name,
  akta_pendirian,
  sk_kemenkumham,
  accreditation_info,
  address,
  whatsapp_number,
  whatsapp_display,
  email,
  secondary_email,
  operational_hours,
  instagram_url,
  facebook_url,
  youtube_url,
  stat_beneficiaries,
  stat_programs,
  stat_years
)
VALUES (
  1,
  'Yayasan Bina Madura Mandiri',
  'YABIMA',
  'Membangun Madura yang Berdaya, Mandiri, dan Bermartabat',
  'YAYASAN RESMI · MADURA, JAWA TIMUR',
  'Membangun Madura yang Berdaya, Mandiri, dan Bermartabat.',
  'Yayasan Bina Madura Mandiri hadir untuk memberdayakan masyarakat Madura melalui pendidikan, pemberdayaan ekonomi, pengembangan sosial budaya, dan kesehatan masyarakat yang berkelanjutan.',
  'Fokus Pengabdian Saat Ini: Beasiswa Pendidikan, Pemberdayaan UMKM, Santunan Lansia (LKS-LU) & Layanan Kesehatan Desa',
  'Meliputi beasiswa pelajar SD–Perguruan Tinggi & pembinaan PAUD/MDTA, pelatihan kewirausahaan UMKM serta koperasi nelayan & petani, penyaluran sembako lansia dhuafa, dan posyandu serta penyuluhan gizi di Madura.',
  'Berdiri untuk Mengabdi kepada Masyarakat Madura',
  'Yayasan Bina Madura Mandiri didirikan dengan semangat pengabdian tulus kepada masyarakat Pulau Madura. Kami percaya bahwa setiap individu berhak mendapatkan akses pendidikan, ekonomi yang layak, dan kehidupan sosial yang bermartabat.',
  'Dengan pendekatan berbasis komunitas yang berakar kuat pada nilai-nilai budaya dan keislaman lokal, kami membangun program yang relevan, berkelanjutan, dan berdampak nyata bagi ribuan keluarga di seluruh Madura.',
  'Mewujudkan masyarakat Madura yang berdaya, mandiri, dan bermartabat dalam bingkai nilai Islam dan budaya lokal.',
  'Menyelenggarakan program pendidikan, pemberdayaan ekonomi, dan pengembangan sosial yang berkelanjutan dan inklusif.',
  'Pengurus Yayasan Bina Madura Mandiri (Dapat diperbarui di Portal Pengurus)',
  'Akta Notaris Pendirian Yayasan Bina Madura Mandiri (Sesuaikan Nomor & Tanggal di Portal Pengurus)',
  'AHU-XXXXX.AH.01.04.Tahun 2018 (Sesuaikan di Portal Pengurus)',
  'LKS-LU Bina Madura Mandiri Terakreditasi · Piagam Penghargaan Juara 1 Lomba LKS Prestasi Kab. Sampang (2022) · PAUD & MDTA',
  'Jl. Raya Caggunong, Sampang, Madura, Jawa Timur 69273',
  '62818513537',
  '+62 8185-1353-7',
  'tajulmafachir008@gmail.com',
  'info@binamaduramandiri.org',
  'Senin – Jumat, 08.00 – 16.00 WIB',
  '#',
  '#',
  '#',
  '1.200+',
  '15+',
  '8+'
)
ON CONFLICT (id) DO NOTHING;

-- Rekening Donasi Resmi (Placeholder rapi, dapat diubah kapan saja via Portal Pengurus /admin)
INSERT INTO public.bank_accounts (bank_name, bank_label, account_number, account_holder, is_active, sort_order)
SELECT 'BANK JATIM', 'Bank Daerah Jawa Timur', '0000-0000-00', 'Yayasan Bina Madura Mandiri', TRUE, 1
WHERE NOT EXISTS (SELECT 1 FROM public.bank_accounts WHERE bank_name = 'BANK JATIM');

INSERT INTO public.bank_accounts (bank_name, bank_label, account_number, account_holder, is_active, sort_order)
SELECT 'BANK BRI', 'Bank Transfer Nasional', '0000-01-000000-53-0', 'Yayasan Bina Madura Mandiri', TRUE, 2
WHERE NOT EXISTS (SELECT 1 FROM public.bank_accounts WHERE bank_name = 'BANK BRI');

-- Empat Pilar Program Utama Yayasan Bina Madura Mandiri
INSERT INTO public.programs (slug, category_badge, title, subtitle, description, highlights, location_note, is_featured, is_active, sort_order)
VALUES
  (
    'pendidikan',
    'Pendidikan',
    'Beasiswa & Pendidikan',
    'Akses Pendidikan Berkualitas & Pembinaan PAUD–MDTA',
    'Menyediakan beasiswa bagi pelajar berprestasi dari keluarga kurang mampu, serta mendirikan taman baca dan pusat belajar di desa-desa terpencil di Madura.',
    ARRAY['Beasiswa SD – Perguruan Tinggi', 'Taman Baca Masyarakat', 'Pelatihan Guru Pesantren & Pembinaan PAUD–MDTA'],
    'Wilayah Sampang, Bangkalan, Pamekasan & Sumenep',
    FALSE,
    TRUE,
    1
  ),
  (
    'ekonomi',
    'Ekonomi · Unggulan',
    'Pemberdayaan Ekonomi',
    'Penguatan UMKM Lokal, Nelayan & Petani Madura',
    'Mendampingi UMKM lokal, nelayan, dan petani Madura dengan pelatihan kewirausahaan, akses permodalan, dan pengembangan pasar untuk meningkatkan kesejahteraan.',
    ARRAY['Pelatihan Kewirausahaan UMKM', 'Koperasi Nelayan & Petani', 'Pendampingan Usaha Mikro & Akses Permodalan'],
    'Pendopo Kecamatan & Sekretariat Pemberdayaan Sampang',
    TRUE,
    TRUE,
    2
  ),
  (
    'sosial',
    'Sosial Budaya',
    'Sosial & Budaya',
    'Ketahanan Sosial Komunitas & Santunan LKS-LU',
    'Melestarikan seni budaya Madura, memberdayakan perempuan dan pemuda, serta memperkuat ketahanan sosial komunitas melalui kegiatan gotong royong, keagamaan, dan santunan lanjut usia (LKS-LU).',
    ARRAY['Pelestarian Seni Budaya Madura', 'Pemberdayaan Perempuan & Pemuda', 'Kegiatan Gotong Royong & Bantuan Sembako Lansia (LKS-LU)'],
    'Sekretariat LKS-LU Bina Madura Mandiri, Sampang',
    FALSE,
    TRUE,
    3
  ),
  (
    'kesehatan',
    'Kesehatan',
    'Kesehatan Masyarakat',
    'Posyandu, Layanan Gratis & Home-Care Lansia',
    'Meningkatkan derajat kesehatan warga Madura melalui posyandu, layanan kesehatan gratis, penyuluhan gizi, dan pemberdayaan kader kesehatan di tingkat desa.',
    ARRAY['Posyandu & Klinik Gratis', 'Penyuluhan Gizi & Sanitasi', 'Pelatihan Kader Kesehatan & Pendampingan Lansia'],
    'Desa-desa Binaan di Wilayah Madura',
    FALSE,
    TRUE,
    4
  )
ON CONFLICT (slug) DO NOTHING;

-- 17 Dokumentasi Foto Asli dari folder fotoyayasan/
INSERT INTO public.gallery_items (title, category, category_label, description, image_url, badge_text, is_featured, sort_order)
SELECT v.title, v.category, v.category_label, v.description, v.image_url, v.badge_text, v.is_featured, v.sort_order
FROM (VALUES
  ('Penyaluran Bantuan Sembako Kemensos RI & LKS-LU YABIMA', 'sosial', 'Sosial & Budaya', 'Penyerahan paket bantuan sosial sembako bagi warga lanjut usia melalui Lembaga Kesejahteraan Sosial Lanjut Usia (LKS-LU) Yayasan Bina Madura Mandiri.', '/images/dokumentasi/bansos-6.jpg', 'LKS-LU Kemensos RI', FALSE, 1),
  ('Visitasi Akreditasi BAN PAUD-PDM Provinsi Jawa Timur', 'pendidikan', 'Pendidikan', 'Pendampingan mutu pendidikan anak usia dini bersama Tim Asesor BAN PAUD-PDM Provinsi Jawa Timur Tahun Pelajaran 2024–2025.', '/images/dokumentasi/pendidikan-1.jpg', 'Akreditasi PAUD-PDM', TRUE, 2),
  ('Sosialisasi & Musyawarah Pemberdayaan Ekonomi Warga', 'ekonomi', 'Ekonomi', 'Pertemuan pendampingan usaha mikro dan penguatan ekonomi keluarga bersama pengurus yayasan dan aparat setempat di pendopo kecamatan.', '/images/dokumentasi/ekonomi-usaha-1.jpg', 'Pemberdayaan Ekonomi', TRUE, 3),
  ('Kunjungan Layanan Kesehatan & Pendampingan Lansia Desa', 'kesehatan', 'Kesehatan', 'Pemeriksaan kondisi kesehatan dan pendampingan home-care warga lanjut usia di desa bersama kader sosial dan tim ATENSI.', '/images/dokumentasi/kesehatan-1.jpg', 'Layanan Kesehatan', TRUE, 4),
  ('Penyaluran Paket Kebutuhan Pokok Lansia Dhuafa', 'sosial', 'Sosial & Budaya', 'Kunjungan rumah dan penyerahan paket sembako lengkap (beras, minyak goreng, sarden, madu, dan kebutuhan harian) bagi warga lansia.', '/images/dokumentasi/bansos-1.jpg', 'Bansos Lansia', TRUE, 5),
  ('Penyerahan Paket Pangan & Sembako di Sekretariat YABIMA', 'sosial', 'Sosial & Budaya', 'Penyaluran beras dan paket kebutuhan pokok lengkap kepada warga penerima manfaat di ruang sekretariat LKS-LU Bina Madura Mandiri.', '/images/dokumentasi/bansos-2.jpg', 'Sekretariat YABIMA', FALSE, 6),
  ('Penyaluran Sembako & Pendampingan Warga Lanjut Usia', 'sosial', 'Sosial & Budaya', 'Penyerahan bantuan pangan bergizi dan perlengkapan kebersihan harian bagi lansia binaan di kantor Yayasan Bina Madura Mandiri.', '/images/dokumentasi/bansos-3.jpg', 'LKS-LU Terakreditasi', FALSE, 7),
  ('Serah Terima Bantuan Sosial Bersama Pengurus Yayasan', 'sosial', 'Sosial & Budaya', 'Pendampingan langsung pengurus Yayasan Bina Madura Mandiri saat menyerahkan paket sembako kepada ibu penerima manfaat.', '/images/dokumentasi/bansos-4.jpg', 'Bansos Sembako', FALSE, 8),
  ('Asesmen Lapangan & Silaturahmi Keluarga Penerima Manfaat', 'sosial', 'Sosial & Budaya', 'Tim relawan YABIMA (Peduli dan Melayani) mengunjungi kediaman warga untuk asesmen kebutuhan sosial dan kesehatan.', '/images/dokumentasi/bansos-5.jpg', 'Relawan YABIMA', FALSE, 9),
  ('Pendampingan Sosial & Kunjungan Rumah Lansia Binaan', 'sosial', 'Sosial & Budaya', 'Kunjungan silaturahmi pengurus yayasan dan pendamping sosial ke rumah pasangan lansia untuk menyalurkan bantuan langsung.', '/images/dokumentasi/bansos-7.jpg', 'Home Visit Lansia', FALSE, 10),
  ('Asesmen Kebutuhan Dasar Warga Lanjut Usia', 'sosial', 'Sosial & Budaya', 'Dialog langsung tim lapangan LKS-LU Bina Madura Mandiri dengan keluarga penerima manfaat terkait kebutuhan pangan dan perawatan.', '/images/dokumentasi/bansos-8.jpg', 'Asesmen Sosial', FALSE, 11),
  ('Penyaluran Akses Permodalan & Buku Tabungan Usaha', 'ekonomi', 'Ekonomi', 'Penyerahan buku rekening tabungan bantuan permodalan dan pemberdayaan ekonomi produktif bersama mitra perbankan.', '/images/dokumentasi/ekonomi-usaha-2.jpg', 'Akses Permodalan', FALSE, 12),
  ('Kunjungan Kesehatan & Dukungan Kesejahteraan Lansia', 'kesehatan', 'Kesehatan', 'Pendampingan kesehatan dan pemberian dukungan kebutuhan dasar bagi warga lanjut usia di pemukiman pedesaan Madura.', '/images/dokumentasi/kesehatan-2.jpg', 'Home-Care Lansia', FALSE, 13),
  ('Haflah Akhirussanah & Maulid Nabi PAUD–MDTA YABIMA', 'pendidikan', 'Pendidikan', 'Pemberian apresiasi bagi santri berprestasi dalam peringatan Maulid Nabi Muhammad SAW dan Haflah Akhirussanah PAUD–MDTA Bina Madura Mandiri.', '/images/dokumentasi/pendidikan-2.jpg', 'PAUD & MDTA', FALSE, 14),
  ('Praktik Ibadah & Fardhu Kifayah Santri Putra', 'pendidikan', 'Pendidikan', 'Pembinaan keterampilan praktik keagamaan dan perawatan jenazah bagi santri putra di lingkungan madrasah binaan yayasan.', '/images/dokumentasi/pendidikan-3.jpg', 'Pendidikan Santri', FALSE, 15),
  ('Praktik Fardhu Kifayah & Keterampilan Ibadah Santri Putri', 'pendidikan', 'Pendidikan', 'Kegiatan praktik pembelajaran fikih ibadah dan fardhu kifayah bagi santri putri bersama ustadz pembimbing.', '/images/dokumentasi/pendidikan-4.jpg', 'Pendidikan Santri', FALSE, 16),
  ('Pelatihan Praktik Keagamaan Berkelompok Santri Putri', 'pendidikan', 'Pendidikan', 'Pembinaan karakter keislaman dan kerja sama tim santri putri dalam praktik ibadah harian di kelas madrasah.', '/images/dokumentasi/pendidikan-5.jpg', 'Madrasah Binaan', FALSE, 17)
) AS v(title, category, category_label, description, image_url, badge_text, is_featured, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM public.gallery_items g WHERE g.image_url = v.image_url
);
