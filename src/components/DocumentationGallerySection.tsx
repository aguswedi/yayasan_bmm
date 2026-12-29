"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn } from "lucide-react";
import type { GalleryCategory, GalleryItem, SiteSettings } from "@/types/database";

const FILTERS: { key: "semua" | GalleryCategory; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "pendidikan", label: "Pendidikan" },
  { key: "ekonomi", label: "Ekonomi" },
  { key: "sosial", label: "Sosial & Budaya" },
  { key: "kesehatan", label: "Kesehatan" },
];

export function DocumentationGallerySection({
  settings,
  gallery,
}: {
  settings: SiteSettings;
  gallery: GalleryItem[];
}) {
  const [filter, setFilter] = useState<"semua" | GalleryCategory>("semua");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    filter === "semua" ? gallery : gallery.filter((g) => g.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, filtered.length]);

  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  return (
    <section
      id="dokumentasi"
      aria-labelledby="heading-dokumentasi"
      className="py-14 sm:py-20 bg-[var(--paper-elevated)] border-b border-[var(--ledger-rule-strong)] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-wider uppercase text-[var(--terracotta-seal)] block mb-2">
              Arsip Visual &amp; Galeri Kegiatan Lapangan
            </span>
            <h2
              id="heading-dokumentasi"
              className="text-[clamp(1.65rem,1.25rem+1.4vw,2.5rem)] font-bold text-[var(--ink)]"
            >
              Momen Pengabdian Bersama Masyarakat Madura
            </h2>
            <p className="mt-3 text-base text-[var(--ink-secondary)]">
              Dokumentasi perjalanan dan kegiatan resmi {settings.foundation_name} (
              <strong>{gallery.length} Arsip Foto Lapangan</strong>) mulai dari
              penyaluran bantuan sosial LKS-LU, pendampingan ekonomi UMKM, layanan
              kesehatan lansia, hingga akreditasi pendidikan PAUD–MDTA. Klik foto untuk
              memperbesar tampilan.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter Kategori Dokumentasi"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTERS.map((f) => {
            const count =
              f.key === "semua"
                ? gallery.length
                : gallery.filter((g) => g.category === f.key).length;
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(f.key);
                  setActiveIndex(null);
                }}
                className={`min-h-[2.5rem] px-4 py-2 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--forest-ink)] text-[var(--forest-surface-text)] border-[var(--forest-ink)]"
                    : "bg-[var(--paper)] text-[var(--ink-secondary)] border-[var(--ledger-rule-strong)] hover:border-[var(--forest-ink)]"
                }`}
              >
                {f.label} <span className="tabular-nums opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="border border-[var(--ledger-rule-strong)] bg-[var(--paper)] flex flex-col justify-between ledger-shadow"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Perbesar gambar: ${item.title}`}
                  className="w-full text-start group relative block overflow-hidden bg-[var(--forest-deep)] border-b border-[var(--ledger-rule-strong)] cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[var(--forest-deep)]/90 text-[var(--forest-surface-text)] text-xs font-bold border border-white/20">
                    {item.badge_text || item.category_label}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-[var(--paper-elevated)]/95 text-[var(--ink)] text-xs font-bold border border-[var(--ledger-rule-strong)] inline-flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Perbesar</span>
                  </span>
                </button>

                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--terracotta-seal)] block">
                    {item.category_label}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--ink)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-[var(--ledger-rule)] bg-[var(--paper-warm)] flex items-center justify-between text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="text-[var(--forest-ink)] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Perbesar Gambar</span>
                </button>
                <a
                  href={item.image_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--terracotta-seal)] hover:underline inline-flex items-center gap-1"
                >
                  <span>Resolusi Penuh</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#081a2b]/85 flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[var(--paper-elevated)] text-[var(--ink)] border border-[var(--ledger-rule-strong)] ledger-shadow overflow-hidden"
          >
            <div className="bg-[var(--forest-ink)] text-[var(--forest-surface-text)] px-5 py-3.5 flex items-center justify-between gap-4 border-b border-[var(--ledger-rule-strong)]">
              <div>
                <span className="text-xs font-semibold text-[var(--forest-surface-muted)] block">
                  {activeItem.badge_text || activeItem.category_label} · Foto{" "}
                  {activeIndex + 1} dari {filtered.length}
                </span>
                <h3 id="lightbox-title" className="text-base font-bold text-white">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="min-h-[2.25rem] px-3 py-1 bg-[var(--paper-elevated)] text-[var(--ink)] hover:bg-[var(--paper-warm)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Tutup</span>
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4 max-h-[82vh] overflow-y-auto">
              <div className="bg-[var(--forest-deep)] border border-[var(--ledger-rule)] flex items-center justify-center overflow-hidden relative">
                <img
                  src={activeItem.image_url}
                  alt={activeItem.title}
                  className="max-h-[62vh] w-auto object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
                <p className="text-[var(--ink-secondary)] max-w-2xl">
                  {activeItem.description}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filtered.length) % filtered.length
                      )
                    }
                    className="min-h-[2.4rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer hover:bg-[var(--paper-warm)]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Sebelumnya</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                    className="min-h-[2.4rem] px-3 py-1.5 bg-[var(--paper)] border border-[var(--ledger-rule-strong)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer hover:bg-[var(--paper-warm)]"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <a
                    href={activeItem.image_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[2.4rem] px-3.5 py-1.5 bg-[var(--forest-ink)] text-[var(--forest-surface-text)] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <span>Buka Ukuran Penuh</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
