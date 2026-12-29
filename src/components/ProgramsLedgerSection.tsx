"use client";

import { ArrowRight } from "lucide-react";
import type { ProgramItem, SiteSettings } from "@/types/database";

interface ProgramsLedgerSectionProps {
  settings: SiteSettings;
  programs: ProgramItem[];
  onChooseProgram: (slug: string) => void;
}

export function ProgramsLedgerSection({
  settings,
  programs,
  onChooseProgram,
}: ProgramsLedgerSectionProps) {
  return (
    <section
      id="program-amanah"
      aria-labelledby="heading-program-amanah"
      className="py-14 sm:py-20 border-b border-[var(--ledger-rule-strong)] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold tracking-wider uppercase text-[var(--terracotta-seal)] block mb-2">
            Program Unggulan · {settings.foundation_name}
          </span>
          <h2
            id="heading-program-amanah"
            className="text-[clamp(1.65rem,1.25rem+1.4vw,2.5rem)] font-bold text-[var(--ink)]"
          >
            Empat Pilar Program Pemberdayaan Masyarakat Madura
          </h2>
          <p className="mt-3 text-base text-[var(--ink-secondary)]">
            Kami menghadirkan empat pilar utama yang saling mendukung untuk menciptakan
            perubahan menyeluruh bagi masyarakat Madura melalui pendidikan, ekonomi,
            sosial budaya, dan kesehatan.
          </p>
        </div>

        <div className="mt-10 border border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] divide-y divide-[var(--ledger-rule-strong)]">
          {programs.map((program) => (
            <article key={program.id} className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-4 p-6 sm:p-8 bg-[var(--paper-warm)] lg:border-r border-b lg:border-b-0 border-[var(--ledger-rule-strong)] flex flex-col justify-between">
                <div>
                  <span
                    className={`inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3 ${
                      program.is_featured
                        ? "bg-[var(--terracotta-seal)] text-white"
                        : "bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)] text-[var(--forest-ink)]"
                    }`}
                  >
                    {program.category_badge}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--ink)]">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--terracotta-seal)] font-semibold">
                    {program.subtitle}
                  </p>
                </div>

                {program.location_note && (
                  <p className="mt-6 text-xs text-[var(--ink-muted)]">
                    Wilayah &amp; Lokasi: {program.location_note}
                  </p>
                )}
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 space-y-4 flex flex-col justify-between">
                <div className="space-y-4">
                  <p className="text-base text-[var(--ink-secondary)]">
                    {program.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-[var(--ink)] pt-2">
                    {program.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="border border-[var(--ledger-rule)] bg-[var(--paper)] p-3"
                      >
                        <strong className="block font-semibold text-sm">{item}</strong>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onChooseProgram(program.slug);
                      document
                        .getElementById("ikrar-donasi")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="min-h-[2.5rem] px-4 py-2 bg-[var(--forest-ink)] hover:bg-[var(--forest-deep)] text-[var(--forest-surface-text)] text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Salurkan Amanah untuk Pilar Ini</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                  <a
                    href="#kontak-legalitas"
                    className="text-xs sm:text-sm font-semibold text-[var(--terracotta-seal)] hover:underline"
                  >
                    Ajukan Kemitraan / Relawan →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
