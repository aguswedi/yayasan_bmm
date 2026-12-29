"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import type { BankAccount, SiteSettings } from "@/types/database";
import { normalizeWhatsappNumber } from "@/lib/format";

export function OfficialAccountsBand({
  settings,
  bankAccounts,
}: {
  settings: SiteSettings;
  bankAccounts: BankAccount[];
}) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const waHref = `https://api.whatsapp.com/send/?phone=${normalizeWhatsappNumber(
    settings.whatsapp_number
  )}&text=${encodeURIComponent(
    `Halo Pengurus ${settings.foundation_name}, saya ingin mengonfirmasi donasi / kemitraan program.`
  )}&type=phone_number&app_absent=0`;

  const handleCopy = async (bank: BankAccount) => {
    try {
      await navigator.clipboard.writeText(bank.account_number.replace(/\s+/g, ""));
      setCopiedId(bank.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <section
      id="rekening-resmi"
      aria-labelledby="heading-rekening-resmi"
      className="py-14 sm:py-20 bg-[var(--forest-ink)] text-[var(--forest-surface-text)] border-b border-[var(--ledger-rule-strong)] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl">
          <h2
            id="heading-rekening-resmi"
            className="text-[clamp(1.65rem,1.25rem+1.4vw,2.5rem)] font-bold text-[var(--forest-surface-text)]"
          >
            Maklumat Rekening Resmi {settings.foundation_name}
          </h2>
          <p className="mt-3 text-base text-[var(--forest-surface-muted)]">
            Demi menjaga keamanan dan akuntabilitas amanah donatur, seluruh transfer
            donasi disalurkan melalui rekening resmi atas nama{" "}
            <strong className="text-white font-semibold">
              {settings.foundation_name}
            </strong>
            . Setelah transfer, mohon konfirmasi ke WhatsApp Pengurus:{" "}
            <strong className="text-white tabular-nums">{settings.whatsapp_display}</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bankAccounts.map((bank) => {
            const isCopied = copiedId === bank.id;
            return (
              <div
                key={bank.id}
                className="bg-[var(--forest-deep)] border border-[var(--ledger-rule-strong)] p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/15">
                    <h3 className="text-xl font-bold text-white">{bank.bank_name}</h3>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-white/10 text-[var(--forest-surface-muted)]">
                      {bank.bank_label}
                    </span>
                  </div>
                  <dl className="mt-5 space-y-3">
                    <div>
                      <dt className="text-xs text-[var(--forest-surface-muted)]">
                        Nomor Rekening Resmi
                      </dt>
                      <dd className="mt-1">
                        <code className="text-2xl sm:text-3xl font-bold tabular-nums text-white tracking-tight">
                          {bank.account_number}
                        </code>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--forest-surface-muted)]">
                        Atas Nama Rekening
                      </dt>
                      <dd className="text-base font-semibold text-white">
                        {bank.account_holder}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    data-copied={isCopied ? "true" : undefined}
                    onClick={() => void handleCopy(bank)}
                    className="copy-button bg-[var(--paper-elevated)] text-[var(--ink)] hover:bg-[var(--paper-warm)]"
                  >
                    <Copy className="icon-copy w-4 h-4 shrink-0" aria-hidden="true" />
                    <Check className="icon-check w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{isCopied ? "Tersalin" : `Salin Rekening ${bank.bank_name}`}</span>
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-semibold text-[var(--forest-surface-muted)] hover:text-white underline tabular-nums inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Konfirmasi WA ({settings.whatsapp_display}) →</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-[var(--forest-deep)] border border-white/20 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Bersama Kita Bisa Membawa Perubahan
            </h3>
            <p className="text-sm sm:text-base text-[var(--forest-surface-muted)]">
              Bergabunglah sebagai relawan, donatur, atau mitra program. Setiap kontribusi
              Anda berarti besar bagi masa depan masyarakat Madura.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#kontak-legalitas"
              className="min-h-[2.75rem] px-5 py-2.5 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] text-white text-sm font-bold inline-flex items-center"
            >
              Bergabung Sekarang
            </a>
            <a
              href="#program-amanah"
              className="min-h-[2.75rem] px-5 py-2.5 border border-white/30 hover:bg-white/10 text-white text-sm font-bold inline-flex items-center"
            >
              Lihat Program
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
