import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import {
  DEFAULT_BANK_ACCOUNTS,
  DEFAULT_DONATIONS,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_MESSAGES,
  DEFAULT_PROGRAMS,
  DEFAULT_SITE_SETTINGS,
} from "@/lib/default-data";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type {
  AdminDashboardData,
  BankAccount,
  ContactMessage,
  ContactStatus,
  DonationRecord,
  DonationStatus,
  GalleryCategory,
  GalleryItem,
  ProgramItem,
  PublicSiteData,
  SiteSettings,
} from "@/types/database";

const LOCAL_STORE_PATH = path.join(process.cwd(), "data", "local-store.json");

interface LocalStoreShape {
  settings: SiteSettings;
  bankAccounts: BankAccount[];
  programs: ProgramItem[];
  gallery: GalleryItem[];
  donations: DonationRecord[];
  messages: ContactMessage[];
}

function cloneDefaults(): LocalStoreShape {
  return {
    settings: { ...DEFAULT_SITE_SETTINGS },
    bankAccounts: DEFAULT_BANK_ACCOUNTS.map((b) => ({ ...b })),
    programs: DEFAULT_PROGRAMS.map((p) => ({ ...p, highlights: [...p.highlights] })),
    gallery: DEFAULT_GALLERY_ITEMS.map((g) => ({ ...g })),
    donations: [...DEFAULT_DONATIONS],
    messages: [...DEFAULT_MESSAGES],
  };
}

async function readLocalStore(): Promise<LocalStoreShape> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreShape>;
    const defaults = cloneDefaults();
    return {
      settings: parsed.settings ?? defaults.settings,
      bankAccounts: parsed.bankAccounts?.length ? parsed.bankAccounts : defaults.bankAccounts,
      programs: parsed.programs?.length ? parsed.programs : defaults.programs,
      gallery: parsed.gallery?.length ? parsed.gallery : defaults.gallery,
      donations: parsed.donations ?? defaults.donations,
      messages: parsed.messages ?? defaults.messages,
    };
  } catch {
    return cloneDefaults();
  }
}

async function writeLocalStore(store: LocalStoreShape): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
}

export function generateReceiptNumber(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `YBM-${y}${m}${d}-${rand}`;
}

export async function getPublicSiteData(): Promise<PublicSiteData> {
  const configured = isSupabaseConfigured();
  if (!configured) {
    const local = await readLocalStore();
    return {
      settings: local.settings,
      bankAccounts: local.bankAccounts.filter((b) => b.is_active).sort((a, b) => a.sort_order - b.sort_order),
      programs: local.programs.filter((p) => p.is_active).sort((a, b) => a.sort_order - b.sort_order),
      gallery: local.gallery.sort((a, b) => a.sort_order - b.sort_order),
      supabaseConfigured: false,
    };
  }

  try {
    const supabase = await createServerSupabaseClient();
    const [settingsRes, banksRes, programsRes, galleryRes] = await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      supabase.from("bank_accounts").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
      supabase.from("programs").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
      supabase.from("gallery_items").select("*").order("sort_order", { ascending: true }),
    ]);

    return {
      settings: (settingsRes.data as SiteSettings | null) ?? DEFAULT_SITE_SETTINGS,
      bankAccounts: (banksRes.data as BankAccount[] | null)?.length
        ? (banksRes.data as BankAccount[])
        : DEFAULT_BANK_ACCOUNTS,
      programs: (programsRes.data as ProgramItem[] | null)?.length
        ? (programsRes.data as ProgramItem[])
        : DEFAULT_PROGRAMS,
      gallery: (galleryRes.data as GalleryItem[] | null)?.length
        ? (galleryRes.data as GalleryItem[])
        : DEFAULT_GALLERY_ITEMS,
      supabaseConfigured: true,
    };
  } catch {
    const local = await readLocalStore();
    return {
      settings: local.settings,
      bankAccounts: local.bankAccounts,
      programs: local.programs,
      gallery: local.gallery,
      supabaseConfigured: false,
    };
  }
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const configured = isSupabaseConfigured();
  if (!configured) {
    const local = await readLocalStore();
    return {
      settings: local.settings,
      bankAccounts: local.bankAccounts.sort((a, b) => a.sort_order - b.sort_order),
      programs: local.programs.sort((a, b) => a.sort_order - b.sort_order),
      gallery: local.gallery.sort((a, b) => a.sort_order - b.sort_order),
      donations: local.donations.sort((a, b) => b.created_at.localeCompare(a.created_at)),
      messages: local.messages.sort((a, b) => b.created_at.localeCompare(a.created_at)),
      supabaseConfigured: false,
    };
  }

  const supabase = await createServerSupabaseClient();
  const [settingsRes, banksRes, programsRes, galleryRes, donationsRes, messagesRes] =
    await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      supabase.from("bank_accounts").select("*").order("sort_order", { ascending: true }),
      supabase.from("programs").select("*").order("sort_order", { ascending: true }),
      supabase.from("gallery_items").select("*").order("sort_order", { ascending: true }),
      supabase.from("donations").select("*").order("created_at", { ascending: false }),
      supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
    ]);

  return {
    settings: (settingsRes.data as SiteSettings | null) ?? DEFAULT_SITE_SETTINGS,
    bankAccounts: (banksRes.data as BankAccount[] | null) ?? DEFAULT_BANK_ACCOUNTS,
    programs: (programsRes.data as ProgramItem[] | null) ?? DEFAULT_PROGRAMS,
    gallery: (galleryRes.data as GalleryItem[] | null) ?? DEFAULT_GALLERY_ITEMS,
    donations: (donationsRes.data as DonationRecord[] | null) ?? [],
    messages: (messagesRes.data as ContactMessage[] | null) ?? [],
    supabaseConfigured: true,
  };
}

