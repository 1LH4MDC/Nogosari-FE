import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar, Footer, SmoothScrollProvider } from "@/components";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Desa Nogosari Tanggap Bencana",
    template: "%s | Desa Nogosari",
  },
  description:
    "Mewujudkan desa cerdas berwawasan lingkungan melalui kolaborasi dan teknologi. Sistem Informasi dan Monitoring Ketinggian Air Sungai Desa Nogosari.",
  applicationName: "Desa Nogosari Tanggap Bencana",
  category: "government",
  keywords: [
    "Desa Nogosari",
    "Nogosari Tanggap Bencana",
    "DESTANA Nogosari",
    "Monitoring Banjir Nogosari",
    "PPK Ormawa BEM FKM UNEJ",
    "Sistem Informasi Desa Nogosari",
  ],
  authors: [{ name: "PPK Ormawa BEM FKM Universitas Jember" }],
  openGraph: {
    title: "Desa Nogosari Tanggap Bencana",
    description:
      "Sistem Informasi Desa dan Monitoring Ketinggian Air Sungai Berbasis IoT Desa Nogosari.",
    url: SITE_URL,
    siteName: "Desa Nogosari",
    locale: "id_ID",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Desa Nogosari Tanggap Bencana",
    description:
      "Sistem Informasi Desa dan Monitoring Ketinggian Air Sungai Berbasis IoT Desa Nogosari.",
    images: [OG_IMAGE.url],
  },
  icons: {
    // PNG first: Google Search only reads PNG/ICO/SVG/JPEG/GIF/BMP, not WebP.
    icon: [
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon-96x96.webp", type: "image/webp", sizes: "96x96" },
      { url: "/favicon-192x192.webp", type: "image/webp", sizes: "192x192" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "48x48" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "GovernmentOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: "Pemerintah Desa Nogosari",
      alternateName: "Destana Nogosari",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.webp`,
      description:
        "Pemerintah Desa Nogosari, Kecamatan Rambipuji, Kabupaten Jember, Jawa Timur, dengan program Desa Tanggap Bencana (Destana) berbasis komunitas dan teknologi IoT.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Jl. Kyai Hafidz No. 1, Dusun Gumuk Sari",
        addressLocality: "Desa Nogosari, Kecamatan Rambipuji",
        addressRegion: "Jawa Timur",
        addressCountry: "ID",
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Desa Nogosari, Rambipuji, Jember",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Desa Nogosari Tanggap Bencana",
      inLanguage: "id-ID",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col font-sans" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
