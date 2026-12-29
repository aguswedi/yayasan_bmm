"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Eye,
  EyeOff,
  Landmark,
  Lock,
  LogIn,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import type { BankAccount, SiteSettings } from "@/types/database";

export function LoginClient({
  supabaseConfigured,
  settings,
  bankAccounts,
}: {
  supabaseConfigured: boolean;
  settings: SiteSettings;
  bankAccounts: BankAccount[];
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(supabaseConfigured ? "" : "admin-yabima");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(json.error || "Gagal masuk ke Portal Pengurus.");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal masuk.");
    } finally {
      setLoading(false);
    }
  };

  const bankSummary = bankAccounts
    .map((b) => `${b.bank_name}: ${b.account_number}`)
    .join(" · ");

  return (
    <div className="admin-operate min-h-screen bg-[var(--paper)] text-[var(--ink)] flex flex-col justify-between">
      <header className="bg-[var(--forest-deep)] text-[var(--forest-surface-text)] border-b border-[var(--ledger-rule-strong)] px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-yabima.jpeg"
              alt={`Logo Resmi ${settings.foundation_name}`}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover border border-[var(--ledger-rule-strong)] shrink-0 bg-white"
            />
            <div>
              <Link
                href="/"
                className="font-bold text-base text-white block leading-snug hover:underline"
              >
                {settings.foundation_name} ({settings.short_name})
              </Link>
              <p className="text-sm text-[var(--forest-surface-muted)]">
                SK Kemenkumham RI: {settings.sk_kemenkumham}
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="min-h-[2.5rem] px-3.5 py-2 bg-[var(--paper-elevated)] text-[var(--ink)] hover:bg-[var(--paper-warm)] text-sm font-bold flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kembali ke Halaman Publik</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section
            aria-labelledby="heading-login-pengurus"
            className="lg:col-span-6 bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)] ledger-shadow"
          >
            <div className="bg-[var(--forest-ink)] text-[var(--forest-surface-text)] px-6 py-5 border-b border-[var(--ledger-rule-strong)]">
              <div className="flex items-center gap-2.5">
                <Lock className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
                <h1 id="heading-login-pengurus" className="text-xl font-bold text-white">
                  Portal Pengurus &amp; Bendahara
                </h1>
              </div>
              <p className="mt-1 text-sm text-[var(--forest-surface-muted)]">
                Masukkan akun resmi pengurus untuk mengakses pembukuan kas donasi,
                pilar program, pesan masuk, dan dokumentasi kegiatan yayasan.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              aria-label="Formulir Masuk Pengurus Yayasan"
              className="p-6 space-y-5 text-sm"
            >
              {!supabaseConfigured && (
                <div className="p-3.5 bg-[var(--paper-warm)] border-l-4 border-[var(--terracotta-seal)] border-y border-r border-[var(--ledger-rule)] text-xs space-y-1">
                  <strong className="block text-[var(--terracotta-seal)] font-bold">
                    Mode Pratinjau Lokal Aktif
                  </strong>
                  <p className="text-[var(--ink-secondary)]">
                    Gunakan kata sandi pratinjau:{" "}
                    <code className="font-bold tabular-nums text-[var(--ink)]">
                      admin-yabima
                    </code>
                  </p>
                </div>
              )}

              {supabaseConfigured && (
                <div>
                  <label
                    htmlFor="login-email"
                    className="block font-bold text-[var(--ink)] mb-1.5"
                  >
                    Email Pengurus <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    inputMode="email"
                    autoComplete="username"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    required
                    placeholder="pengurus@binamaduramandiri.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="admin-input w-full min-h-[2.85rem] px-3.5 py-2 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-[var(--ink)] font-medium"
                  />
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="login-password"
                    className="font-bold text-[var(--ink)]"
                  >
                    Kata Sandi <span aria-hidden="true">*</span>
                  </label>
                  <button
                    type="button"
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-sm font-semibold text-[var(--forest-ink)] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {showPassword ? "Sembunyikan Sandi" : "Tampilkan Sandi"}
                    </span>
                  </button>
                </div>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  placeholder="Masukkan kata sandi"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="admin-input w-full min-h-[2.85rem] px-3.5 py-2 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-[var(--ink)] font-medium"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-semibold text-[var(--terracotta-seal)] bg-[var(--paper-warm)] border border-[var(--terracotta-seal)] p-3">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[3rem] px-5 py-2.5 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] disabled:opacity-60 text-[var(--paper-elevated)] font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <LogIn className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  {loading ? "Memverifikasi..." : "Masuk ke Portal Pengurus"}
                </span>
              </button>
            </form>
          </section>

          <section
            aria-labelledby="heading-maklumat-keamanan"
            className="lg:col-span-6 bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)]"
          >
            <div className="bg-[var(--paper-warm)] px-6 py-5 border-b border-[var(--ledger-rule-strong)]">
              <div className="flex items-center gap-2.5">
                <ShieldCheck
                  className="w-5 h-5 text-[var(--forest-ink)] shrink-0"
                  aria-hidden="true"
                />
                <h2
                  id="heading-maklumat-keamanan"
                  className="text-base font-bold text-[var(--ink)]"
                >
                  Maklumat Tata Kelola &amp; Amanah Yayasan
                </h2>
              </div>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                Sistem informasi pembukuan dan administrasi resmi{" "}
                {settings.foundation_name}.
              </p>
            </div>

            <div className="p-6 space-y-5 text-sm">
              <dl className="space-y-4 border-b border-[var(--ledger-rule)] pb-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="w-5 h-5 text-[var(--forest-ink)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-bold text-[var(--ink)]">
                      Akses Khusus Pengurus Resmi
                    </dt>
                    <dd className="text-[var(--ink-secondary)] mt-0.5">
                      Portal administrasi ini hanya diperuntukkan bagi pengurus yang
                      berwenang guna menjaga ketertiban pencatatan amanah para donatur
                      dan data program pemberdayaan.
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <BookOpen
                    className="w-5 h-5 text-[var(--terracotta-seal)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-bold text-[var(--ink)]">
                      Cakupan Pengelolaan Administrasi
                    </dt>
                    <dd className="text-[var(--ink-secondary)] mt-0.5">
                      Rekonsiliasi mutasi rekening resmi, pengelolaan empat pilar program
                      (Pendidikan, Ekonomi, Sosial &amp; Budaya, Kesehatan), pesan masuk,
                      serta arsip dokumentasi kegiatan lapangan.
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="space-y-2 text-[var(--ink-secondary)]">
                <p className="font-bold text-[var(--ink)] flex items-center gap-2">
                  <MapPin
                    className="w-4 h-4 text-[var(--terracotta-seal)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Sekretariat {settings.foundation_name}</span>
                </p>
                <p className="pl-6">{settings.address}</p>
                <p className="pl-6 tabular-nums text-xs">
                  <strong>{settings.accreditation_info}</strong>
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-[var(--ledger-rule-strong)] bg-[var(--paper-warm)] px-4 sm:px-6 lg:px-8 py-4 text-sm text-[var(--ink-secondary)]">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            © 2026 {settings.foundation_name} · SK Kemenkumham RI{" "}
            {settings.sk_kemenkumham}
          </span>
          <span className="tabular-nums inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
            <Landmark
              className="w-4 h-4 text-[var(--forest-ink)] shrink-0"
              aria-hidden="true"
            />
            <span>{bankSummary}</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
