"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import type { BankAccount, GalleryItem, ProgramItem, SiteSettings } from "@/types/database";
import { DonationPledgeCard } from "@/components/DonationPledgeCard";

interface HeroSectionProps {
  settings: SiteSettings;
  programs: ProgramItem[];
  bankAccounts: BankAccount[];
  featuredGallery: GalleryItem[];
  selectedProgramSlug: string;
  onSelectProgramSlug: (slug: string) => void;
}

export function HeroSection({
  settings,
  programs,
  bankAccounts,
  featuredGallery,
  selectedProgramSlug,
  onSelectProgramSlug,
}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slides = featuredGallery.length > 0 ? featuredGallery : [];
  const activeSlide = slides[slideIndex % Math.max(slides.length, 1)];

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  return (
    <section
      id="beranda"
      className="ledger-grid-bg border-b border-[var(--ledger-rule-strong)] py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start ledger-entrance">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-[var(--paper-warm)] border border-[var(--ledger-rule-strong)] text-xs font-bold text-[var(--forest-ink)]">
              <span>{settings.hero_badge}</span>
              <span>·</span>
              <span className="tabular-nums">
                {settings.stat_beneficiaries} PENERIMA MANFAAT
              </span>
            </div>

            <h1 className="text-[clamp(1.95rem,1.35rem+2.1vw,3.25rem)] font-bold text-[var(--ink)]">
              {settings.hero_title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--ink-secondary)] max-w-[65ch]">
              {settings.hero_description}
            </p>

            <div className="p-4 bg-[var(--paper-warm)] border-l-4 border-[var(--terracotta-seal)] border-y border-r border-y-[var(--ledger-rule-strong)] border-r-[var(--ledger-rule-strong)] space-y-1">
              <strong className="block text-sm font-bold text-[var(--terracotta-seal)]">
                {settings.focus_title}
              </strong>
              <p className="text-sm text-[var(--ink-secondary)]">
                {settings.focus_description}
              </p>
            </div>

            {activeSlide && (
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)] p-3 sm:p-4 ledger-shadow"
              >
                <div className="aspect-[16/10] w-full bg-[var(--forest-deep)] border border-[var(--ledger-rule)] overflow-hidden relative">
                  <img
                    src={activeSlide.image_url}
                    alt={activeSlide.title}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-[var(--forest-deep)]/85 text-[var(--forest-surface-text)] text-xs font-bold tabular-nums border border-white/20">
                    {slideIndex + 1} / {slides.length}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081a2b]/95 via-[#081a2b]/55 to-transparent p-4 sm:p-5 text-white">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 bg-[var(--terracotta-seal)] text-white mb-1.5">
                      {activeSlide.badge_text || activeSlide.category_label}
                    </span>
                    <p className="font-serif font-bold text-base sm:text-lg leading-snug">
                      {activeSlide.title}
                    </p>
                    <p className="text-xs text-[var(--forest-surface-muted)] line-clamp-1 mt-1">
                      {activeSlide.description}
                    </p>
                  </div>
                </div>

                {slides.length > 1 && (
                  <div
                    role="group"
                    aria-label="Pilih foto sorotan"
                    className="grid grid-cols-5 gap-2 mt-2.5"
                  >
                    {slides.map((item, idx) => {
                      const active = idx === slideIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSlideIndex(idx)}
                          aria-label={`Tampilkan foto ${idx + 1}: ${item.title}`}
                          aria-pressed={active}
                          className={`aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                            active
                              ? "ring-2 ring-[var(--terracotta-seal)] border-[var(--terracotta-seal)] opacity-100"
                              : "border-[var(--ledger-rule)] opacity-70 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={item.image_url}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-[var(--ledger-rule)] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                  <div className="text-[var(--ink-secondary)]">
                    <strong className="font-semibold text-[var(--ink)]">
                      Sorotan Lapangan:
                    </strong>{" "}
                    {activeSlide.category_label}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-semibold">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Foto sebelumnya"
                        onClick={() =>
                          setSlideIndex((i) => (i - 1 + slides.length) % slides.length)
                        }
                        className="p-1.5 border border-[var(--ledger-rule-strong)] bg-[var(--paper)] hover:bg-[var(--paper-warm)] text-[var(--ink)] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Foto berikutnya"
                        onClick={() => setSlideIndex((i) => (i + 1) % slides.length)}
                        className="p-1.5 border border-[var(--ledger-rule-strong)] bg-[var(--paper)] hover:bg-[var(--paper-warm)] text-[var(--ink)] cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <a
                      href="#dokumentasi"
                      className="text-[var(--terracotta-seal)] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Lihat Semua Galeri</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href="#program-amanah"
                      className="text-[var(--forest-ink)] hover:underline inline-flex items-center gap-1"
                    >
                      <span>4 Pilar Program</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            <dl className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--ledger-rule-strong)] bg-[var(--paper-warm)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--ledger-rule-strong)]">
              <div className="p-4">
                <dt className="text-xs font-semibold text-[var(--ink-muted)]">
                  Penerima Manfaat
                </dt>
                <dd className="mt-1 text-base font-bold tabular-nums text-[var(--forest-ink)]">
                  {settings.stat_beneficiaries} Warga Madura
                </dd>
              </div>
              <div className="p-4">
                <dt className="text-xs font-semibold text-[var(--ink-muted)]">
                  Program Pemberdayaan Aktif
                </dt>
                <dd className="mt-1 text-base font-bold tabular-nums text-[var(--ink)]">
                  {settings.stat_programs} Program Berkelanjutan
                </dd>
              </div>
              <div className="p-4">
                <dt className="text-xs font-semibold text-[var(--ink-muted)]">
                  Pengalaman Mengabdi
                </dt>
                <dd className="mt-1 text-base font-bold tabular-nums text-[var(--ink)]">
                  {settings.stat_years} Tahun Berdiri
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <DonationPledgeCard
              settings={settings}
              programs={programs}
              bankAccounts={bankAccounts}
              selectedProgramSlug={selectedProgramSlug}
              onSelectProgramSlug={onSelectProgramSlug}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
