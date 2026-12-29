"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  ImagePlus,
  Images,
  Landmark,
  LayoutDashboard,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
  RefreshCw,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
  UserCheck,
  X,
  XCircle,
} from "lucide-react";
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
  SiteSettings,
} from "@/types/database";
import {
  formatRupiah,
  formatTanggalIndonesia,
  normalizeWhatsappNumber,
} from "@/lib/format";

type AdminTab = "donasi" | "galeri" | "program" | "pesan" | "pengaturan";

export function AdminDashboardClient({
  initialData,
  sessionEmail,
}: {
  initialData: AdminDashboardData;
  sessionEmail?: string;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("donasi");
  const [donations, setDonations] = useState<DonationRecord[]>(initialData.donations);
  const [gallery, setGallery] = useState<GalleryItem[]>(initialData.gallery);
  const [programs, setPrograms] = useState<ProgramItem[]>(initialData.programs);
  const [messages, setMessages] = useState<ContactMessage[]>(initialData.messages);
  const [settings, setSettings] = useState<SiteSettings>(initialData.settings);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>(
    initialData.bankAccounts
  );

  const [selectedDonation, setSelectedDonation] = useState<DonationRecord | null>(
    initialData.donations[0] ?? null
  );
  const [showAddDonationModal, setShowAddDonationModal] = useState(false);
  const [showAddGalleryModal, setShowAddGalleryModal] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);

  // Manual donation form state
  const [mDonorName, setMDonorName] = useState("");
  const [mDonorPhone, setMDonorPhone] = useState("");
  const [mAmount, setMAmount] = useState("250000");
  const [mBank, setMBank] = useState(
    initialData.bankAccounts[0]?.bank_name ?? "BANK JATIM"
  );
  const [mProgramSlug, setMProgramSlug] = useState(
    initialData.programs[0]?.slug ?? "pendidikan"
  );
  const [mNote, setMNote] = useState("");

  // Gallery upload form state
  const [gTitle, setGTitle] = useState("");
  const [gCategory, setGCategory] = useState<GalleryCategory>("sosial");
  const [gBadge, setGBadge] = useState("");
  const [gDesc, setGDesc] = useState("");
  const [gImageUrl, setGImageUrl] = useState("");
  const [gFile, setGFile] = useState<File | null>(null);
  const [gFeatured, setGFeatured] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const verifiedTotal = donations
    .filter((d) => d.status === "terverifikasi")
    .reduce((sum, d) => sum + Number(d.amount || 0), 0);
  const pendingDonations = donations.filter(
    (d) => d.status === "menunggu_verifikasi"
  );
  const pendingTotal = pendingDonations.reduce(
    (sum, d) => sum + Number(d.amount || 0),
    0
  );
  const unreadMessagesCount = messages.filter((m) => m.status === "baru").length;

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const handleRefreshDonations = async () => {
    const res = await fetch("/api/admin/donations");
    if (res.ok) {
      const json = (await res.json()) as { donations: DonationRecord[] };
      setDonations(json.donations);
      notify("Buku kas berhasil dimuat ulang.");
    }
  };

  const handleCreateManualDonation = async (e: FormEvent) => {
    e.preventDefault();
    const prog = programs.find((p) => p.slug === mProgramSlug) ?? programs[0];
    const res = await fetch("/api/admin/donations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        donor_name: mDonorName || "Hamba Allah",
        donor_phone: mDonorPhone,
        program_slug: prog?.slug,
        program_title: prog?.title ?? "Program Yayasan",
        bank_name: mBank,
        amount: Number(mAmount),
        note: mNote,
        status: "terverifikasi",
      }),
    });
    if (res.ok) {
      const json = (await res.json()) as { donation: DonationRecord };
      setDonations((prev) => [json.donation, ...prev]);
      setSelectedDonation(json.donation);
      setShowAddDonationModal(false);
      setMDonorName("");
      setMDonorPhone("");
      setMNote("");
      notify(`Mutasi ${json.donation.receipt_number} disimpan ke Buku Kas.`);
    }
  };

  const handleUpdateDonationStatus = async (id: string, status: DonationStatus) => {
    const res = await fetch("/api/admin/donations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      const json = (await res.json()) as { donation: DonationRecord };
      setDonations((prev) => prev.map((d) => (d.id === id ? json.donation : d)));
      if (selectedDonation?.id === id) {
        setSelectedDonation(json.donation);
      }
      notify(`Status donasi diperbarui menjadi ${status.replace("_", " ")}.`);
    }
  };

  const handleDeleteDonation = async (id: string) => {
    const res = await fetch(`/api/admin/donations?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setDonations((prev) => prev.filter((d) => d.id !== id));
      if (selectedDonation?.id === id) {
        setSelectedDonation(null);
      }
      notify("Catatan mutasi dihapus dari Buku Kas.");
    }
  };

  const handleCreateGallery = async (e: FormEvent) => {
    e.preventDefault();
    setUploadingGallery(true);
    try {
      const formData = new FormData();
      formData.append("title", gTitle);
      formData.append("category", gCategory);
      formData.append("badge_text", gBadge);
      formData.append("description", gDesc);
      formData.append("image_url", gImageUrl);
      formData.append("is_featured", String(gFeatured));
      if (gFile) {
        formData.append("file", gFile);
      }

      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as { item?: GalleryItem; error?: string };
      if (!res.ok || !json.item) {
        throw new Error(json.error || "Gagal menambah dokumentasi.");
      }
      setGallery((prev) => [json.item!, ...prev]);
      setShowAddGalleryModal(false);
      setGTitle("");
      setGBadge("");
      setGDesc("");
      setGImageUrl("");
      setGFile(null);
      setGFeatured(false);
      notify("Foto dokumentasi baru berhasil ditambahkan.");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Gagal menambah foto.");
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    const res = await fetch(`/api/admin/gallery?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setGallery((prev) => prev.filter((g) => g.id !== id));
      notify("Dokumentasi dihapus.");
    }
  };

  const handleSaveProgram = async (prog: ProgramItem) => {
    const res = await fetch("/api/admin/programs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prog),
    });
    if (res.ok) {
      const json = (await res.json()) as { program: ProgramItem };
      setPrograms((prev) =>
        prev.map((p) => (p.id === prog.id ? json.program : p))
      );
      notify(`Program "${prog.title}" berhasil diperbarui.`);
    }
  };

  const handleUpdateMessageStatus = async (id: string, status: ContactStatus) => {
    const res = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      const json = (await res.json()) as { message: ContactMessage };
      setMessages((prev) => prev.map((m) => (m.id === id ? json.message : m)));
      notify("Status pesan diperbarui.");
    }
  };

  const handleDeleteMessage = async (id: string) => {
    const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      notify("Pesan dihapus.");
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings, bankAccounts }),
      });
      if (!res.ok) throw new Error("Gagal menyimpan pengaturan.");
      const json = (await res.json()) as {
        settings: SiteSettings;
        bankAccounts: BankAccount[];
      };
      setSettings(json.settings);
      setBankAccounts(json.bankAccounts);
      notify("Identitas, legalitas, dan rekening resmi berhasil disimpan.");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Gagal menyimpan.");
    } finally {
      setSavingSettings(false);
    }
  };

  const buildWhatsappReceiptUrl = (d: DonationRecord) => {
    const target = normalizeWhatsappNumber(d.donor_phone || settings.whatsapp_number);
    const msg = [
      `Assalamu'alaikum Wr. Wb.`,
      `Terima kasih atas amanah donasi Anda kepada ${settings.foundation_name}.`,
      `• No. Kwitansi: ${d.receipt_number}`,
      `• Donatur: ${d.donor_name}`,
      `• Program: ${d.program_title}`,
      `• Kanal: ${d.bank_name}`,
      `• Nominal: ${formatRupiah(d.amount)}`,
      `• Status: TERVERIFIKASI`,
      `Semoga Allah SWT membalas dengan keberkahan dan kelapangan rezeki.`,
    ].join("\n");
    return `https://api.whatsapp.com/send/?phone=${target}&text=${encodeURIComponent(msg)}`;
  };

  const navItems: {
    key: AdminTab;
    label: string;
    sub: string;
    icon: typeof LayoutDashboard;
  }[] = [
    {
      key: "donasi",
      label: `Meja Rekonsiliasi & Kas (${donations.length})`,
      sub: "Verifikasi mutasi rekening & kwitansi WA",
      icon: LayoutDashboard,
    },
    {
      key: "galeri",
      label: `Galeri & Dokumentasi (${gallery.length})`,
      sub: "Kelola foto kegiatan lapangan",
      icon: Images,
    },
    {
      key: "program",
      label: `Pilar Program Yayasan (${programs.length})`,
      sub: "Pendidikan, Ekonomi, Sosial & Kesehatan",
      icon: GraduationCap,
    },
    {
      key: "pesan",
      label: `Pesan & Kemitraan (${messages.length})`,
      sub: `${unreadMessagesCount} pesan baru belum dibaca`,
      icon: Mail,
    },
    {
      key: "pengaturan",
      label: "Pengaturan & Identitas",
      sub: "Konten publik, SK legalitas & rekening",
      icon: Settings,
    },
  ];

  const waHref = `https://api.whatsapp.com/send/?phone=${normalizeWhatsappNumber(
    settings.whatsapp_number
  )}&text=${encodeURIComponent(
    `Halo Pengurus ${settings.foundation_name}, saya ingin mengonfirmasi administrasi.`
  )}&type=phone_number&app_absent=0`;

  return (
    <div className="admin-operate min-h-screen flex flex-col lg:flex-row bg-[var(--paper)] text-[var(--ink)]">
      <aside
        aria-label="Navigasi Portal Pengurus"
        className="w-full lg:w-[285px] shrink-0 bg-[var(--forest-deep)] text-[var(--forest-surface-text)] border-b lg:border-b-0 lg:border-r border-[var(--ledger-rule-strong)] flex flex-col justify-between"
      >
        <div>
          <div className="p-5 border-b border-white/15">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-yabima.jpeg"
                alt={settings.foundation_name}
                width={42}
                height={42}
                className="w-10.5 h-10.5 rounded-full object-cover border border-[var(--ledger-rule-strong)] shrink-0 bg-white"
              />
              <div>
                <Link
                  href="/admin"
                  onClick={() => setTab("donasi")}
                  className="font-bold text-base text-white block leading-snug"
                >
                  Meja Pengurus {settings.short_name}
                </Link>
                <p className="text-xs text-[var(--forest-surface-muted)]">
                  {settings.foundation_name}
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs tabular-nums text-[var(--forest-surface-muted)] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">SK: {settings.sk_kemenkumham}</span>
            </p>
          </div>

          <nav aria-label="Menu Buku Administrasi" className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  aria-current={active ? "page" : undefined}
                  className={`w-full text-start flex items-start gap-3 px-3.5 py-3 border transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--forest-ink)] border-[var(--ledger-rule-strong)] text-white"
                      : "border-transparent text-[var(--forest-surface-muted)] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      active ? "text-white" : "text-[var(--forest-surface-muted)]"
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-sm font-bold leading-snug">
                      {item.label}
                    </span>
                    <span className="block text-xs text-[var(--forest-surface-muted)] mt-0.5">
                      {item.sub}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/15 space-y-3 text-xs">
          <div className="bg-[var(--forest-ink)] p-3.5 border border-white/15 space-y-2">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
              <p className="font-bold text-white">Pengurus Resmi</p>
            </div>
            <p className="text-[var(--forest-surface-muted)] pl-6 truncate">
              {sessionEmail || "Pengurus YABIMA"}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="w-full py-2 px-3 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] text-white font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Keluar Sesi</span>
              </button>
            </div>
          </div>

          <div className="bg-[var(--forest-ink)] p-3.5 border border-white/15 space-y-1.5">
            <p className="font-bold text-white flex items-center gap-2">
              <Landmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Rekening Resmi Yayasan</span>
            </p>
            {bankAccounts.map((bank) => (
              <p
                key={bank.id}
                className="tabular-nums text-[var(--forest-surface-muted)]"
              >
                {bank.bank_name}:{" "}
                <strong className="text-white">{bank.account_number}</strong>
              </p>
            ))}
          </div>

          <Link
            href="/"
            className="min-h-[2.5rem] px-3.5 py-2 bg-[var(--paper-elevated)] text-[var(--ink)] hover:bg-[var(--paper-warm)] font-bold flex items-center justify-between transition-colors"
          >
            <span>Lihat Website Publik</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-[var(--paper-warm)] border-b border-[var(--ledger-rule-strong)] px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3 text-[var(--ink-secondary)]">
            <span className="font-bold text-[var(--ink)] inline-flex items-center gap-1.5">
              <UserCheck
                className="w-3.5 h-3.5 text-[var(--forest-ink)] shrink-0"
                aria-hidden="true"
              />
              <span>Pengurus Aktif: {sessionEmail || "Pengurus YABIMA"}</span>
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin
                className="w-3.5 h-3.5 text-[var(--terracotta-seal)] shrink-0"
                aria-hidden="true"
              />
              <span>{settings.address}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setTab("pengaturan")}
              className="px-2.5 py-1 border font-semibold bg-[var(--forest-ink)] text-[var(--forest-surface-text)] border-[var(--forest-ink)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {initialData.supabaseConfigured
                  ? "Sistem Pembukuan Tersinkronisasi"
                  : "Mode Pratinjau Lokal"}
              </span>
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[var(--terracotta-seal)] hover:underline tabular-nums inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{settings.whatsapp_display}</span>
            </a>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
        {toast && (
          <div className="p-3.5 bg-[var(--forest-ink)] text-[var(--forest-surface-text)] text-sm font-semibold border border-[var(--ledger-rule-strong)] flex items-center justify-between">
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--ledger-rule-strong)]">
          <div className="p-4">
            <dt className="text-sm font-semibold text-[var(--ink-secondary)]">
              Kas Masuk Terverifikasi
            </dt>
            <dd className="mt-1 text-xl font-bold tabular-nums text-[var(--forest-ink)]">
              {formatRupiah(verifiedTotal)}
            </dd>
            <dd className="mt-1 text-xs text-[var(--ink-muted)]">
              Mutasi rekening resmi cocok
            </dd>
          </div>
          <div className="p-4">
            <dt className="text-sm font-semibold text-[var(--ink-secondary)]">
              Antrean Konfirmasi WA ({pendingDonations.length})
            </dt>
            <dd className="mt-1 text-xl font-bold tabular-nums text-[var(--terracotta-seal)]">
              {formatRupiah(pendingTotal)}
            </dd>
            <dd className="mt-1 text-xs text-[var(--ink-muted)]">
              Menunggu pengecekan mutasi bank
            </dd>
          </div>
          <div className="p-4">
            <dt className="text-sm font-semibold text-[var(--ink-secondary)]">
              Arsip Dokumentasi Kegiatan
            </dt>
            <dd className="mt-1 text-xl font-bold tabular-nums text-[var(--ink)]">
              {gallery.length} Foto
            </dd>
            <dd className="mt-1 text-xs text-[var(--ink-muted)]">
              Pendidikan, Ekonomi, Sosial &amp; Kesehatan
            </dd>
          </div>
          <div className="p-4 bg-[var(--paper-warm)]">
            <dt className="text-sm font-semibold text-[var(--ink)]">
              Pesan Kontak Masuk
            </dt>
            <dd className="mt-1 text-xl font-bold tabular-nums text-[var(--forest-ink)]">
              {messages.length} Pesan ({unreadMessagesCount} Baru)
            </dd>
            <dd className="mt-1 text-xs text-[var(--ink-secondary)]">
              Dari formulir Hubungi Kami
            </dd>
          </div>
        </dl>

        {/* TAB 1: BUKU KAS & DONASI */}
        {tab === "donasi" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-[var(--ink)]">
                  Meja Rekonsiliasi &amp; Buku Kas Bendahara
                </h1>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Verifikasi ikrar donasi donatur terhadap mutasi rekening resmi dan
                  kirim tanda terima via WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleRefreshDonations()}
                  className="min-h-[2.6rem] px-3.5 py-2 bg-[var(--paper-elevated)] hover:bg-[var(--paper-warm)] border border-[var(--ledger-rule-strong)] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Muat Ulang</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddDonationModal(true)}
                  className="min-h-[2.6rem] px-4 py-2 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Catat Mutasi / Donasi Masuk</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <section className="xl:col-span-8 border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)]">
                <div className="bg-[var(--paper-warm)] px-5 py-4 border-b border-[var(--ledger-rule-strong)]">
                  <h2 className="text-base font-bold text-[var(--ink)]">
                    Buku Mutasi &amp; Antrean Verifikasi Donasi
                  </h2>
                </div>
                <div className="table-wrapper">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th scope="col">No. Kwitansi</th>
                        <th scope="col">Tanggal</th>
                        <th scope="col">Donatur &amp; Program</th>
                        <th scope="col">Bank</th>
                        <th scope="col">Nominal</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {donations.length === 0 ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="text-center py-8 text-[var(--ink-secondary)]"
                          >
                            Belum ada data mutasi donasi masuk di Buku Kas. Gunakan tombol{" "}
                            <strong>+ Catat Mutasi / Donasi Masuk</strong> atau uji Ikrar
                            Donasi dari halaman publik.
                          </td>
                        </tr>
                      ) : (
                        donations.map((d) => (
                          <tr
                            key={d.id}
                            data-selected={selectedDonation?.id === d.id}
                            onClick={() => setSelectedDonation(d)}
                            className="cursor-pointer hover:bg-[var(--paper-warm)]/60"
                          >
                            <th scope="row" className="tabular-nums text-xs">
                              {d.receipt_number}
                            </th>
                            <td className="tabular-nums text-xs">
                              {formatTanggalIndonesia(d.created_at)}
                            </td>
                            <td>
                              <strong className="block text-[var(--ink)]">
                                {d.donor_name}
                              </strong>
                              <span className="text-xs text-[var(--ink-muted)]">
                                {d.program_title}
                              </span>
                            </td>
                            <td className="text-xs font-semibold">{d.bank_name}</td>
                            <td className="tabular-nums font-bold text-[var(--ink)]">
                              {formatRupiah(d.amount)}
                            </td>
                            <td>
                              <span
                                className={`inline-block px-2 py-0.5 text-xs font-bold ${
                                  d.status === "terverifikasi"
                                    ? "bg-[var(--forest-ink)] text-white"
                                    : d.status === "ditolak"
                                    ? "bg-[var(--terracotta-seal)] text-white"
                                    : "bg-[var(--paper-warm)] border border-[var(--ledger-rule-strong)] text-[var(--ink)]"
                                }`}
                              >
                                {d.status === "terverifikasi"
                                  ? "Terverifikasi"
                                  : d.status === "ditolak"
                                  ? "Ditolak"
                                  : "Menunggu"}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              <aside className="xl:col-span-4 border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)]">
                <div className="bg-[var(--forest-ink)] text-[var(--forest-surface-text)] px-5 py-4 border-b border-[var(--ledger-rule-strong)]">
                  <h2 className="text-base font-bold text-white">
                    Lembar Pemeriksaan &amp; Kwitansi
                  </h2>
                  <p className="mt-1 text-xs text-[var(--forest-surface-muted)]">
                    Periksa kecocokan mutasi bank dan kirim tanda terima resmi via
                    WhatsApp.
                  </p>
                </div>

                {!selectedDonation ? (
                  <div className="p-6 text-sm text-[var(--ink-secondary)]">
                    Pilih baris transaksi di tabel untuk memeriksa rincian atau mengubah
                    status verifikasi.
                  </div>
                ) : (
                  <div className="p-5 space-y-4 text-sm">
                    <dl className="space-y-2 border-b border-[var(--ledger-rule)] pb-4">
                      <div>
                        <dt className="text-xs text-[var(--ink-muted)]">No. Kwitansi</dt>
                        <dd className="font-bold tabular-nums">
                          {selectedDonation.receipt_number}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[var(--ink-muted)]">Donatur</dt>
                        <dd className="font-bold">{selectedDonation.donor_name}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[var(--ink-muted)]">
                          Program &amp; Bank
                        </dt>
                        <dd>
                          {selectedDonation.program_title} ·{" "}
                          <strong>{selectedDonation.bank_name}</strong>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[var(--ink-muted)]">Nominal</dt>
                        <dd className="text-lg font-bold tabular-nums text-[var(--forest-ink)]">
                          {formatRupiah(selectedDonation.amount)}
                        </dd>
                      </div>
                      {selectedDonation.note && (
                        <div>
                          <dt className="text-xs text-[var(--ink-muted)]">
                            Hajat / Catatan
                          </dt>
                          <dd className="text-xs text-[var(--ink-secondary)]">
                            {selectedDonation.note}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          void handleUpdateDonationStatus(
                            selectedDonation.id,
                            "terverifikasi"
                          )
                        }
                        className="min-h-[2.4rem] px-3 py-1.5 bg-[var(--forest-ink)] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Verifikasi</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void handleUpdateDonationStatus(selectedDonation.id, "ditolak")
                        }
                        className="min-h-[2.4rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Tolak</span>
                      </button>
                    </div>

                    <a
                      href={buildWhatsappReceiptUrl(selectedDonation)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[2.6rem] px-4 py-2 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] text-white text-xs font-bold flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Kirim Kwitansi WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => void handleDeleteDonation(selectedDonation.id)}
                      className="w-full min-h-[2.25rem] px-3 py-1.5 border border-[var(--terracotta-seal)] text-[var(--terracotta-seal)] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[var(--paper-warm)]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Catatan</span>
                    </button>
                  </div>
                )}
              </aside>
            </div>
          </div>
        )}

        {/* TAB 2: GALERI DOKUMENTASI */}
        {tab === "galeri" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-[var(--ink)]">
                  Kelola Galeri Dokumentasi Kegiatan
                </h1>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Kelola 17 foto dokumentasi lapangan dari folder yayasan atau unggah
                  foto kegiatan terbaru.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddGalleryModal(true)}
                className="min-h-[2.6rem] px-4 py-2 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                <span>Tambah Dokumentasi</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {gallery.map((item) => (
                <article
                  key={item.id}
                  className="border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-[var(--forest-deep)] border-b border-[var(--ledger-rule)] overflow-hidden relative">
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[var(--forest-deep)]/90 text-white text-xs font-bold">
                        {item.category_label}
                      </span>
                    </div>
                    <div className="p-4 space-y-1.5">
                      <h3 className="font-bold text-sm text-[var(--ink)]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[var(--ink-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-[var(--ledger-rule)] bg-[var(--paper-warm)] flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--ink-muted)]">
                      {item.is_featured ? "★ Tampil di Hero" : "Galeri Reguler"}
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleDeleteGallery(item.id)}
                      className="text-[var(--terracotta-seal)] font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PILAR PROGRAM */}
        {tab === "program" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold text-[var(--ink)]">
                Kelola Empat Pilar Program Yayasan
              </h1>
              <p className="text-sm text-[var(--ink-secondary)]">
                Perbarui deskripsi, subjudul, dan poin program unggulan yang tampil di
                halaman depan.
              </p>
            </div>

            <div className="space-y-4">
              {programs.map((prog) => (
                <div
                  key={prog.id}
                  className="border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] p-6 space-y-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Judul Pilar</label>
                      <input
                        type="text"
                        value={prog.title}
                        onChange={(e) =>
                          setPrograms((prev) =>
                            prev.map((p) =>
                              p.id === prog.id ? { ...p, title: e.target.value } : p
                            )
                          )
                        }
                        className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Subjudul</label>
                      <input
                        type="text"
                        value={prog.subtitle}
                        onChange={(e) =>
                          setPrograms((prev) =>
                            prev.map((p) =>
                              p.id === prog.id ? { ...p, subtitle: e.target.value } : p
                            )
                          )
                        }
                        className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        Label Kategori
                      </label>
                      <input
                        type="text"
                        value={prog.category_badge}
                        onChange={(e) =>
                          setPrograms((prev) =>
                            prev.map((p) =>
                              p.id === prog.id
                                ? { ...p, category_badge: e.target.value }
                                : p
                            )
                          )
                        }
                        className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Deskripsi</label>
                    <textarea
                      rows={2}
                      value={prog.description}
                      onChange={(e) =>
                        setPrograms((prev) =>
                          prev.map((p) =>
                            p.id === prog.id ? { ...p, description: e.target.value } : p
                          )
                        )
                      }
                      className="w-full p-2.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => void handleSaveProgram(prog)}
                      className="min-h-[2.4rem] px-4 py-1.5 bg-[var(--forest-ink)] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Simpan Perubahan Pilar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PESAN MASUK */}
        {tab === "pesan" && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold text-[var(--ink)]">
                Pesan Kontak &amp; Pengajuan Kemitraan
              </h1>
              <p className="text-sm text-[var(--ink-secondary)]">
                Seluruh pesan yang dikirim melalui formulir Hubungi Kami di halaman
                publik.
              </p>
            </div>

            {messages.length === 0 ? (
              <div className="border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] p-8 text-center text-sm text-[var(--ink-secondary)]">
                Belum ada pesan masuk dari formulir kontak publik.
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((m) => (
                  <article
                    key={m.id}
                    className="border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ledger-rule)] pb-3">
                      <div>
                        <strong className="text-base text-[var(--ink)]">
                          {m.full_name}
                        </strong>{" "}
                        <span className="text-xs text-[var(--ink-muted)]">
                          ({m.email})
                        </span>
                        <span className="block text-xs font-semibold text-[var(--terracotta-seal)] mt-0.5">
                          Keperluan: {m.subject} · {formatTanggalIndonesia(m.created_at)}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 text-xs font-bold bg-[var(--paper-warm)] border border-[var(--ledger-rule-strong)] uppercase">
                        {m.status}
                      </span>
                    </div>

                    <p className="text-sm text-[var(--ink-secondary)]">{m.message}</p>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <a
                        href={`mailto:${m.email}?subject=${encodeURIComponent(
                          `Balasan ${settings.foundation_name}: ${m.subject}`
                        )}`}
                        className="min-h-[2.25rem] px-3 py-1.5 bg-[var(--forest-ink)] text-white text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Balas via Email</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleUpdateMessageStatus(m.id, "dibalas")}
                        className="min-h-[2.25rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-xs font-bold cursor-pointer"
                      >
                        Tandai Sudah Dibalas
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteMessage(m.id)}
                        className="min-h-[2.25rem] px-3 py-1.5 text-[var(--terracotta-seal)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: PENGATURAN & REKENING */}
        {tab === "pengaturan" && (
          <form onSubmit={handleSaveSettings} className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-[var(--ink)]">
                  Pengaturan Identitas, Legalitas &amp; Rekening Resmi
                </h1>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Perbarui SK Kemenkumham, Akta Pendirian, kontak WhatsApp, serta nomor
                  rekening resmi yayasan kapan saja.
                </p>
              </div>
              <button
                type="submit"
                disabled={savingSettings}
                className="min-h-[2.6rem] px-5 py-2 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{savingSettings ? "Menyimpan..." : "Simpan Semua Pengaturan"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] p-6">
              <div>
                <label className="block text-xs font-bold mb-1">Nama Yayasan</label>
                <input
                  type="text"
                  value={settings.foundation_name}
                  onChange={(e) =>
                    setSettings({ ...settings, foundation_name: e.target.value })
                  }
                  className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  Ketua / Pimpinan Yayasan
                </label>
                <input
                  type="text"
                  value={settings.leader_name}
                  onChange={(e) =>
                    setSettings({ ...settings, leader_name: e.target.value })
                  }
                  className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  SK Pengesahan Kemenkumham RI
                </label>
                <input
                  type="text"
                  value={settings.sk_kemenkumham}
                  onChange={(e) =>
                    setSettings({ ...settings, sk_kemenkumham: e.target.value })
                  }
                  className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Akta Pendirian</label>
                <input
                  type="text"
                  value={settings.akta_pendirian}
                  onChange={(e) =>
                    setSettings({ ...settings, akta_pendirian: e.target.value })
                  }
                  className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  Nomor WhatsApp (Format 62...)
                </label>
                <input
                  type="text"
                  value={settings.whatsapp_number}
                  onChange={(e) =>
                    setSettings({ ...settings, whatsapp_number: e.target.value })
                  }
                  className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">
                  Tampilan Nomor WhatsApp
                </label>
                <input
                  type="text"
                  value={settings.whatsapp_display}
                  onChange={(e) =>
                    setSettings({ ...settings, whatsapp_display: e.target.value })
                  }
                  className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm tabular-nums"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold mb-1">
                  Alamat Sekretariat
                </label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) =>
                    setSettings({ ...settings, address: e.target.value })
                  }
                  className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-sm"
                />
              </div>
            </div>

            <div className="border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] p-6 space-y-4">
              <h2 className="text-base font-bold text-[var(--ink)]">
                Rekening Donasi Resmi
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bankAccounts.map((bank, idx) => (
                  <div
                    key={bank.id}
                    className="border border-[var(--ledger-rule)] bg-[var(--paper)] p-4 space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-bold mb-1">Nama Bank</label>
                      <input
                        type="text"
                        value={bank.bank_name}
                        onChange={(e) =>
                          setBankAccounts((prev) =>
                            prev.map((b, i) =>
                              i === idx ? { ...b, bank_name: e.target.value } : b
                            )
                          )
                        }
                        className="w-full min-h-[2.4rem] px-3 py-1 bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)] text-sm font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        Nomor Rekening
                      </label>
                      <input
                        type="text"
                        value={bank.account_number}
                        onChange={(e) =>
                          setBankAccounts((prev) =>
                            prev.map((b, i) =>
                              i === idx ? { ...b, account_number: e.target.value } : b
                            )
                          )
                        }
                        className="w-full min-h-[2.4rem] px-3 py-1 bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)] text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Atas Nama</label>
                      <input
                        type="text"
                        value={bank.account_holder}
                        onChange={(e) =>
                          setBankAccounts((prev) =>
                            prev.map((b, i) =>
                              i === idx ? { ...b, account_holder: e.target.value } : b
                            )
                          )
                        }
                        className="w-full min-h-[2.4rem] px-3 py-1 bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)] text-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </form>
        )}
      </main>

      {/* MODAL CATAT DONASI MANUAL */}
      {showAddDonationModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#081a2b]/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)] ledger-shadow">
            <div className="bg-[var(--forest-ink)] text-white px-5 py-4 flex items-center justify-between">
              <h2 className="text-base font-bold">Catat Mutasi / Donasi Masuk</h2>
              <button
                type="button"
                onClick={() => setShowAddDonationModal(false)}
                className="text-xs px-2.5 py-1 bg-white/15 cursor-pointer"
              >
                Tutup
              </button>
            </div>
            <form onSubmit={handleCreateManualDonation} className="p-6 space-y-4 text-sm">
              <div>
                <label className="block font-bold mb-1">Nama Donatur</label>
                <input
                  type="text"
                  placeholder="Contoh: H. Abdullah / Hamba Allah"
                  value={mDonorName}
                  onChange={(e) => setMDonorName(e.target.value)}
                  className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">WhatsApp Donatur</label>
                  <input
                    type="text"
                    placeholder="08123456789"
                    value={mDonorPhone}
                    onChange={(e) => setMDonorPhone(e.target.value)}
                    className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Nominal (Rp)</label>
                  <input
                    type="number"
                    required
                    min={1000}
                    value={mAmount}
                    onChange={(e) => setMAmount(e.target.value)}
                    className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] tabular-nums font-bold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Bank Tujuan</label>
                  <select
                    value={mBank}
                    onChange={(e) => setMBank(e.target.value)}
                    className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)]"
                  >
                    {bankAccounts.map((b) => (
                      <option key={b.id} value={b.bank_name}>
                        {b.bank_name}
                      </option>
                    ))}
                    <option value="Tunai Sekretariat">Tunai Sekretariat</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Pilar Program</label>
                  <select
                    value={mProgramSlug}
                    onChange={(e) => setMProgramSlug(e.target.value)}
                    className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)]"
                  >
                    {programs.map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Catatan</label>
                <textarea
                  rows={2}
                  value={mNote}
                  onChange={(e) => setMNote(e.target.value)}
                  className="w-full p-2.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddDonationModal(false)}
                  className="px-4 py-2 border border-[var(--ledger-rule-strong)] font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[var(--terracotta-seal)] text-white font-bold cursor-pointer"
                >
                  Simpan ke Buku Kas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL TAMBAH DOKUMENTASI */}
      {showAddGalleryModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#081a2b]/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)] ledger-shadow">
            <div className="bg-[var(--forest-ink)] text-white px-5 py-4 flex items-center justify-between">
              <h2 className="text-base font-bold">Tambah Dokumentasi Kegiatan</h2>
              <button
                type="button"
                onClick={() => setShowAddGalleryModal(false)}
                className="text-xs px-2.5 py-1 bg-white/15 cursor-pointer"
              >
                Tutup
              </button>
            </div>
            <form onSubmit={handleCreateGallery} className="p-6 space-y-4 text-sm">
              <div>
                <label className="block font-bold mb-1">Judul Kegiatan</label>
                <input
                  type="text"
                  required
                  value={gTitle}
                  onChange={(e) => setGTitle(e.target.value)}
                  className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Kategori</label>
                  <select
                    value={gCategory}
                    onChange={(e) => setGCategory(e.target.value as GalleryCategory)}
                    className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)]"
                  >
                    <option value="pendidikan">Pendidikan</option>
                    <option value="ekonomi">Ekonomi</option>
                    <option value="sosial">Sosial &amp; Budaya</option>
                    <option value="kesehatan">Kesehatan</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Label Badge</label>
                  <input
                    type="text"
                    placeholder="Contoh: LKS-LU YABIMA"
                    value={gBadge}
                    onChange={(e) => setGBadge(e.target.value)}
                    className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">
                  Unggah Foto (atau isi URL di bawah)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setGFile(e.target.files?.[0] ?? null)}
                  className="w-full text-xs"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">URL Gambar (Opsional)</label>
                <input
                  type="text"
                  placeholder="/images/dokumentasi/..."
                  value={gImageUrl}
                  onChange={(e) => setGImageUrl(e.target.value)}
                  className="w-full min-h-[2.5rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)]"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Keterangan Singkat</label>
                <textarea
                  rows={2}
                  required
                  value={gDesc}
                  onChange={(e) => setGDesc(e.target.value)}
                  className="w-full p-2.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)]"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={gFeatured}
                  onChange={(e) => setGFeatured(e.target.checked)}
                />
                <span>Tampilkan di sorotan utama Hero halaman depan</span>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddGalleryModal(false)}
                  className="px-4 py-2 border border-[var(--ledger-rule-strong)] font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={uploadingGallery}
                  className="px-4 py-2 bg-[var(--terracotta-seal)] text-white font-bold cursor-pointer"
                >
                  {uploadingGallery ? "Mengunggah..." : "Simpan Dokumentasi"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
