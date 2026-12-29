"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import type { SiteSettings } from "@/types/database";
import { normalizeWhatsappNumber } from "@/lib/format";

export function LegalitasAndContactSection({ settings }: { settings: SiteSettings }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const waHref = `https://api.whatsapp.com/send/?phone=${normalizeWhatsappNumber(
    settings.whatsapp_number
  )}&text=${encodeURIComponent(
    `Halo Pengurus ${settings.foundation_name}, saya ingin menghubungi sekretariat yayasan.`
  )}&type=phone_number&app_absent=0`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Mohon lengkapi nama lengkap, alamat email, dan pesan Anda.");
      return;
    }

    setErrorMsg(null);
    setSending(true);
    setSentSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          subject: subject || "Informasi Program",
          message,
        }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "Gagal mengirim pesan.");
      }
      setSentSuccess(true);
      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="kontak-legalitas"
      aria-labelledby="heading-identitas-legal"
      className="py-14 sm:py-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5 pb-2">
              <img
                src="/images/logo-yabima.jpeg"
                alt={`Lambang ${settings.foundation_name}`}
                width={64}
                height={64}
                loading="lazy"
                className="w-16 h-16 rounded-full object-cover border border-[var(--ledger-rule-strong)] shrink-0 bg-white"
              />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--terracotta-seal)]">
                  {settings.short_name} · Madura, Jawa Timur
                </span>
                <h2
                  id="heading-identitas-legal"
                  className="text-[clamp(1.5rem,1.2rem+1.2vw,2.2rem)] font-bold text-[var(--ink)]"
                >
                  Arsip Legalitas &amp; Sekretariat
                </h2>
              </div>
            </div>

            <p className="text-base text-[var(--ink-secondary)]">
              Punya pertanyaan, ingin berdonasi, atau ingin menjadi mitra? Tim{" "}
              <strong>{settings.foundation_name}</strong> siap membantu Anda dengan
              transparansi penuh.
            </p>

            <div className="space-y-3 text-sm border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] p-5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[var(--terracotta-seal)] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <strong className="block text-[var(--ink)]">Alamat Sekretariat</strong>
                  <span className="text-[var(--ink-secondary)]">{settings.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone
                  className="w-4 h-4 text-[var(--forest-ink)] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <strong className="block text-[var(--ink)]">
                    Telepon / WhatsApp
                  </strong>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold tabular-nums text-[var(--terracotta-seal)] hover:underline"
                  >
                    {settings.whatsapp_display}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail
                  className="w-4 h-4 text-[var(--forest-ink)] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <strong className="block text-[var(--ink)]">Email Resmi</strong>
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-[var(--ink-secondary)] hover:underline block"
                  >
                    {settings.email}
                  </a>
                  <span className="text-xs text-[var(--ink-muted)]">
                    {settings.secondary_email}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock
                  className="w-4 h-4 text-[var(--forest-ink)] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <strong className="block text-[var(--ink)]">Jam Operasional</strong>
                  <span className="text-[var(--ink-secondary)]">
                    {settings.operational_hours}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)]">
              <div className="bg-[var(--paper-warm)] px-6 py-4 border-b border-[var(--ledger-rule-strong)]">
                <h3 className="text-base font-bold text-[var(--ink)]">
                  Data Administrasi &amp; Badan Hukum Yayasan
                </h3>
              </div>
              <dl className="divide-y divide-[var(--ledger-rule)] text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 gap-1 sm:gap-4">
                  <dt className="font-semibold text-[var(--ink-muted)]">
                    Nama Resmi Lembaga
                  </dt>
                  <dd className="sm:col-span-2 font-bold text-[var(--ink)]">
                    {settings.foundation_name} ({settings.short_name})
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 gap-1 sm:gap-4">
                  <dt className="font-semibold text-[var(--ink-muted)]">
                    Pengurus / Pimpinan
                  </dt>
                  <dd className="sm:col-span-2 font-semibold text-[var(--ink)]">
                    {settings.leader_name}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 gap-1 sm:gap-4">
                  <dt className="font-semibold text-[var(--ink-muted)]">
                    Akta Pendirian
                  </dt>
                  <dd className="sm:col-span-2 tabular-nums font-semibold text-[var(--ink)]">
                    {settings.akta_pendirian}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 gap-1 sm:gap-4">
                  <dt className="font-semibold text-[var(--ink-muted)]">
                    SK Pengesahan Kemenkumham RI
                  </dt>
                  <dd className="sm:col-span-2 tabular-nums font-bold text-[var(--forest-ink)]">
                    {settings.sk_kemenkumham}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 gap-1 sm:gap-4">
                  <dt className="font-semibold text-[var(--ink-muted)]">
                    Unit &amp; Akreditasi
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--ink)]">
                    {settings.accreditation_info}
                  </dd>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 gap-1 sm:gap-4">
                  <dt className="font-semibold text-[var(--ink-muted)]">
                    Alamat Sekretariat
                  </dt>
                  <dd className="sm:col-span-2 text-[var(--ink)]">{settings.address}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] ledger-shadow">
          <div className="bg-[var(--forest-ink)] text-[var(--forest-surface-text)] px-6 py-5 border-b border-[var(--ledger-rule-strong)]">
            <h3 className="text-xl font-bold text-white">
              Hubungi Kami — Formulir Aspirasi, Relawan &amp; Kemitraan
            </h3>
            <p className="mt-1 text-sm text-[var(--forest-surface-muted)]">
              Pesan Anda tersimpan langsung ke Portal Pengurus {settings.foundation_name}.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold text-[var(--ink)] mb-1"
                >
                  Nama Lengkap
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Masukkan nama Anda"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full min-h-[2.75rem] px-3 py-2 text-sm bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-[var(--ink)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold text-[var(--ink)] mb-1"
                >
                  Alamat Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="email@contoh.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[2.75rem] px-3 py-2 text-sm bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-[var(--ink)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold text-[var(--ink)] mb-1"
                >
                  Keperluan
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full min-h-[2.75rem] px-3 py-2 text-sm bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-[var(--ink)]"
                >
                  <option value="">-- Pilih Keperluan --</option>
                  <option value="Informasi Program">Informasi Program</option>
                  <option value="Donasi">Donasi</option>
                  <option value="Menjadi Relawan">Menjadi Relawan</option>
                  <option value="Kemitraan / Kolaborasi">Kemitraan / Kolaborasi</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-bold text-[var(--ink)] mb-1"
              >
                Pesan
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Tulis pesan Anda di sini..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 text-sm bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-[var(--ink)]"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-semibold text-[var(--terracotta-seal)]">
                {errorMsg}
              </p>
            )}

            {sentSuccess && (
              <div className="p-3.5 bg-[var(--paper-warm)] border border-[var(--forest-ink)] text-sm text-[var(--forest-ink)] font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="min-h-[2.75rem] px-6 py-2.5 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] disabled:opacity-70 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{sending ? "Mengirim Pesan..." : "Kirim Pesan"}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
