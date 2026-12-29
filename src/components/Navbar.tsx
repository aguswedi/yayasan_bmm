"use client";

import { useState } from "react";
import Link from "next/link";
import { HeartHandshake, Menu, X } from "lucide-react";
import type { SiteSettings } from "@/types/database";

const NAV_LINKS = [
  { href: "#tentang", label: "Tentang Yayasan" },
  { href: "#program-amanah", label: "Pilar Program" },
  { href: "#dokumentasi", label: "Dokumentasi" },
  { href: "#rekening-resmi", label: "Rekening Donasi" },
  { href: "#kontak-legalitas", label: "Legalitas & Kontak" },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-[var(--ledger-rule-strong)] bg-[var(--paper-elevated)] sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <img
            src="/images/logo-yabima.jpeg"
            alt={`Logo Resmi ${settings.foundation_name}`}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover border border-[var(--ledger-rule-strong)] shrink-0 bg-white"
          />
          <div>
            <Link
              href="/"
              className="font-serif font-bold text-lg sm:text-xl text-[var(--ink)] tracking-tight block leading-snug"
            >
              {settings.foundation_name}
            </Link>
            <p className="text-xs text-[var(--ink-secondary)]">
              {settings.short_name} · {settings.tagline}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileOpen}
          className="lg:hidden min-h-[2.5rem] px-3 py-2 border border-[var(--ledger-rule-strong)] bg-[var(--paper)] text-[var(--ink)] inline-flex items-center gap-2 text-sm font-semibold cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Menu className="w-4 h-4" aria-hidden="true" />
          )}
          <span>Menu</span>
        </button>

        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-[var(--ink-secondary)]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[var(--forest-ink)] transition-colors cursor-pointer"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#ikrar-donasi"
            className="min-h-[2.5rem] px-4 py-2 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] text-[var(--paper-elevated)] inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Salurkan Amanah</span>
          </a>
        </nav>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigasi Mobile"
          className="lg:hidden border-t border-[var(--ledger-rule)] bg-[var(--paper)] px-4 py-4 space-y-2 text-sm font-semibold"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 px-3 border border-[var(--ledger-rule)] bg-[var(--paper-elevated)] text-[var(--ink)] hover:border-[var(--forest-ink)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#ikrar-donasi"
            onClick={() => setMobileOpen(false)}
            className="w-full min-h-[2.75rem] px-4 py-2 bg-[var(--terracotta-seal)] hover:bg-[var(--terracotta-hover)] text-[var(--paper-elevated)] inline-flex items-center justify-center gap-2"
          >
            <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Salurkan Amanah</span>
          </a>
        </nav>
      )}
    </header>
  );
}
