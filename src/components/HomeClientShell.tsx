"use client";

import { useState } from "react";
import type { PublicSiteData } from "@/types/database";
import { TopLegalStrip } from "@/components/TopLegalStrip";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutVisiMisiSection } from "@/components/AboutVisiMisiSection";
import { ProgramsLedgerSection } from "@/components/ProgramsLedgerSection";
import { DocumentationGallerySection } from "@/components/DocumentationGallerySection";
import { OfficialAccountsBand } from "@/components/OfficialAccountsBand";
import { LegalitasAndContactSection } from "@/components/LegalitasAndContactSection";
import { Footer } from "@/components/Footer";

export function HomeClientShell({ data }: { data: PublicSiteData }) {
  const [selectedProgramSlug, setSelectedProgramSlug] = useState<string>(
    data.programs[0]?.slug ?? "pendidikan"
  );

  const PREFERRED_HERO_URLS = [
    "/images/dokumentasi/pendidikan-1.jpg",
    "/images/dokumentasi/ekonomi-usaha-1.jpg",
    "/images/dokumentasi/kesehatan-1.jpg",
    "/images/dokumentasi/bansos-1.jpg",
    "/images/dokumentasi/ekonomi-usaha-2.jpg",
  ];
  const preferredSlides = PREFERRED_HERO_URLS.map((url) =>
    data.gallery.find((g) => g.image_url === url)
  ).filter((g): g is NonNullable<typeof g> => Boolean(g));
  const customFeatured = data.gallery.filter(
    (g) => g.is_featured && !g.image_url.startsWith("/images/dokumentasi/")
  );
  const heroGallery =
    [...customFeatured, ...preferredSlides].length > 0
      ? [...customFeatured, ...preferredSlides]
      : data.gallery.slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)] text-[var(--ink)]">
      <TopLegalStrip settings={data.settings} />
      <Navbar settings={data.settings} />

      <main className="flex-1">
        <HeroSection
          settings={data.settings}
          programs={data.programs}
          bankAccounts={data.bankAccounts}
          featuredGallery={heroGallery}
          selectedProgramSlug={selectedProgramSlug}
          onSelectProgramSlug={setSelectedProgramSlug}
        />
        <AboutVisiMisiSection settings={data.settings} />
        <ProgramsLedgerSection
          settings={data.settings}
          programs={data.programs}
          onChooseProgram={setSelectedProgramSlug}
        />
        <DocumentationGallerySection
          settings={data.settings}
          gallery={data.gallery}
        />
        <OfficialAccountsBand
          settings={data.settings}
          bankAccounts={data.bankAccounts}
        />
        <LegalitasAndContactSection settings={data.settings} />
      </main>

      <Footer settings={data.settings} bankAccounts={data.bankAccounts} />
    </div>
  );
}
