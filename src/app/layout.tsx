import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://detektifsquad.web.id";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Detektif Squad — Game Misteri & Teka-Teki Detektif Online Indonesia",
    template: "%s | Detektif Squad",
  },
  description:
    "Main game misteri, teka-teki, dan detektif online berkelompok gratis di HP! Pecahkan kasus orisinal Indonesia bersama teman, keluarga, atau tim kantor lewat mode Asymmetric Bagi Peran & Live Chat.",
  keywords: [
    "game detektif indonesia",
    "game misteri online bareng teman",
    "teka-teki detektif",
    "murder mystery indonesia",
    "game mabar browser hp",
    "detektif squad",
    "permainan deduksi kelompok",
  ],
  authors: [{ name: "Detektif Squad" }],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: "Detektif Squad",
    title: "Detektif Squad — Game Misteri & Detektif Berkelompok di HP",
    description:
      "Bongkar kasus misteri & teka-teki bersama geng Anda! 6 kasus siap main (3 gratis tanpa login), bukti realistis layar HP, denah interaktif, dan papan peringkat.",
    images: [
      {
        url: "/images/cases/case-03-draf-terakhir-lantai-14.jpg",
        width: 960,
        height: 540,
        alt: "Detektif Squad — Game Misteri Detektif Online Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Detektif Squad — Game Misteri & Detektif Berkelompok di HP",
    description:
      "Pecahkan kasus misteri orisinal Indonesia bersama teman secara tatap muka atau online. Gratis dimainkan langsung dari browser HP!",
    images: ["/images/cases/case-03-draf-terakhir-lantai-14.jpg"],
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0b10",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: "Detektif Squad",
  url: SITE_URL,
  inLanguage: "id",
  genre: ["Mystery", "Puzzle", "Social Deduction", "Detective"],
  gamePlatform: ["Web Browser", "Mobile Web"],
  playMode: ["MultiPlayer", "CoOp", "SinglePlayer"],
  applicationCategory: "Game",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "IDR",
  },
  description:
    "Platform mobile web game misteri, teka-teki, dan investigasi detektif berkelompok berbahasa Indonesia dengan fitur Asymmetric Bagi Peran, bukti fisik realistis, dan papan peringkat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-dvh bg-[#0a0b10] text-gray-100 antialiased selection:bg-amber-500/30 selection:text-amber-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