export async function createDonationRecord(input: {
  donor_name?: string;
  donor_phone?: string;
  program_slug?: string;
  program_title: string;
  bank_name: string;
  amount: number;
  note?: string;
  status?: DonationStatus;
}): Promise<DonationRecord> {
  const receipt_number = generateReceiptNumber();
  const payload = {
    receipt_number,
    donor_name: input.donor_name?.trim() || "Hamba Allah",
    donor_phone: input.donor_phone?.trim() || null,
    program_slug: input.program_slug?.trim() || null,
    program_title: input.program_title.trim(),
    bank_name: input.bank_name.trim(),
    amount: Math.round(Number(input.amount)),
    note: input.note?.trim() || null,
    status: input.status ?? ("menunggu_verifikasi" as DonationStatus),
    verified_at: input.status === "terverifikasi" ? new Date().toISOString() : null,
  };

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("donations")
      .insert(payload)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as DonationRecord;
  }

  const store = await readLocalStore();
  const created: DonationRecord = {
    id: crypto.randomUUID(),
    ...payload,
    created_at: new Date().toISOString(),
  };
  store.donations.unshift(created);
  await writeLocalStore(store);
  return created;
}

export async function updateDonationStatus(id: string, status: DonationStatus): Promise<DonationRecord> {
  const verified_at = status === "terverifikasi" ? new Date().toISOString() : null;

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("donations")
      .update({ status, verified_at })
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as DonationRecord;
  }

  const store = await readLocalStore();
  const idx = store.donations.findIndex((d) => d.id === id);
  if (idx === -1) throw new Error("Donasi tidak ditemukan.");
  store.donations[idx] = { ...store.donations[idx], status, verified_at };
  await writeLocalStore(store);
  return store.donations[idx];
}

export async function deleteDonationRecord(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.from("donations").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const store = await readLocalStore();
  store.donations = store.donations.filter((d) => d.id !== id);
  await writeLocalStore(store);
}

export async function createContactMessage(input: {
  full_name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<ContactMessage> {
  const payload = {
    full_name: input.full_name.trim(),
    email: input.email.trim(),
    subject: input.subject.trim() || "Informasi Program",
    message: input.message.trim(),
    status: "baru" as ContactStatus,
  };

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("contact_messages")
      .insert(payload)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as ContactMessage;
  }

  const store = await readLocalStore();
  const created: ContactMessage = {
    id: crypto.randomUUID(),
    ...payload,
    created_at: new Date().toISOString(),
  };
  store.messages.unshift(created);
  await writeLocalStore(store);
  return created;
}

export async function updateContactStatus(id: string, status: ContactStatus): Promise<ContactMessage> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("contact_messages")
      .update({ status })
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as ContactMessage;
  }

  const store = await readLocalStore();
  const idx = store.messages.findIndex((m) => m.id === id);
  if (idx === -1) throw new Error("Pesan tidak ditemukan.");
  store.messages[idx] = { ...store.messages[idx], status };
  await writeLocalStore(store);
  return store.messages[idx];
}

export async function deleteContactMessage(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const store = await readLocalStore();
  store.messages = store.messages.filter((m) => m.id !== id);
  await writeLocalStore(store);
}

const CATEGORY_LABELS: Record<GalleryCategory, string> = {
  pendidikan: "Pendidikan",
  ekonomi: "Ekonomi",
  sosial: "Sosial & Budaya",
  kesehatan: "Kesehatan",
};

export async function createGalleryItem(input: {
  title: string;
  category: GalleryCategory;
  description: string;
  image_url: string;
  badge_text?: string;
  is_featured?: boolean;
}): Promise<GalleryItem> {
  const payload = {
    title: input.title.trim(),
    category: input.category,
    category_label: CATEGORY_LABELS[input.category],
    description: input.description.trim(),
    image_url: input.image_url.trim(),
    badge_text: input.badge_text?.trim() || CATEGORY_LABELS[input.category],
    is_featured: Boolean(input.is_featured),
    sort_order: 0,
  };

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.from("gallery_items").insert(payload).select().single();
    if (error) throw new Error(error.message);
    return data as GalleryItem;
  }

  const store = await readLocalStore();
  const created: GalleryItem = {
    id: crypto.randomUUID(),
    ...payload,
    created_at: new Date().toISOString(),
  };
  store.gallery.unshift(created);
  await writeLocalStore(store);
  return created;
}

