import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://chisa.fyi"),
  title: "ChisaAlter — chisa.fyi",
  description:
    "Programmer / Games / Anime / AI Agent — Personal homepage of ChisaAlter.",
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
    <html lang="en" translate="no" className="notranslate">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600&family=Noto+Serif+SC:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
