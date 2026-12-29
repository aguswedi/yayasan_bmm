# Website Resmi Yayasan Bina Madura Mandiri (YABIMA)

Website resmi **Yayasan Bina Madura Mandiri (YABIMA)** yang dibangun menggunakan **Next.js (App Router, TypeScript, Tailwind CSS v4)** dan **Supabase** dengan gaya desain editorial *Arsip Amanah*.

## Fitur Utama

1. **Halaman Publik (`/`)**:
   - **Top Legalitas & Kontak Bar**: Menampilkan SK Kemenkumham, jam operasional, alamat sekretariat (`Jl. Raya Caggunong, Sampang, Madura`), WhatsApp (`+62 8185-1353-7`), dan Email.
   - **Hero & Lembar Ikrar Donasi**: Pemilihan 4 pilar program, preset nominal donasi, penyalinan nomor rekening resmi 1-klik, pencatatan ikrar donasi ke Supabase, serta pengalihan konfirmasi ke WhatsApp Pengurus.
   - **Tentang Yayasan, Visi & Misi**: Memuat narasi pengabdian, tiga prinsip dasar YABIMA, visi, misi, serta rekam jejak akreditasi LKS-LU & PAUD–MDTA.
   - **Empat Pilar Program**: Beasiswa & Pendidikan, Pemberdayaan Ekonomi (Unggulan), Sosial & Budaya (termasuk LKS-LU), dan Kesehatan Masyarakat.
   - **Galeri Dokumentasi (17 Foto Asli)**: Filter kategori (`Semua`, `Pendidikan`, `Ekonomi`, `Sosial & Budaya`, `Kesehatan`) dan lightbox ukuran penuh.
   - **Maklumat Rekening Resmi & Ajakan Kolaborasi**: Kartu rekening resmi Bank Jatim & Bank BRI beserta tombol salin nomor rekening.
   - **Arsip Legalitas & Formulir Hubungi Kami**: Data badan hukum yayasan dan formulir pesan/kemitraan yang tersimpan langsung ke database Supabase.

2. **Portal Pengurus (`/login` & `/admin`)**:
   - **Buku Kas & Donasi**: Verifikasi / tolak mutasi donasi masuk, catat mutasi manual, dan kirim kwitansi WhatsApp 1-klik.
   - **Galeri Dokumentasi**: Tambah foto kegiatan baru (unggah file ke Supabase Storage atau URL), kelola kategori, dan hapus item.
   - **Pilar Program**: Perbarui judul, subjudul, dan deskripsi 4 pilar program.
   - **Pesan Masuk**: Kelola pesan dari formulir Hubungi Kami dan balas langsung via Email.
   - **Pengaturan & Rekening**: Ubah SK Kemenkumham, Akta Pendirian, Ketua Yayasan, Alamat, WhatsApp, dan Rekening Bank Resmi secara dinamis tanpa menyentuh kode.

---

## Cara Menjalankan Secara Lokal

**Cara termudah di Windows:** klik dua kali file `jalankan-website.bat` di folder proyek.

Atau jalankan melalui PowerShell:

```powershell
$env:PATH = "$env:LOCALAPPDATA\Programs\nodejs;$env:PATH"
npm.cmd install
npm.cmd run dev
```

Buka `http://localhost:3000`.

> **Catatan Mode Pratinjau Lokal:** Jika `.env.local` belum diisi kredensial Supabase, aplikasi otomatis berjalan menggunakan data bawaan dan penyimpanan lokal (`data/local-store.json`). Anda tetap dapat membuka `/login` dan masuk ke `/admin` dengan kata sandi pratinjau default `admin-yabima`.

---

## Menghubungkan Database Supabase

1. Buat proyek baru di [Supabase](https://supabase.com/).
2. Buka menu **SQL Editor**, lalu jalankan isi file `supabase/schema.sql`.
3. Setelah berhasil, jalankan isi file `supabase/seed.sql` untuk mengisi data awal Yayasan Bina Madura Mandiri dan 17 foto dokumentasi.
4. Buka menu **Authentication → Users → Add user** untuk membuat akun email & kata sandi pengurus yayasan.
5. Salin `.env.example` menjadi `.env.local`, lalu isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` dari menu **Project Settings → API** di Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

6. Restart server Next.js (`npm run dev`).

---

## Deploy ke Vercel

1. Push repository ini ke GitHub/GitLab/Bitbucket.
2. Import proyek di Vercel dan tambahkan Environment Variables (`NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
3. Klik **Deploy**.
