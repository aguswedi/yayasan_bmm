-- ============================================================================
-- Schema Database Supabase — Yayasan Bina Madura Mandiri (YABIMA)
-- Jalankan file ini pada Supabase SQL Editor terlebih dahulu, lalu jalankan seed.sql
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Pengaturan Identitas, Legalitas & Profil Yayasan
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  foundation_name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  hero_badge TEXT NOT NULL,
  hero_title TEXT NOT NULL,
  hero_description TEXT NOT NULL,
  focus_title TEXT NOT NULL,
  focus_description TEXT NOT NULL,
  about_title TEXT NOT NULL,
  about_p1 TEXT NOT NULL,
  about_p2 TEXT NOT NULL,
  vision TEXT NOT NULL,
  mission TEXT NOT NULL,
  leader_name TEXT NOT NULL,
  akta_pendirian TEXT NOT NULL,
  sk_kemenkumham TEXT NOT NULL,
  accreditation_info TEXT NOT NULL,
  address TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  whatsapp_display TEXT NOT NULL,
  email TEXT NOT NULL,
  secondary_email TEXT NOT NULL,
  operational_hours TEXT NOT NULL,
  instagram_url TEXT DEFAULT '#',
  facebook_url TEXT DEFAULT '#',
  youtube_url TEXT DEFAULT '#',
  stat_beneficiaries TEXT NOT NULL DEFAULT '1.200+',
  stat_programs TEXT NOT NULL DEFAULT '15+',
  stat_years TEXT NOT NULL DEFAULT '8+',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Rekening Donasi Resmi
CREATE TABLE IF NOT EXISTS public.bank_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bank_name TEXT NOT NULL,
  bank_label TEXT NOT NULL,
  account_number TEXT NOT NULL,
  account_holder TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Pilar Program Yayasan
CREATE TABLE IF NOT EXISTS public.programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  category_badge TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  description TEXT NOT NULL,
  highlights TEXT[] NOT NULL DEFAULT '{}',
  location_note TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Galeri Dokumentasi Kegiatan
CREATE TABLE IF NOT EXISTS public.gallery_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('pendidikan', 'ekonomi', 'sosial', 'kesehatan')),
  category_label TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  badge_text TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Buku Kas & Ikrar Donasi Masuk
CREATE TABLE IF NOT EXISTS public.donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  receipt_number TEXT UNIQUE NOT NULL,
  donor_name TEXT NOT NULL DEFAULT 'Hamba Allah',
  donor_phone TEXT,
  program_slug TEXT,
  program_title TEXT NOT NULL,
  bank_name TEXT NOT NULL,
  amount BIGINT NOT NULL CHECK (amount > 0),
  note TEXT,
  status TEXT NOT NULL DEFAULT 'menunggu_verifikasi' CHECK (status IN ('menunggu_verifikasi', 'terverifikasi', 'ditolak')),
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Pesan Kontak & Kemitraan
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'baru' CHECK (status IN ('baru', 'dibaca', 'dibalas')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_programs_sort ON public.programs (sort_order, created_at);
CREATE INDEX IF NOT EXISTS idx_gallery_category_sort ON public.gallery_items (category, sort_order);
CREATE INDEX IF NOT EXISTS idx_donations_created ON public.donations (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_donations_status ON public.donations (status);
CREATE INDEX IF NOT EXISTS idx_contact_created ON public.contact_messages (created_at DESC);

-- Trigger updated_at pada site_settings
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Storage Bucket untuk unggahan foto dokumentasi baru
INSERT INTO storage.buckets (id, name, public)
VALUES ('dokumentasi', 'dokumentasi', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Row Level Security (RLS)
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bank_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Kebijakan Baca Publik
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings" ON public.site_settings FOR SELECT TO anon, authenticated USING (TRUE);

DROP POLICY IF EXISTS "Public read bank_accounts" ON public.bank_accounts;
CREATE POLICY "Public read bank_accounts" ON public.bank_accounts FOR SELECT TO anon, authenticated USING (TRUE);

DROP POLICY IF EXISTS "Public read programs" ON public.programs;
CREATE POLICY "Public read programs" ON public.programs FOR SELECT TO anon, authenticated USING (TRUE);

DROP POLICY IF EXISTS "Public read gallery_items" ON public.gallery_items;
CREATE POLICY "Public read gallery_items" ON public.gallery_items FOR SELECT TO anon, authenticated USING (TRUE);

-- Kebijakan Kirim Donasi & Pesan Kontak dari Pengunjung Publik
DROP POLICY IF EXISTS "Public insert donations" ON public.donations;
CREATE POLICY "Public insert donations" ON public.donations FOR INSERT TO anon, authenticated WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Public insert contact_messages" ON public.contact_messages;
CREATE POLICY "Public insert contact_messages" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (TRUE);

-- Kebijakan Penuh untuk Pengurus (Authenticated Users)
DROP POLICY IF EXISTS "Admin all site_settings" ON public.site_settings;
CREATE POLICY "Admin all site_settings" ON public.site_settings FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin all bank_accounts" ON public.bank_accounts;
CREATE POLICY "Admin all bank_accounts" ON public.bank_accounts FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin all programs" ON public.programs;
CREATE POLICY "Admin all programs" ON public.programs FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin all gallery_items" ON public.gallery_items;
CREATE POLICY "Admin all gallery_items" ON public.gallery_items FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin all donations" ON public.donations;
CREATE POLICY "Admin all donations" ON public.donations FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admin all contact_messages" ON public.contact_messages;
CREATE POLICY "Admin all contact_messages" ON public.contact_messages FOR ALL TO authenticated USING (TRUE) WITH CHECK (TRUE);

-- Storage Policies untuk bucket dokumentasi
DROP POLICY IF EXISTS "Public read dokumentasi storage" ON storage.objects;
CREATE POLICY "Public read dokumentasi storage" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'dokumentasi');

DROP POLICY IF EXISTS "Admin write dokumentasi storage" ON storage.objects;
CREATE POLICY "Admin write dokumentasi storage" ON storage.objects FOR ALL TO authenticated USING (bucket_id = 'dokumentasi') WITH CHECK (bucket_id = 'dokumentasi');
