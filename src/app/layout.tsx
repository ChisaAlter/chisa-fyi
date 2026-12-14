import type { Metadata } from "next";
import { DM_Mono, Inter, Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import "./globals.css";

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansSc = Noto_Sans_SC({
  weight: ["400", "500", "600"],
  variable: "--font-noto-sans-sc",
  display: "swap",
  preload: false,
});

const notoSerifSc = Noto_Serif_SC({
  weight: ["600", "700"],
  variable: "--font-noto-serif-sc",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chisa.fyi"),
  title: "ChisaAlter — chisa.fyi",
  description: "Programmer / Games / Anime / AI Agent — Personal homepage of ChisaAlter.",
  alternates: {
    canonical: "https://chisa.fyi",
  },
  openGraph: {
    title: "ChisaAlter — chisa.fyi",
    description: "Programmer / Games / Anime / AI Agent",
    url: "https://chisa.fyi",
    siteName: "chisa.fyi",
    images: [
      {
        url: "/images/chisa-portrait.jpg",
        width: 1000,
        height: 1000,
        alt: "ChisaAlter — Kuchiba Chisa",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ChisaAlter — chisa.fyi",
    description: "Programmer / Games / Anime / AI Agent",
    images: ["/images/chisa-portrait.jpg"],
  },
  other: {
    google: "notranslate",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      translate="no"
      className={`notranslate ${dmMono.variable} ${inter.variable} ${notoSansSc.variable} ${notoSerifSc.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
