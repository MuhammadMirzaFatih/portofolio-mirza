import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Mirza | UI/UX Designer",
  description:
    "Portofolio Muhammad Mirza Fatih — Mahasiswa Sistem Informasi Universitas Negeri Surabaya (UNESA) & Finalis Gayatama 5 yang mencari magang UI/UX Design.",
  keywords: [
    "Muhammad Mirza Fatih",
    "Mirza Fatih",
    "UI/UX Designer",
    "Sistem Informasi UNESA",
    "Finalis Gayatama 5",
    "Portofolio UI/UX",
    "Magang UI/UX Design",
    "Figma",
    "Sidoarjo",
    "Surabaya"
  ],
  authors: [{ name: "Muhammad Mirza Fatih" }],
  creator: "Muhammad Mirza Fatih",
  metadataBase: new URL("https://portofolio-muhammad.vercel.app"),
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://portofolio-muhammad.vercel.app",
    title: "Mirza | UI/UX Designer",
    description:
      "Mahasiswa Sistem Informasi | UI/UX Designer | Finalis Gayatama 5. Berpengalaman merancang antarmuka web dan mobile multi-peran serta prototipe interaktif di Figma.",
    siteName: "Portofolio Muhammad Mirza Fatih",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mirza | UI/UX Designer",
    description:
      "Mahasiswa Sistem Informasi UNESA | UI/UX Designer | Finalis Gayatama 5 — Terbuka untuk magang UI/UX Design.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="icon" href="/mirza-avatar.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-navy-950 text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
