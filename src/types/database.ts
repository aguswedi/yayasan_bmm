export type GalleryCategory = "pendidikan" | "ekonomi" | "sosial" | "kesehatan";
export type DonationStatus = "menunggu_verifikasi" | "terverifikasi" | "ditolak";
export type ContactStatus = "baru" | "dibaca" | "dibalas";

export interface SiteSettings {
  id: number;
  foundation_name: string;
  short_name: string;
  tagline: string;
  hero_badge: string;
  hero_title: string;
  hero_description: string;
  focus_title: string;
  focus_description: string;
  about_title: string;
  about_p1: string;
  about_p2: string;
  vision: string;
  mission: string;
  leader_name: string;
  akta_pendirian: string;
  sk_kemenkumham: string;
  accreditation_info: string;
  address: string;
  whatsapp_number: string;
  whatsapp_display: string;
  email: string;
  secondary_email: string;
  operational_hours: string;
  instagram_url: string;
  facebook_url: string;
  youtube_url: string;
  stat_beneficiaries: string;
  stat_programs: string;
  stat_years: string;
  updated_at?: string;
}

export interface BankAccount {
  id: string;
  bank_name: string;
  bank_label: string;
  account_number: string;
  account_holder: string;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
}

export interface ProgramItem {
  id: string;
  slug: string;
  category_badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  location_note: string | null;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  category_label: string;
  description: string;
  image_url: string;
  badge_text: string | null;
  is_featured: boolean;
  sort_order: number;
  created_at?: string;
}

export interface DonationRecord {
  id: string;
  receipt_number: string;
  donor_name: string;
  donor_phone: string | null;
  program_slug: string | null;
  program_title: string;
  bank_name: string;
  amount: number;
  note: string | null;
  status: DonationStatus;
  verified_at: string | null;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  subject: string;
  message: string;
  status: ContactStatus;
  created_at: string;
}

export interface PublicSiteData {
  settings: SiteSettings;
  bankAccounts: BankAccount[];
  programs: ProgramItem[];
  gallery: GalleryItem[];
  supabaseConfigured: boolean;
}

export interface AdminDashboardData extends PublicSiteData {
  donations: DonationRecord[];
  messages: ContactMessage[];
}
