import { Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import type { SiteSettings } from "@/types/database";
import { normalizeWhatsappNumber } from "@/lib/format";

export function TopLegalStrip({ settings }: { settings: SiteSettings }) {
  const waHref = `https://api.whatsapp.com/send/?phone=${normalizeWhatsappNumber(
    settings.whatsapp_number
  )}&text=${encodeURIComponent(
    `Halo Pengurus ${settings.foundation_name}, saya ingin mengetahui informasi program & donasi.`
  )}&type=phone_number&app_absent=0`;

  return (
    <div className="bg-[var(--forest-deep)] text-[var(--forest-surface-text)] border-b border-[var(--ledger-rule-strong)] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-semibold inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {settings.short_name} · SK Kemenkumham RI:{" "}
              <span className="tabular-nums">{settings.sk_kemenkumham}</span>
            </span>
          </span>
          <span className="text-[var(--forest-surface-muted)]">
            {settings.operational_hours}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--forest-surface-muted)]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{settings.address}</span>
          </span>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--forest-surface-text)] underline font-semibold hover:text-white tabular-nums inline-flex items-center gap-1"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{settings.whatsapp_display}</span>
          </a>
          <a
            href={`mailto:${settings.email}`}
            className="text-[var(--forest-surface-text)] underline font-semibold hover:text-white inline-flex items-center gap-1"
          >
            <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{settings.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
