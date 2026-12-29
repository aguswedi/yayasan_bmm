"use client";

import { useEffect, useState } from "react";
import { Check, Copy, MessageCircle, CheckCircle2 } from "lucide-react";
import type { BankAccount, ProgramItem, SiteSettings } from "@/types/database";
import { buildWhatsappDonationUrl, formatRupiah } from "@/lib/format";

const PRESET_AMOUNTS = [50_000, 100_000, 250_000, 500_000, 1_000_000];

interface DonationPledgeCardProps {
  settings: SiteSettings;
  programs: ProgramItem[];
  bankAccounts: BankAccount[];
  selectedProgramSlug: string;
  onSelectProgramSlug: (slug: string) => void;
}

export function DonationPledgeCard({
  settings,
  programs,
  bankAccounts,
  selectedProgramSlug,
  onSelectProgramSlug,
}: DonationPledgeCardProps) {
  const [amount, setAmount] = useState<number>(100_000);
  const [customInput, setCustomInput] = useState<string>("");
  const [selectedBankId, setSelectedBankId] = useState<string>(
    bankAccounts[0]?.id ?? ""
  );
  const [donorName, setDonorName] = useState<string>("");
  const [donorPhone, setDonorPhone] = useState<string>("");
  const [donorNote, setDonorNote] = useState<string>("");
  const [copiedBankId, setCopiedBankId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [receiptCode, setReceiptCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedBankId && bankAccounts[0]?.id) {
      setSelectedBankId(bankAccounts[0].id);
    }
  }, [bankAccounts, selectedBankId]);

  const activeProgram =
    programs.find((p) => p.slug === selectedProgramSlug) ?? programs[0];
  const activeBank =
    bankAccounts.find((b) => b.id === selectedBankId) ?? bankAccounts[0];

  const handleCopy = async (bank: BankAccount) => {
    try {
      await navigator.clipboard.writeText(bank.account_number.replace(/\s+/g, ""));
      setCopiedBankId(bank.id);
      setTimeout(() => setCopiedBankId(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCustomChange = (val: string) => {
    const digits = val.replace(/\D/g, "");
    setCustomInput(digits);
    const parsed = Number(digits);
    if (parsed > 0) {
      setAmount(parsed);
    }
  };

  const handleConfirmDonation = async () => {
    if (!activeProgram || !activeBank) return;
    if (!amount || amount < 1000) {
      setErrorMsg("Minimal nominal ikrar donasi adalah Rp 1.000.");
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    let generatedReceipt: string | undefined;

    try {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          donor_name: donorName || "Hamba Allah",
          donor_phone: donorPhone,
          program_slug: activeProgram.slug,
          program_title: activeProgram.title,
          bank_name: activeBank.bank_name,
          amount,
          note: donorNote,
        }),
      });
      const json = (await res.json()) as {
        donation?: { receipt_number?: string };
      };
      generatedReceipt = json.donation?.receipt_number;
      if (generatedReceipt) {
        setReceiptCode(generatedReceipt);
      }
    } catch {
      // Still allow WhatsApp handoff even if network is offline
    } finally {
      setSubmitting(false);
    }

    const waUrl = buildWhatsappDonationUrl({
      whatsappNumber: settings.whatsapp_number,
      foundationName: settings.foundation_name,
      programTitle: activeProgram.title,
      amount,
      bankName: activeBank.bank_name,
      accountNumber: activeBank.account_number,
      accountHolder: activeBank.account_holder,
      donorName,
      note: donorNote,
      receiptNumber: generatedReceipt,
    });

    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="ikrar-donasi"
      aria-labelledby="heading-ikrar-donasi"
      className="bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)] ledger-shadow relative scroll-mt-24"
    >
      <div className="bg-[var(--forest-ink)] text-[var(--forest-surface-text)] px-6 py-5 border-b border-[var(--ledger-rule-strong)]">
        <h2
          id="heading-ikrar-donasi"
          className="text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] font-semibold text-[var(--forest-surface-text)]"
        >
          Lembar Ikrar Donasi &amp; Rekening Resmi
        </h2>
        <p className="mt-1.5 text-sm text-[var(--forest-surface-muted)]">
          Pilih pilar program amanah, salin rekening resmi {settings.foundation_name}, lalu
          konfirmasi ke WhatsApp Pengurus.
        </p>
      </div>

      <div className="p-6 sm:p-7 space-y-6">
        <fieldset>
          <legend className="text-sm font-bold text-[var(--ink)] mb-2.5">
            1. Pilih Peruntukan Program Amanah
          </legend>
          <div className="space-y-2.5">
            {programs.map((program) => {
              const selected = activeProgram?.slug === program.slug;
              return (
                <label
                  key={program.id}
                  className={`block cursor-pointer border p-3.5 transition-colors ${
                    selected
                      ? "border-[var(--forest-ink)] bg-[var(--paper-warm)]"
                      : "border-[var(--ledger-rule)] bg-[var(--paper-elevated)] hover:border-[var(--ledger-rule-strong)]"
                  }`}
                >
                  <span className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="program-amanah"
                      value={program.slug}
                      checked={selected}
                      onChange={() => onSelectProgramSlug(program.slug)}
                      className="mt-1 h-4 w-4 accent-[var(--forest-ink)] shrink-0"
                    />
                    <span className="block">
                      <span className="block font-semibold text-[var(--ink)] text-sm sm:text-base">
                        {program.title}
                      </span>
                      <span className="block text-xs font-medium text-[var(--terracotta-seal)] mt-0.5">
                        {program.subtitle}
                      </span>
                      <span className="block text-xs text-[var(--ink-secondary)] mt-1">
                        {program.description}
                      </span>
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <span
            id="label-nominal-donasi"
            className="block text-sm font-bold text-[var(--ink)] mb-2.5"
          >
            2. Tentukan Nominal Infaq / Donasi
          </span>
          <div
            role="group"
            aria-labelledby="label-nominal-donasi"
            className="grid grid-cols-2 sm:grid-cols-3 gap-2"
          >
            {PRESET_AMOUNTS.map((preset) => {
              const active = amount === preset && customInput === "";
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setAmount(preset);
                    setCustomInput("");
                  }}
                  className={`min-h-[2.75rem] px-3 py-2 text-sm font-semibold tabular-nums border text-start transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--forest-ink)] text-[var(--forest-surface-text)] border-[var(--forest-ink)]"
                      : "bg-[var(--paper)] text-[var(--ink)] border-[var(--ledger-rule)] hover:border-[var(--forest-ink)]"
                  }`}
                >
                  {formatRupiah(preset)}
                </button>
              );
            })}
            <div className="col-span-2 sm:col-span-1">
              <label htmlFor="input-nominal-lainnya" className="sr-only">
                Nominal donasi lainnya dalam Rupiah
              </label>
              <input
                id="input-nominal-lainnya"
                type="text"
                inputMode="numeric"
                placeholder="Nominal lain (Rp)"
                value={customInput}
                onChange={(e) => handleCustomChange(e.target.value)}
                className="w-full min-h-[2.75rem] px-3 py-2 text-sm tabular-nums bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
              />
            </div>
          </div>
        </div>

        <div>
          <span className="block text-sm font-bold text-[var(--ink)] mb-2.5">
            3. Salin Rekening Resmi {settings.short_name}
          </span>
          <div className="space-y-3">
            {bankAccounts.map((bank) => {
              const isSelected = activeBank?.id === bank.id;
              const isCopied = copiedBankId === bank.id;
              return (
                <div
                  key={bank.id}
                  onClick={() => setSelectedBankId(bank.id)}
                  className={`border p-4 transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[var(--forest-ink)] bg-[var(--paper)]"
                      : "border-[var(--ledger-rule)] bg-[var(--paper-elevated)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--ledger-rule)]">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        id={`radio-${bank.id}`}
                        name="rekening-tujuan"
                        checked={isSelected}
                        onChange={() => setSelectedBankId(bank.id)}
                        className="h-4 w-4 accent-[var(--forest-ink)]"
                      />
                      <label
                        htmlFor={`radio-${bank.id}`}
                        className="font-bold text-sm tracking-wide text-[var(--forest-ink)] cursor-pointer"
                      >
                        {bank.bank_name}
                      </label>
                      <span className="text-xs text-[var(--ink-muted)]">
                        · {bank.bank_label}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[var(--ink-secondary)]">
                      a.n. <strong className="font-semibold">{bank.account_holder}</strong>
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <code className="text-lg sm:text-xl font-bold tabular-nums text-[var(--ink)] tracking-tight">
                      {bank.account_number}
                    </code>
                    <span className="copy-cluster">
                      <button
                        type="button"
                        data-copied={isCopied ? "true" : undefined}
                        onClick={(e) => {
                          e.stopPropagation();
                          void handleCopy(bank);
                        }}
                        className="copy-button bg-[var(--forest-ink)] text-[var(--forest-surface-text)] hover:bg-[var(--forest-deep)] border border-[var(--forest-ink)]"
                      >
                        <Copy className="icon-copy w-4 h-4 shrink-0" aria-hidden="true" />
                        <Check className="icon-check w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{isCopied ? "Tersalin" : "Salin No. Rek"}</span>
                      </button>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="donor-name"
                className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1"
              >
                Nama Donatur (Opsional)
              </label>
              <input
                id="donor-name"
                type="text"
                autoComplete="name"
                placeholder="Hamba Allah"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="w-full min-h-[2.6rem] px-3 py-2 text-sm bg-[var(--paper)] border border-[var(--ledger-rule)] text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
              />
            </div>
            <div>
              <label
                htmlFor="donor-phone"
                className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1"
              >
                Nomor WhatsApp Donatur
              </label>
              <input
                id="donor-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="Contoh: 081234567890"
                value={donorPhone}
                onChange={(e) => setDonorPhone(e.target.value)}
                className="w-full min-h-[2.6rem] px-3 py-2 text-sm tabular-nums bg-[var(--paper)] border border-[var(--ledger-rule)] text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="donor-note"
              className="block text-xs font-semibold text-[var(--ink-secondary)] mb-1"
            >
              Hajat / Doa Khusus (Opsional)
            </label>
            <input
              id="donor-note"
              type="text"
              placeholder="Untuk keberkahan keluarga / kemajuan masyarakat Madura..."
              value={donorNote}
              onChange={(e) => setDonorNote(e.target.value)}
              className="w-full min-h-[2.6rem] px-3 py-2 text-sm bg-[var(--paper)] border border-[var(--ledger-rule)] text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
            />
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs font-semibold text-[var(--terracotta-seal)] bg-[var(--paper-warm)] border border-[var(--terracotta-seal)] p-3">
            {errorMsg}
          </p>
        )}

        {receiptCode && (
          <div className="p-3.5 bg-[var(--paper-warm)] border border-[var(--forest-ink)] text-xs text-[var(--ink)] flex items-start gap-2.5">
            <CheckCircle2
              className="w-4 h-4 text-[var(--forest-ink)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <strong className="block font-bold">
                Ikrar Donasi Tercatat ({receiptCode})
              </strong>
              <span className="text-[var(--ink-secondary)]">
                Silakan lanjutkan pengiriman bukti transfer melalui jendela WhatsApp
                Pengurus yang terbuka.
              </span>
            </div>
          </div>
        )}

        <div className="border-t border-[var(--ledger-rule-strong)] pt-4 space-y-3">
          <div className="flex items-baseline justify-between gap-2 bg-[var(--paper-warm)] px-4 py-3 border border-[var(--ledger-rule)]">
            <span className="text-xs font-semibold text-[var(--ink-secondary)]">
              Ringkasan Ikrar ({activeBank?.bank_name ?? "Rekening Resmi"})
            </span>
            <span className="text-lg font-bold tabular-nums text-[var(--forest-ink)]">
              {formatRupiah(amount)}
            </span>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={() => void handleConfirmDonation()}
            className="w-full min-h-[3.25rem] px-5 py-3 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] disabled:opacity-70 text-[var(--paper-elevated)] font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>
              {submitting
                ? "Mencatat Ikrar Amanah..."
                : "Catat Ikrar & Konfirmasi via WhatsApp"}
            </span>
          </button>

          <p className="text-xs text-[var(--ink-muted)] text-center">
            Terhubung langsung ke WhatsApp Resmi Pengurus {settings.short_name}:{" "}
            <span className="tabular-nums font-medium">{settings.whatsapp_display}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