export async function updateGalleryItem(
  id: string,
  input: Partial<{
    title: string;
    category: GalleryCategory;
    description: string;
    image_url: string;
    badge_text: string;
    is_featured: boolean;
  }>
): Promise<GalleryItem> {
  const patch: Record<string, unknown> = { ...input };
  if (input.category) {
    patch.category_label = CATEGORY_LABELS[input.category];
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("gallery_items")
      .update(patch)
      .eq("id", id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as GalleryItem;
  }

  const store = await readLocalStore();
  const idx = store.gallery.findIndex((g) => g.id === id);
  if (idx === -1) throw new Error("Item galeri tidak ditemukan.");
  store.gallery[idx] = { ...store.gallery[idx], ...(patch as Partial<GalleryItem>) };
  await writeLocalStore(store);
  return store.gallery[idx];
}

export async function deleteGalleryItem(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.from("gallery_items").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const store = await readLocalStore();
  store.gallery = store.gallery.filter((g) => g.id !== id);
  await writeLocalStore(store);
}

export async function upsertProgramItem(
  input: Omit<ProgramItem, "id" | "created_at"> & { id?: string }
): Promise<ProgramItem> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (input.id) {
      const { data, error } = await supabase
        .from("programs")
        .update({
          slug: input.slug,
          category_badge: input.category_badge,
          title: input.title,
          subtitle: input.subtitle,
          description: input.description,
          highlights: input.highlights,
          location_note: input.location_note,
          is_featured: input.is_featured,
          is_active: input.is_active,
          sort_order: input.sort_order,
        })
        .eq("id", input.id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data as ProgramItem;
    }

    const { data, error } = await supabase
      .from("programs")
      .insert({
        slug: input.slug,
        category_badge: input.category_badge,
        title: input.title,
        subtitle: input.subtitle,
        description: input.description,
        highlights: input.highlights,
        location_note: input.location_note,
        is_featured: input.is_featured,
        is_active: input.is_active,
        sort_order: input.sort_order,
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as ProgramItem;
  }

  const store = await readLocalStore();
  if (input.id) {
    const idx = store.programs.findIndex((p) => p.id === input.id);
    if (idx !== -1) {
      store.programs[idx] = { ...store.programs[idx], ...input, id: input.id };
      await writeLocalStore(store);
      return store.programs[idx];
    }
  }
  const created: ProgramItem = {
    ...input,
    id: input.id || crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  store.programs.push(created);
  await writeLocalStore(store);
  return created;
}

export async function deleteProgramItem(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.from("programs").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const store = await readLocalStore();
  store.programs = store.programs.filter((p) => p.id !== id);
  await writeLocalStore(store);
}

export async function updateSettingsAndBanks(
  settings: Partial<SiteSettings>,
  bankAccounts?: BankAccount[]
): Promise<{ settings: SiteSettings; bankAccounts: BankAccount[] }> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { id: _ignored, updated_at: _u, ...settingsPatch } = settings;
    const { data: updatedSettings, error: sErr } = await supabase
      .from("site_settings")
      .upsert({ id: 1, ...settingsPatch })
      .select()
      .single();
    if (sErr) throw new Error(sErr.message);

    let updatedBanks: BankAccount[] = [];
    if (bankAccounts && bankAccounts.length > 0) {
      for (const bank of bankAccounts) {
        if (bank.id && !bank.id.startsWith("bank-")) {
          const { data } = await supabase
            .from("bank_accounts")
            .update({
              bank_name: bank.bank_name,
              bank_label: bank.bank_label,
              account_number: bank.account_number,
              account_holder: bank.account_holder,
              is_active: bank.is_active,
              sort_order: bank.sort_order,
            })
            .eq("id", bank.id)
            .select()
            .single();
          if (data) updatedBanks.push(data as BankAccount);
        } else {
          const { data } = await supabase
            .from("bank_accounts")
            .insert({
              bank_name: bank.bank_name,
              bank_label: bank.bank_label,
              account_number: bank.account_number,
              account_holder: bank.account_holder,
              is_active: bank.is_active,
              sort_order: bank.sort_order,
            })
            .select()
            .single();
          if (data) updatedBanks.push(data as BankAccount);
        }
      }
    } else {
      const { data } = await supabase.from("bank_accounts").select("*").order("sort_order");
      updatedBanks = (data as BankAccount[] | null) ?? DEFAULT_BANK_ACCOUNTS;
    }

    return {
      settings: updatedSettings as SiteSettings,
      bankAccounts: updatedBanks,
    };
  }

  const store = await readLocalStore();
  store.settings = { ...store.settings, ...settings, id: 1, updated_at: new Date().toISOString() };
  if (bankAccounts) {
    store.bankAccounts = bankAccounts;
  }
  await writeLocalStore(store);
  return {
    settings: store.settings,
    bankAccounts: store.bankAccounts,
  };
}
