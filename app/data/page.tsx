import type { Metadata } from "next";
import { DataPage } from "@/components";
import { SITE_URL, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Data Kelompok Rentan Banjir Desa Nogosari",
  description:
    "Data kelompok rentan banjir Desa Nogosari per dusun dan posyandu: bayi, balita, ibu hamil, ibu menyusui, lansia, dan penyandang disabilitas. Transparan.",
  path: "/data",
});

const breadcrumb = breadcrumbJsonLd([
  { name: "Beranda", path: "/" },
  { name: "Data Kelompok Rentan", path: "/data" },
]);

const dataset = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Data Kelompok Rentan Banjir Desa Nogosari",
  description:
    "Data jumlah bayi, balita, ibu hamil, ibu menyusui, lansia, dan penyandang disabilitas per dusun dan posyandu di Desa Nogosari, Kecamatan Rambipuji, Jember.",
  url: `${SITE_URL}/data`,
  inLanguage: "id-ID",
  spatialCoverage: {
    "@type": "Place",
    name: "Desa Nogosari, Kecamatan Rambipuji, Kabupaten Jember",
  },
  creator: { "@id": `${SITE_URL}/#organization` },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([dataset, breadcrumb]).replace(/</g, "\\u003c"),
        }}
      />
      <DataPage />
    </>
  );
}
