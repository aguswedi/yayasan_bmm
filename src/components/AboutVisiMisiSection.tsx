import type { SiteSettings } from "@/types/database";

const CORE_PRINCIPLES = [
  {
    number: "1",
    badge: "Nilai Lokal",
    title: "Berakar pada Nilai Budaya & Keislaman Madura",
    description:
      "Menjaga jati diri masyarakat Madura melalui pendidikan akhlak, madrasah diniyah (PAUD–MDTA), serta penguatan tradisi gotong royong dan keagamaan.",
  },
  {
    number: "2",
    badge: "Kemandirian",
    title: "Pemberdayaan Lokal: Dari Masyarakat, untuk Masyarakat",
    description:
      "Mendampingi pelaku UMKM, nelayan, petani, dan keluarga dhuafa agar tumbuh mandiri secara ekonomi dan bermartabat.",
  },
  {
    number: "3",
    badge: "Akses Merata",
    title: "Pendidikan Berkualitas & Kesejahteraan Lansia (LKS-LU)",
    description:
      "Menghadirkan beasiswa pelajar kurang mampu, taman baca desa, layanan kesehatan masyarakat, serta santunan rutin bagi lanjut usia.",
  },
];

export function AboutVisiMisiSection({ settings }: { settings: SiteSettings }) {
  return (
    <section
      id="tentang"
      aria-labelledby="heading-tentang"
      className="py-14 sm:py-20 bg-[var(--paper-elevated)] border-b border-[var(--ledger-rule-strong)] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-bold tracking-wider uppercase text-[var(--terracotta-seal)] block">
            Tentang Yayasan · {settings.foundation_name}
          </span>
          <h2
            id="heading-tentang"
            className="text-[clamp(1.65rem,1.25rem+1.4vw,2.5rem)] font-bold text-[var(--ink)]"
          >
            {settings.about_title}
          </h2>
          <p className="text-base text-[var(--ink-secondary)]">{settings.about_p1}</p>
          <p className="text-base text-[var(--ink-secondary)]">{settings.about_p2}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--ledger-rule-strong)] bg-[var(--paper)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--ledger-rule-strong)]">
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-5">
            <div className="pb-4 border-b border-[var(--ledger-rule-strong)]">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--forest-ink)]">
                Landasan Gerakan Sosial
              </span>
              <h3 className="text-xl font-bold text-[var(--ink)] mt-1">
                Tiga Prinsip Pengabdian {settings.short_name}
              </h3>
            </div>
            <ol className="space-y-4 text-sm">
              {CORE_PRINCIPLES.map((item) => (
                <li
                  key={item.number}
                  className="p-4 bg-[var(--paper-elevated)] border border-[var(--ledger-rule)]"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <strong className="text-base font-bold text-[var(--ink)]">
                      {item.number}. {item.title}
                    </strong>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-[var(--paper-warm)] border border-[var(--ledger-rule)] text-[var(--forest-ink)] shrink-0">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[var(--ink-secondary)]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 space-y-5 bg-[var(--paper-warm)]">
            <div className="pb-4 border-b border-[var(--ledger-rule-strong)]">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--terracotta-seal)]">
                Arah &amp; Tujuan Lembaga
              </span>
              <h3 className="text-xl font-bold text-[var(--ink)] mt-1">
                Visi, Misi &amp; Rekam Jejak Pengabdian
              </h3>
            </div>

            <ul className="space-y-4 text-sm">
              <li className="p-4 bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)]">
                <div className="flex items-baseline justify-between gap-2">
                  <strong className="text-base font-bold text-[var(--forest-ink)]">
                    Visi Yayasan
                  </strong>
                  <span className="text-xs font-bold px-2 py-0.5 bg-[var(--paper-warm)] border border-[var(--ledger-rule)]">
                    Cita-cita Utama
                  </span>
                </div>
                <p className="mt-1.5 text-[var(--ink-secondary)]">{settings.vision}</p>
              </li>

              <li className="p-4 bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)]">
                <div className="flex items-baseline justify-between gap-2">
                  <strong className="text-base font-bold text-[var(--forest-ink)]">
                    Misi Yayasan
                  </strong>
                  <span className="text-xs font-bold px-2 py-0.5 bg-[var(--paper-warm)] border border-[var(--ledger-rule)]">
                    Aksi Nyata
                  </span>
                </div>
                <p className="mt-1.5 text-[var(--ink-secondary)]">{settings.mission}</p>
              </li>

              <li className="p-4 bg-[var(--paper-elevated)] border border-[var(--ledger-rule-strong)]">
                <div className="flex items-baseline justify-between gap-2">
                  <strong className="text-base font-bold text-[var(--forest-ink)]">
                    Akreditasi &amp; Unit Layanan
                  </strong>
                  <span className="text-xs font-bold px-2 py-0.5 bg-[var(--paper-warm)] border border-[var(--ledger-rule)]">
                    Terverifikasi
                  </span>
                </div>
                <p className="mt-1.5 text-[var(--ink-secondary)]">
                  {settings.accreditation_info}
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
