import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const literata = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-literata",
  display: "swap",
});

const publicSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap",
});

const jetbrainsMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Yayasan Bina Madura Mandiri (YABIMA) — Pendidikan, Pemberdayaan Ekonomi, Sosial Budaya & Kesehatan",
  description:
    "Yayasan Bina Madura Mandiri – Membangun Madura yang Berdaya, Mandiri, dan Bermartabat melalui beasiswa pendidikan, pemberdayaan ekonomi UMKM, sosial budaya & LKS-LU, serta kesehatan masyarakat.",
  icons: {
    icon: "/images/logo-yabima.jpeg",
    apple: "/images/logo-yabima.jpeg",
  },
  openGraph: {
    title: "Yayasan Bina Madura Mandiri (YABIMA) — Sampang, Madura",
    description:
      "Membangun Madura yang berdaya, mandiri, dan bermartabat melalui pendidikan, pemberdayaan ekonomi, sosial budaya, dan kesehatan.",
    locale: "id_ID",
    type: "website",
    images: ["/images/dokumentasi/bansos-6.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${literata.variable} ${publicSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--paper)] text-[var(--ink)]">
        {children}
      </body>
    </html>
  );
}
