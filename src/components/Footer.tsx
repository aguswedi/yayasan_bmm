import Link from "next/link";
import { Landmark, Lock, Mail, MapPin, MessageCircle } from "lucide-react";
import type { BankAccount, SiteSettings } from "@/types/database";
import { normalizeWhatsappNumber } from "@/lib/format";

export function Footer({
  settings,
  bankAccounts,
}: {
  settings: SiteSettings;
  bankAccounts: BankAccount[];
}) {
  const waHref = `https://api.whatsapp.com/send/?phone=${normalizeWhatsappNumber(
    settings.whatsapp_number
  )}&text=${encodeURIComponent(
    `Halo Pengurus ${settings.foundation_name}, saya ingin menghubungi yayasan.`
  )}&type=phone_number&app_absent=0`;

  return (
    <footer className="bg-[var(--paper-warm)] border-t border-[var(--ledger-rule-strong)] py-12 text-sm text-[var(--ink-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[var(--ledger-rule)]">
          <div className="md:col-span-5 space-y-2.5">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-yabima.jpeg"
                alt={`Logo ${settings.foundation_name}`}
                width={40}
                height={40}
                loading="lazy"
                className="w-10 h-10 rounded-full object-cover border border-[var(--ledger-rule-strong)] shrink-0 bg-white"
              />
              <h2 className="text-lg font-bold text-[var(--ink)]">
                {settings.foundation_name}
              </h2>
            </div>
            <p className="text-sm text-[var(--ink-secondary)] max-w-md">
              {settings.tagline} melalui pendidikan, pemberdayaan ekonomi, sosial
              budaya, dan kesehatan masyarakat.
            </p>
            <p className="text-xs text-[var(--ink-muted)] pt-1 flex items-start gap-1.5">
              <MapPin
                className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--terracotta-seal)]"
                aria-hidden="true"
              />
              <span>{settings.address}</span>
            </p>
          </div>

          <div className="md:col-span-4 space-y-2">
            <h3 className="text-sm font-bold text-[var(--ink)] flex items-center gap-1.5">
              <Landmark
                className="w-4 h-4 text-[var(--forest-ink)] shrink-0"
                aria-hidden="true"
              />
              <span>Rekening Donasi Resmi</span>
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Seluruh rekening atas nama{" "}
              <strong className="font-semibold text-[var(--ink)]">
                {settings.foundation_name}
              </strong>
              :
            </p>
            <ul className="space-y-1 text-xs tabular-nums font-semibold text-[var(--ink)]">
              {bankAccounts.map((bank) => (
                <li key={bank.id}>
                  {bank.bank_name}: {bank.account_number}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h3 className="text-sm font-bold text-[var(--ink)]">
              Kontak &amp; Navigasi
            </h3>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--terracotta-seal)] hover:underline tabular-nums inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {settings.whatsapp_display}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:underline text-[var(--forest-ink)] inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{settings.email}</span>
                </a>
              </li>
              <li className="pt-1 flex flex-wrap gap-3 text-[var(--ink-secondary)]">
                <a href="#tentang" className="hover:underline">
                  Tentang
                </a>
                <a href="#program-amanah" className="hover:underline">
                  Program
                </a>
                <a href="#dokumentasi" className="hover:underline">
                  Galeri
                </a>
                <a href="#kontak-legalitas" className="hover:underline">
                  Kontak
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <p>
            © 2026 {settings.foundation_name} ({settings.short_name}). Semua hak
            dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Sampang, Madura — Jawa Timur</span>
            <Link
              href="/admin"
              className="font-semibold text-[var(--forest-ink)] hover:underline inline-flex items-center gap-1"
            >
              <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Portal Pengurus</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
